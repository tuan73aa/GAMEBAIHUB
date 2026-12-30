// =========================================================================
// MODULE GAME XÌ DÁCH / BLACKJACK 3D PRO (SERVER-AUTHORITATIVE)
// Tương thích ngược: export XIDACH_WEBAPP_HTML & handleXiDachSettle
// Bổ sung: Multi-deck CSPRNG RNG, State Machine, Double/Split/Surrender,
// Idempotency chống thanh toán trùng, lưu ván dở & lịch sử, giao diện 3D.
// =========================================================================

export const GAME_STATES = {
  BETTING: "BETTING",
  PLAYER_TURN: "PLAYER_TURN",
  DEALER_TURN: "DEALER_TURN",
  SETTLED: "SETTLED",
};

const SUITS_CODE = ["S", "C", "D", "H"];
const RANKS_CODE = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

export function secureRandomInt(maxExclusive) {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error("maxExclusive phải là số nguyên dương.");
  }
  const range = 0x100000000;
  const limit = range - (range % maxExclusive);
  const buf = new Uint32Array(1);
  let val;
  do {
    crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % maxExclusive;
}

export function createShuffledShoe(deckCount = 6) {
  const shoe = [];
  for (let d = 0; d < deckCount; d++) {
    for (const s of SUITS_CODE) {
      for (const r of RANKS_CODE) {
        shoe.push({ r, s, id: `${d}-${r}${s}` });
      }
    }
  }
  for (let i = shoe.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = shoe[i];
    shoe[i] = shoe[j];
    shoe[j] = tmp;
  }
  return shoe;
}

export function evaluateBlackjackHand(cards = []) {
  let total = 0;
  let aces = 0;
  for (const c of cards) {
    if (!c || c.hidden) continue;
    if (c.r === "A") {
      aces += 1;
      total += 11;
    } else if (c.r === "J" || c.r === "Q" || c.r === "K") {
      total += 10;
    } else {
      total += parseInt(c.r, 10);
    }
  }
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return {
    total,
    isSoft: aces > 0 && total <= 21,
    isBlackjack: cards.length === 2 && total === 21,
    isBust: total > 21,
    isFiveCard: cards.length === 5 && total <= 21,
  };
}

export function canSplitBlackjackHand(hand) {
  if (!hand || !Array.isArray(hand.cards) || hand.cards.length !== 2) return false;
  const val = (r) => (["J", "Q", "K"].includes(r) ? "10" : r);
  return val(hand.cards[0].r) === val(hand.cards[1].r);
}

export function sanitizeBlackjackRoundForClient(round, balance) {
  if (!round) {
    return {
      state: GAME_STATES.BETTING,
      balance,
      roundId: null,
      deckCount: 6,
      cardsRemaining: 312,
      activeHandIndex: 0,
      hands: [],
      dealerCards: [],
      dealerInfo: { total: 0, isBlackjack: false, isBust: false, hidden: false },
      allowedActions: [],
      settledAt: null,
    };
  }

  const hideHole = round.state === GAME_STATES.PLAYER_TURN;
  const dealerCards = hideHole
    ? [round.dealerCards[0], { hidden: true }]
    : round.dealerCards;
  const dealerEval = hideHole
    ? evaluateBlackjackHand([round.dealerCards[0]])
    : evaluateBlackjackHand(round.dealerCards);

  const activeHand = round.hands[round.activeHandIndex] || null;
  const allowedActions = [];
  if (round.state === GAME_STATES.PLAYER_TURN && activeHand && !activeHand.done) {
    allowedActions.push("hit", "stand");
    if (activeHand.cards.length === 2 && balance >= activeHand.bet) {
      allowedActions.push("double");
    }
    if (round.hands.length < 4 && canSplitBlackjackHand(activeHand) && balance >= activeHand.bet) {
      allowedActions.push("split");
    }
    if (activeHand.cards.length === 2 && !activeHand.fromSplit) {
      allowedActions.push("surrender");
    }
  }

  return {
    state: round.state,
    balance,
    roundId: round.roundId,
    deckCount: round.deckCount,
    cardsRemaining: Array.isArray(round.shoe) ? round.shoe.length : 0,
    activeHandIndex: round.activeHandIndex,
    hands: round.hands.map((h) => ({
      cards: h.cards,
      bet: h.bet,
      done: h.done,
      surrendered: h.surrendered,
      doubled: h.doubled,
      fromSplit: h.fromSplit,
      eval: evaluateBlackjackHand(h.cards),
      outcome: h.outcome || null,
      payout: h.payout || 0,
    })),
    dealerCards,
    dealerInfo: { ...dealerEval, hidden: hideHole },
    allowedActions,
    settledAt: round.settledAt || null,
  };
}

export class BlackjackServerEngine {
  constructor(deckCount = 6) {
    this.deckCount = deckCount;
  }

  startRound({ userId, bet, wallet, roundId }) {
    const amount = Math.floor(Number(bet));
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Mức cược không hợp lệ.");
    }
    if (wallet.balance < amount) {
      throw new Error("Số dư không đủ để đặt cược.");
    }

    wallet.balance -= amount;
    const shoe = createShuffledShoe(this.deckCount);
    const draw = () => shoe.pop();

    const playerCards = [draw(), draw()];
    const dealerCards = [draw(), draw()];

    const round = {
      roundId: roundId || `BJ_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      userId,
      deckCount: this.deckCount,
      shoe,
      state: GAME_STATES.PLAYER_TURN,
      dealerCards,
      activeHandIndex: 0,
      hands: [
        {
          cards: playerCards,
          bet: amount,
          done: false,
          surrendered: false,
          doubled: false,
          fromSplit: false,
          outcome: null,
          payout: 0,
        },
      ],
      settled: false,
      settledAt: null,
    };

    const pEval = evaluateBlackjackHand(playerCards);
    const dEval = evaluateBlackjackHand(dealerCards);
    if (pEval.isBlackjack || dEval.isBlackjack) {
      round.hands[0].done = true;
      round.state = GAME_STATES.DEALER_TURN;
      this.settleRound(round, wallet);
    }
    return round;
  }

  applyAction(round, action, wallet) {
    if (!round || round.state !== GAME_STATES.PLAYER_TURN) {
      throw new Error("Hiện không ở trạng thái cho phép thao tác.");
    }
    const hand = round.hands[round.activeHandIndex];
    if (!hand || hand.done) {
      throw new Error("Tay bài này đã kết thúc lượt.");
    }
    const draw = () => round.shoe.pop();

    if (action === "hit") {
      hand.cards.push(draw());
      const ev = evaluateBlackjackHand(hand.cards);
      if (ev.isBust || ev.total === 21 || hand.cards.length >= 5) {
        hand.done = true;
        this._advanceTurn(round, wallet);
      }
      return round;
    }

    if (action === "stand") {
      hand.done = true;
      this._advanceTurn(round, wallet);
      return round;
    }

    if (action === "double") {
      if (hand.cards.length !== 2) throw new Error("Chỉ được Double trên 2 lá đầu.");
      if (wallet.balance < hand.bet) throw new Error("Số dư không đủ để Double.");
      wallet.balance -= hand.bet;
      hand.bet *= 2;
      hand.doubled = true;
      hand.cards.push(draw());
      hand.done = true;
      this._advanceTurn(round, wallet);
      return round;
    }

    if (action === "split") {
      if (round.hands.length >= 4 || !canSplitBlackjackHand(hand)) {
        throw new Error("Không thể Split tay bài này.");
      }
      if (wallet.balance < hand.bet) throw new Error("Số dư không đủ để Split.");
      wallet.balance -= hand.bet;
      const secondCard = hand.cards.pop();
      hand.fromSplit = true;
      const newHand = {
        cards: [secondCard, draw()],
        bet: hand.bet,
        done: false,
        surrendered: false,
        doubled: false,
        fromSplit: true,
        outcome: null,
        payout: 0,
      };
      hand.cards.push(draw());
      round.hands.splice(round.activeHandIndex + 1, 0, newHand);
      if (hand.cards[0].r === "A") {
        hand.done = true;
        newHand.done = true;
        this._advanceTurn(round, wallet);
      }
      return round;
    }

    if (action === "surrender") {
      if (hand.cards.length !== 2 || hand.fromSplit) {
        throw new Error("Chỉ được Surrender trên 2 lá đầu chưa Split.");
      }
      hand.surrendered = true;
      hand.done = true;
      this._advanceTurn(round, wallet);
      return round;
    }

    throw new Error(`Hành động không hợp lệ: ${action}`);
  }

  _advanceTurn(round, wallet) {
    while (round.activeHandIndex < round.hands.length && round.hands[round.activeHandIndex].done) {
      round.activeHandIndex += 1;
    }
    if (round.activeHandIndex >= round.hands.length) {
      round.state = GAME_STATES.DEALER_TURN;
      this.settleRound(round, wallet);
    }
  }

  settleRound(round, wallet) {
    if (round.settled) return round;

    const anyActiveNonBust = round.hands.some(
      (h) => !h.surrendered && !evaluateBlackjackHand(h.cards).isBust
    );
    const dealerInitial = evaluateBlackjackHand(round.dealerCards);

    if (anyActiveNonBust && !dealerInitial.isBlackjack) {
      while (evaluateBlackjackHand(round.dealerCards).total < 17 && round.shoe.length > 0) {
        round.dealerCards.push(round.shoe.pop());
      }
    }

    const dEval = evaluateBlackjackHand(round.dealerCards);
    let totalPayout = 0;

    for (const h of round.hands) {
      const pEval = evaluateBlackjackHand(h.cards);
      if (h.surrendered) {
        h.outcome = "SURRENDER";
        h.payout = Math.floor(h.bet * 0.5);
      } else if (pEval.isBust) {
        h.outcome = "BUST";
        h.payout = 0;
      } else if (pEval.isBlackjack && !h.fromSplit) {
        if (dEval.isBlackjack) {
          h.outcome = "PUSH";
          h.payout = h.bet;
        } else {
          h.outcome = "BLACKJACK";
          h.payout = Math.floor(h.bet * 2.5);
        }
      } else if (dEval.isBlackjack) {
        h.outcome = "LOSE";
        h.payout = 0;
      } else if (dEval.isBust || pEval.total > dEval.total) {
        h.outcome = "WIN";
        h.payout = h.bet * 2;
      } else if (pEval.total < dEval.total) {
        h.outcome = "LOSE";
        h.payout = 0;
      } else {
        h.outcome = "PUSH";
        h.payout = h.bet;
      }
      totalPayout += h.payout;
    }

    wallet.balance += totalPayout;
    round.settled = true;
    round.settledAt = new Date().toISOString();
    round.state = GAME_STATES.SETTLED;
    return round;
  }
}

// =========================================================================
// WEBAPP HTML (BÀN 3D + SẢNH CHỜ + ĐỒNG BỘ SERVER API + FALLBACK OFFLINE)
// =========================================================================
export const XIDACH_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Xì Dách - Blackjack 3D Pro | Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --felt-light: #359d5e;
      --felt-mid: #237c47;
      --felt-dark: #15532f;
      --gold: #fde047;
      --slate-border: #8b82b5;
      --text: #ffffff;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    body {
      margin: 0; padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at 50% 25%, #372c5c 0%, #1d1631 55%, #0f0b1c 100%);
      color: var(--text); min-height: 100vh; display: flex; justify-content: center; overflow: hidden;
    }
    .app-shell {
      position: relative; width: 100%; max-width: 460px; height: 100vh; max-height: 920px;
      overflow: hidden; display: flex; flex-direction: column;
      background: linear-gradient(180deg, #27203f 0%, #181329 100%);
      box-shadow: 0 0 40px rgba(0, 0, 0, 0.85);
    }

    /* LOBBY */
    .lobby-screen {
      position: absolute; inset: 0; z-index: 50; display: flex; flex-direction: column;
      align-items: center; justify-content: center; padding: 20px 24px 36px;
      background: radial-gradient(circle at 50% 24%, rgba(79, 64, 130, 0.72), rgba(12, 9, 22, 0.98));
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    .lobby-screen.hidden { opacity: 0; pointer-events: none; transform: scale(1.04); }
    .lobby-help-btn {
      position: absolute; top: 18px; right: 18px; width: 44px; height: 44px; border-radius: 50%;
      border: 3px solid #cbd5e1; background: radial-gradient(circle at 32% 28%, #fb7185, #991b1b);
      color: #fff; font-size: 22px; font-weight: 900; cursor: pointer;
    }
    .logo-emblem { display: flex; flex-direction: column; align-items: center; margin-bottom: 30px; }
    .logo-title-main {
      font-size: 38px; font-weight: 950;
      background: linear-gradient(180deg, #fff7ad 0%, #fde047 50%, #d97706 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .logo-title-sub { font-size: 20px; font-weight: 900; letter-spacing: 1.5px; color: #e2e8f0; }
    .lobby-buttons { width: 100%; max-width: 270px; display: flex; flex-direction: column; gap: 12px; }
    .lobby-btn {
      width: 100%; border: 3px solid rgba(255,255,255,0.72); border-radius: 999px;
      padding: 12px 18px; font-size: 20px; font-weight: 950; color: #fff; cursor: pointer;
      box-shadow: 0 8px 18px rgba(0,0,0,0.55);
    }
    .lobby-btn.start { background: linear-gradient(180deg, #fde047 0%, #f59e0b 58%, #b45309 100%); color: #111827; }
    .lobby-btn.top { background: linear-gradient(180deg, #fb7185 0%, #ef4444 55%, #991b1b 100%); }
    .lobby-btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .lobby-btn.sub { border-radius: 16px; font-size: 14px; background: linear-gradient(180deg, #818cf8, #4338ca); }

    /* 3D TABLE STAGE */
    .table-stage {
      position: relative; flex: 1; padding: 12px 10px 6px;
      display: flex; flex-direction: column; justify-content: center;
      perspective: 1050px; overflow: hidden;
    }
    .table-outer {
      position: relative; width: 100%; height: 100%; max-height: 700px;
      border-radius: 112px; background: linear-gradient(180deg, #27232f 0%, #141218 100%);
      border: 4px solid #3f3b4a; padding: 12px;
      transform: rotateX(10deg); transform-style: preserve-3d;
      box-shadow: 0 22px 46px rgba(0,0,0,0.85), inset 0 2px 8px rgba(255,255,255,0.16);
    }
    .table-felt {
      position: relative; width: 100%; height: 100%; border-radius: 98px;
      background: radial-gradient(circle at 50% 44%, var(--felt-light) 0%, var(--felt-mid) 54%, var(--felt-dark) 100%);
      border: 2px solid rgba(255,255,255,0.14);
      box-shadow: inset 0 0 42px rgba(0,0,0,0.55);
      display: flex; flex-direction: column; justify-content: space-between; padding: 14px 12px;
    }
    .zone { display: flex; flex-direction: column; align-items: center; gap: 5px; z-index: 10; }
    .zone-title { font-size: 11px; font-weight: 900; letter-spacing: 0.7px; color: rgba(255,255,255,0.82); }
    .score-pill {
      background: rgba(15, 23, 42, 0.85); border: 1.5px solid #fde047; color: #fde047;
      padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 950;
    }
    .hands-wrap { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
    .hand-card-box {
      padding: 5px 8px; border-radius: 12px; border: 1.5px solid transparent;
      display: flex; flex-direction: column; align-items: center; gap: 4px;
    }
    .hand-card-box.active { border-color: #fde047; box-shadow: 0 0 14px rgba(253,224,71,0.75); }

    .cards-row { display: flex; align-items: center; justify-content: center; min-height: 76px; }
    .card-3d {
      width: 52px; height: 74px; perspective: 600px; margin-left: -15px;
      animation: deal3d 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .card-3d:first-child { margin-left: 0; }
    .card-inner {
      width: 100%; height: 100%; position: relative; transform-style: preserve-3d;
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card-3d.flipped .card-inner { transform: rotateY(180deg); }
    .card-face, .card-back {
      position: absolute; inset: 0; border-radius: 7px; backface-visibility: hidden;
      box-shadow: 0 5px 12px rgba(0,0,0,0.45);
    }
    .card-face {
      background: linear-gradient(180deg, #fff 0%, #f1f5f9 100%); border: 1px solid #cbd5e1;
      padding: 4px; display: flex; flex-direction: column; justify-content: space-between; font-weight: 900;
    }
    .card-face.red { color: #dc2626; }
    .card-face.black { color: #0f172a; }
    .card-suit-big { align-self: center; font-size: 24px; line-height: 1; }
    .card-back {
      transform: rotateY(180deg);
      background: repeating-linear-gradient(45deg, #2563eb 0 3px, #1e3a8a 3px 6px);
      border: 2px solid #f8fafc;
    }
    @keyframes deal3d {
      from { opacity: 0; transform: translateY(-42px) scale(0.75); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .center-status { text-align: center; z-index: 12; }
    .status-badge {
      display: inline-block; padding: 5px 14px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.85); border: 1.5px solid #fde047;
      color: #fef08a; font-size: 12px; font-weight: 900;
    }

    /* ACTION DOCK */
    .action-dock {
      padding: 6px 10px 8px; display: flex; flex-direction: column; gap: 6px; z-index: 25;
    }
    .chip-strip, .btn-strip { display: flex; justify-content: center; gap: 6px; flex-wrap: wrap; }
    .chip-btn {
      width: 46px; height: 46px; border-radius: 50%; border: 2.5px dashed #fde047;
      background: radial-gradient(circle at 35% 30%, #ef4444, #991b1b);
      color: #fff; font-weight: 950; font-size: 10.5px; cursor: pointer;
      transition: transform 0.14s ease;
    }
    .chip-btn.active { transform: translateY(-4px) scale(1.08); box-shadow: 0 0 14px rgba(253,224,71,0.9); }
    .act-btn {
      padding: 8px 11px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.28);
      background: linear-gradient(180deg, #4b436e, #25203d); color: #fff;
      font-weight: 900; font-size: 11.5px; cursor: pointer;
    }
    .act-btn.primary { background: linear-gradient(180deg, #fde047, #b45309); color: #111827; }
    .act-btn.danger { background: linear-gradient(180deg, #ef4444, #991b1b); }
    .act-btn:disabled { opacity: 0.35; cursor: not-allowed; }

    /* BOTTOM BAR */
    .bottom-bar {
      height: 62px; flex-shrink: 0; background: linear-gradient(180deg, #3c3a57, #242138);
      border-top: 3px solid var(--slate-border); border-radius: 24px 24px 0 0;
      display: flex; align-items: center; justify-content: space-between; padding: 0 14px; z-index: 30;
    }
    .bottom-icon-btn {
      width: 44px; height: 44px; border-radius: 50%; border: 2px solid #cbd5e1;
      background: #4b436e; color: #fff; font-size: 19px; cursor: pointer;
    }
    .bottom-balance {
      font-size: 24px; font-weight: 950; color: #fde047; font-variant-numeric: tabular-nums;
    }

    /* MODAL */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 90;
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: 100%; max-width: 360px; max-height: 75vh; overflow-y: auto;
      background: linear-gradient(180deg, #2d2647, #161129); border: 2px solid #fde047;
      border-radius: 18px; padding: 14px;
    }
    .modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-weight: 950; color: #fde047; }
    .modal-close { border: none; border-radius: 50%; width: 26px; height: 26px; background: #ef4444; color: #fff; font-weight: 900; cursor: pointer; }
    .hist-item { border-bottom: 1px solid rgba(255,255,255,0.12); padding: 6px 0; font-size: 12px; }
  </style>
</head>
<body>
  <div class="app-shell">
    <div class="lobby-screen" id="lobbyScreen">
      <button class="lobby-help-btn" onclick="openModal('helpModal')">?</button>
      <div class="logo-emblem">
        <div class="logo-title-main">XÌ DÁCH</div>
        <div class="logo-title-sub">BLACKJACK 3D PRO</div>
      </div>
      <div class="lobby-buttons">
        <button class="lobby-btn start" onclick="enterTable()">🃏 Bắt Đầu</button>
        <button class="lobby-btn top" onclick="openModal('historyModal')">📜 Lịch Sử Ván</button>
        <div class="lobby-btn-row">
          <button class="lobby-btn sub" onclick="openModal('helpModal')">Luật Chơi</button>
          <button class="lobby-btn sub" onclick="closeWebApp()">Thoát Game</button>
        </div>
      </div>
    </div>

    <div class="table-stage">
      <div class="table-outer">
        <div class="table-felt">
          <section class="zone">
            <div class="zone-title">DEALER · 6-DECK SHOE · DỪNG 17+</div>
            <div class="cards-row" id="dealerCards"></div>
            <div class="score-pill" id="dealerScore">-</div>
          </section>

          <section class="center-status">
            <div class="status-badge" id="statusBadge">Đang đồng bộ trạng thái...</div>
          </section>

          <section class="zone">
            <div class="hands-wrap" id="playerHands"></div>
            <div class="zone-title">NGƯỜI CHƠI (SERVER-AUTHORITATIVE)</div>
          </section>
        </div>
      </div>
    </div>

    <div class="action-dock">
      <div class="chip-strip">
        <button class="chip-btn" data-bet="50000">50K</button>
        <button class="chip-btn active" data-bet="100000">100K</button>
        <button class="chip-btn" data-bet="200000">200K</button>
        <button class="chip-btn" data-bet="500000">500K</button>
        <button class="chip-btn" data-bet="1000000">1M</button>
      </div>
      <div class="btn-strip">
        <button class="act-btn primary" id="btnDeal" onclick="placeBet()">ĐẶT CƯỢC</button>
        <button class="act-btn" id="btnHit" onclick="sendAction('hit')" disabled>HIT</button>
        <button class="act-btn" id="btnStand" onclick="sendAction('stand')" disabled>STAND</button>
        <button class="act-btn" id="btnDouble" onclick="sendAction('double')" disabled>DOUBLE</button>
        <button class="act-btn" id="btnSplit" onclick="sendAction('split')" disabled>SPLIT</button>
        <button class="act-btn danger" id="btnSurrender" onclick="sendAction('surrender')" disabled>SURRENDER</button>
      </div>
    </div>

    <div class="bottom-bar">
      <button class="bottom-icon-btn" id="soundBtn" onclick="toggleSound()">🔊</button>
      <div class="bottom-balance" id="balanceText">2,000,000</div>
      <button class="bottom-icon-btn" onclick="openModal('historyModal')">📜</button>
    </div>
  </div>

  <div class="modal-backdrop" id="helpModal" onclick="closeBg(event, 'helpModal')">
    <div class="modal-card">
      <div class="modal-head"><span>📖 LUẬT BLACKJACK 3D PRO</span><button class="modal-close" onclick="closeModal('helpModal')">✕</button></div>
      <div style="font-size:12.5px;line-height:1.55;">
        <p>• Bộ bài 6-deck xáo ngẫu nhiên an toàn ở Server.</p>
        <p>• <b>A</b> linh hoạt 1 hoặc 11 điểm. Blackjack tự nhiên trả <b>3:2</b>.</p>
        <p>• Hỗ trợ <b>Hit, Stand, Double, Split</b> (tối đa 4 tay), <b>Surrender</b> (hoàn 50%).</p>
        <p>• Chống thanh toán trùng (Idempotency) & phục hồi ván khi mất kết nối.</p>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="historyModal" onclick="closeBg(event, 'historyModal')">
    <div class="modal-card">
      <div class="modal-head"><span>📜 LỊCH SỬ VÁN</span><button class="modal-close" onclick="closeModal('historyModal')">✕</button></div>
      <div id="historyList">Chưa có lịch sử ván.</div>
    </div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { tg.ready(); tg.expand(); }

    const SUIT_SYM = { S: "♠", C: "♣", D: "♦", H: "♥" };
    const isRedSuit = (s) => s === "H" || s === "D";
    const fmt = (n) => Number(n || 0).toLocaleString("en-US");

    let selectedBet = 100000;
    let currentState = null;
    let soundOn = true;
    let audioCtx = null;

    function getUserId() {
      if (tg?.initDataUnsafe?.user?.id) return String(tg.initDataUnsafe.user.id);
      return new URLSearchParams(location.search).get("uid") || "guest_demo";
    }
    function playTone(freq, dur = 0.07, type = "triangle", vol = 0.12) {
      if (!soundOn) return;
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.65), now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + dur + 0.01);
    }

    function renderCard(c) {
      if (c.hidden) {
        return '<div class="card-3d flipped"><div class="card-inner"><div class="card-face"></div><div class="card-back"></div></div></div>';
      }
      const sym = SUIT_SYM[c.s] || c.s;
      const cls = isRedSuit(c.s) ? "red" : "black";
      return '<div class="card-3d"><div class="card-inner"><div class="card-face ' + cls + '"><div>' + c.r + sym + '</div><div class="card-suit-big">' + sym + '</div></div><div class="card-back"></div></div></div>';
    }

    function renderState(st) {
      currentState = st;
      document.getElementById("balanceText").textContent = fmt(st.balance);
      document.getElementById("dealerScore").textContent = st.dealerCards?.length
        ? (st.dealerInfo?.hidden ? st.dealerInfo.total + "+" : String(st.dealerInfo.total))
        : "-";
      document.getElementById("dealerCards").innerHTML = (st.dealerCards || []).map(renderCard).join("");

      document.getElementById("playerHands").innerHTML = (st.hands || []).map((h, i) => {
        const active = st.state === "PLAYER_TURN" && i === st.activeHandIndex ? "active" : "";
        const out = h.outcome ? " · " + h.outcome + " (+" + fmt(h.payout) + ")" : "";
        return '<div class="hand-card-box ' + active + '"><div class="cards-row">' + h.cards.map(renderCard).join("") + '</div><div class="score-pill">' + h.eval.total + (h.eval.isSoft ? " Soft" : "") + " · " + fmt(h.bet) + out + '</div></div>';
      }).join("");

      const badge = document.getElementById("statusBadge");
      if (st.state === "PLAYER_TURN") badge.textContent = "Tới lượt bạn hành động (" + st.cardsRemaining + " lá còn)";
      else if (st.state === "SETTLED") badge.textContent = "Ván đã kết thúc — Chọn chip để đặt cược mới";
      else badge.textContent = "Chọn mức cược và bấm ĐẶT CƯỢC";

      const can = (a) => (st.allowedActions || []).includes(a);
      document.getElementById("btnDeal").disabled = st.state === "PLAYER_TURN";
      document.getElementById("btnHit").disabled = !can("hit");
      document.getElementById("btnStand").disabled = !can("stand");
      document.getElementById("btnDouble").disabled = !can("double");
      document.getElementById("btnSplit").disabled = !can("split");
      document.getElementById("btnSurrender").disabled = !can("surrender");

      const histEl = document.getElementById("historyList");
      histEl.innerHTML = (st.history || []).map((r) =>
        '<div class="hist-item"><b>' + (r.outcomes || []).join(", ") + '</b> · Cược ' + fmt(r.totalBet) + ' → Nhận <b>' + fmt(r.totalPayout) + '</b></div>'
      ).join("") || "Chưa có lịch sử ván.";
    }

    async function apiPost(path, payload) {
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: getUserId(), initData: tg?.initData || "", ...payload }),
      });
      return await res.json();
    }

    async function syncState() {
      try {
        const data = await apiPost("/api/blackjack/state", {});
        if (data?.ok) renderState(data);
      } catch (e) {}
    }

    async function placeBet() {
      playTone(920, 0.05, "triangle");
      const data = await apiPost("/api/blackjack/bet", { bet: selectedBet });
      if (!data?.ok) { alert(data?.error || "Không thể đặt cược"); return; }
      playTone(440, 0.06, "sine");
      renderState(data);
    }

    async function sendAction(action) {
      playTone(460, 0.06, "sine");
      const data = await apiPost("/api/blackjack/action", { action, roundId: currentState?.roundId });
      if (!data?.ok) { alert(data?.error || "Hành động không hợp lệ"); return; }
      if (data.state === "SETTLED") {
        const won = (data.hands || []).some((h) => h.payout > h.bet);
        if (won) { playTone(660, 0.09); setTimeout(() => playTone(880, 0.14), 90); }
        else playTone(260, 0.16, "sawtooth", 0.08);
      }
      renderState(data);
    }

    document.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedBet = parseInt(btn.dataset.bet, 10);
        playTone(920, 0.05, "triangle");
      });
    });

    function toggleSound() { soundOn = !soundOn; document.getElementById("soundBtn").textContent = soundOn ? "🔊" : "🔇"; }
    function enterTable() { document.getElementById("lobbyScreen").classList.add("hidden"); syncState(); }
    function openModal(id) { document.getElementById(id).classList.add("open"); }
    function closeModal(id) { document.getElementById(id).classList.remove("open"); }
    function closeBg(e, id) { if (e.target.id === id) closeModal(id); }
    function closeWebApp() { if (tg) tg.close(); }

    syncState();
  </script>
</body>
</html>`;

// =========================================================================
// API HANDLER ĐẦY ĐỦ CHO CLOUDFLARE WORKER (STATE / BET / ACTION + SETTLE)
// =========================================================================
const memStore = {
  rounds: new Map(),
  history: new Map(),
  settled: new Set(),
};
const blackjackEngine = new BlackjackServerEngine(6);

function jsonRes(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function handleBlackjackApi(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const url = new URL(request.url);
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return jsonRes({ ok: false, error: config.maintenance_msg || "Hệ thống đang bảo trì." });
  }

  const kv = env?.BOT_KV || null;
  const roundKey = `BJ_ROUND_${userId}`;
  const histKey = `BJ_HIST_${userId}`;

  const getRound = async () => {
    if (kv) return await kv.get(roundKey, { type: "json" });
    return memStore.rounds.get(userId) || null;
  };
  const saveRound = async (r) => {
    memStore.rounds.set(userId, r);
    if (kv) await kv.put(roundKey, JSON.stringify(r));
  };
  const getHistory = async () => {
    if (kv) return (await kv.get(histKey, { type: "json" })) || [];
    return memStore.history.get(userId) || [];
  };
  const recordSettlement = async (round) => {
    const idemKey = `BJ_SETTLED_${round.roundId}`;
    const already = kv ? await kv.get(idemKey, "text") : memStore.settled.has(round.roundId);
    if (already) return;
    memStore.settled.add(round.roundId);
    if (kv) await kv.put(idemKey, "1", { expirationTtl: 86400 * 7 });
    const list = await getHistory();
    list.unshift({
      roundId: round.roundId,
      settledAt: round.settledAt,
      totalBet: round.hands.reduce((s, h) => s + h.bet, 0),
      totalPayout: round.hands.reduce((s, h) => s + h.payout, 0),
      outcomes: round.hands.map((h) => h.outcome),
    });
    const trimmed = list.slice(0, 50);
    memStore.history.set(userId, trimmed);
    if (kv) await kv.put(histKey, JSON.stringify(trimmed));
  };

  const currentBalance = await getUserBalance(userId, config, env);
  const wallet = { balance: currentBalance };

  if (url.pathname.endsWith("/state")) {
    const round = await getRound();
    const history = await getHistory();
    return jsonRes({
      ok: true,
      ...sanitizeBlackjackRoundForClient(round, wallet.balance),
      history: history.slice(0, 15),
    });
  }

  if (url.pathname.endsWith("/bet")) {
    const existing = await getRound();
    if (existing && existing.state === GAME_STATES.PLAYER_TURN) {
      return jsonRes({
        ok: false,
        error: "Bạn đang có ván chơi dở. Vui lòng hoàn tất ván hiện tại.",
        ...sanitizeBlackjackRoundForClient(existing, wallet.balance),
      }, 400);
    }
    try {
      const round = blackjackEngine.startRound({ userId, bet: body.bet, wallet });
      await setUserBalance(userId, wallet.balance, env);
      await saveRound(round);
      if (round.state === GAME_STATES.SETTLED) await recordSettlement(round);
      return jsonRes({
        ok: true,
        ...sanitizeBlackjackRoundForClient(round, wallet.balance),
        history: (await getHistory()).slice(0, 15),
      });
    } catch (err) {
      return jsonRes({ ok: false, error: err.message }, 400);
    }
  }

  if (url.pathname.endsWith("/action")) {
    const round = await getRound();
    if (!round || (body.roundId && round.roundId !== body.roundId)) {
      return jsonRes({ ok: false, error: "Không tìm thấy ván chơi hợp lệ." }, 404);
    }
    try {
      blackjackEngine.applyAction(round, body.action, wallet);
      await setUserBalance(userId, wallet.balance, env);
      await saveRound(round);
      if (round.state === GAME_STATES.SETTLED) await recordSettlement(round);
      return jsonRes({
        ok: true,
        ...sanitizeBlackjackRoundForClient(round, wallet.balance),
        history: (await getHistory()).slice(0, 15),
      });
    } catch (err) {
      return jsonRes({ ok: false, error: err.message }, 400);
    }
  }

  return jsonRes({ ok: false, error: "Endpoint không hỗ trợ." }, 404);
}

// Giữ tương thích ngược với router cũ của Worker
export async function handleXiDachSettle(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return jsonRes({ ok: false, error: config.maintenance_msg });
  }

  const currentBalance = await getUserBalance(userId, config, env);
  const delta = parseInt(body.delta, 10) || 0;
  const newBalance = Math.max(0, currentBalance + delta);
  await setUserBalance(userId, newBalance, env);

  return jsonRes({ ok: true, newBalance });
}
