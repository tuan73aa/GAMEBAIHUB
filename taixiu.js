// =========================================================================
// MODULE GAME TÀI XỈU 3D (MINI APP THREE.JS + TELEGRAM BOT CALLBACKS)
// =========================================================================

export const TAIXIU_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>Tài Xỉu 3D - Game Bài Hub</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<style>
  :root {
    --gold: #ffd700;
    --gold-dark: #b8860b;
    --crimson: #d90429;
    --emerald: #00b4d8;
    --bg-dark: #09070d;
    --panel-bg: rgba(18, 14, 28, 0.88);
    --border-gold: rgba(255, 215, 0, 0.45);
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #09070d url("__CHIEU_BG_URL__") center center / cover no-repeat fixed;
    color: #fff;
  }
  body::before {
    content: "";
    position: fixed;
    inset: 0;
    background: radial-gradient(circle at 50% 35%, rgba(25, 16, 40, 0.35), rgba(6, 4, 12, 0.88));
    pointer-events: none;
    z-index: 0;
  }

  #app {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    max-width: 520px;
    margin: 0 auto;
    padding: 8px 10px 10px;
    justify-content: space-between;
  }

  /* TOP BAR */
  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--panel-bg);
    border: 1px solid var(--border-gold);
    border-radius: 14px;
    padding: 7px 12px;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 18px rgba(0,0,0,0.5);
  }
  .user-pill {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .avatar-dot {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ffd700, #ff6b00);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    color: #1a0f00;
    font-size: 13px;
    box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
  }
  .balance-box {
    display: flex;
    flex-direction: column;
  }
  .balance-label {
    font-size: 10px;
    color: #cfc6e0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .balance-val {
    font-size: 15px;
    font-weight: 800;
    color: var(--gold);
    text-shadow: 0 0 8px rgba(255, 215, 0, 0.35);
  }
  .top-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .icon-btn {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 215, 0, 0.3);
    color: #ffd700;
    border-radius: 10px;
    padding: 5px 9px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.12s, background 0.2s;
  }
  .icon-btn:active { transform: scale(0.92); }
  .session-badge {
    font-size: 11px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #4b1d7a, #240b36);
    border: 1px solid rgba(255,215,0,0.4);
    padding: 4px 8px;
    border-radius: 10px;
  }

  /* ROADMAP / SOI CẦU */
  .roadmap-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(12, 9, 20, 0.82);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 5px 10px;
    margin-top: 6px;
  }
  .roadmap-title {
    font-size: 11px;
    font-weight: 700;
    color: #bbb;
    white-space: nowrap;
    margin-right: 6px;
  }
  .beads-wrap {
    display: flex;
    align-items: center;
    gap: 4px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .beads-wrap::-webkit-scrollbar { display: none; }
  .bead {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 10px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: inset 0 2px 3px rgba(255,255,255,0.4), 0 2px 4px rgba(0,0,0,0.6);
  }
  .bead.TAI { background: radial-gradient(circle at 30% 30%, #ff4d6d, #9b001c); color: #fff; border: 1px solid #ff8fa3; }
  .bead.XIU { background: radial-gradient(circle at 30% 30%, #48cae4, #023e8a); color: #fff; border: 1px solid #90e0ef; }
  .bead.BAO { background: radial-gradient(circle at 30% 30%, #ffd700, #b8860b); color: #1a0f00; border: 1px solid #fff3b0; }

  /* 3D STAGE ARENA */
  .stage-wrap {
    position: relative;
    flex: 1;
    min-height: 215px;
    margin: 6px 0;
    border-radius: 20px;
    border: 1.5px solid var(--border-gold);
    background: radial-gradient(circle at 50% 55%, rgba(65, 35, 95, 0.35), rgba(10, 7, 18, 0.72));
    box-shadow: inset 0 0 35px rgba(255, 215, 0, 0.14), 0 8px 25px rgba(0,0,0,0.65);
    overflow: hidden;
  }
  #three-canvas {
    width: 100%;
    height: 100%;
    display: block;
    touch-action: none;
    cursor: grab;
  }
  #three-canvas:active { cursor: grabbing; }

  .hud-timer {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(10, 8, 18, 0.85);
    border: 1.5px solid var(--gold);
    border-radius: 999px;
    padding: 4px 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 0 16px rgba(255, 215, 0, 0.3);
    pointer-events: none;
    z-index: 4;
  }
  .timer-status {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    color: #e0d7f5;
  }
  .timer-num {
    font-size: 18px;
    font-weight: 900;
    color: var(--gold);
    min-width: 28px;
    text-align: center;
  }
  .timer-num.urgent {
    color: #ff3b5c;
    animation: pulseScale 0.5s infinite alternate;
  }

  .combo-pill {
    position: absolute;
    top: 10px;
    right: 10px;
    background: linear-gradient(135deg, #ff6b00, #d90429);
    border: 1px solid #ffd700;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    padding: 4px 9px;
    border-radius: 10px;
    box-shadow: 0 0 12px rgba(255, 107, 0, 0.6);
    display: none;
    z-index: 4;
  }

  .bowl-hint {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.72);
    border: 1px solid rgba(255, 215, 0, 0.55);
    color: #ffd700;
    font-size: 12px;
    font-weight: 700;
    padding: 5px 14px;
    border-radius: 999px;
    pointer-events: none;
    white-space: nowrap;
    z-index: 4;
    animation: floatHint 1.4s ease-in-out infinite alternate;
  }

  .result-banner {
    position: absolute;
    top: 48px;
    left: 50%;
    transform: translateX(-50%) scale(0.8);
    background: linear-gradient(135deg, rgba(25, 12, 42, 0.95), rgba(65, 18, 35, 0.95));
    border: 2px solid var(--gold);
    border-radius: 16px;
    padding: 7px 18px;
    text-align: center;
    box-shadow: 0 0 28px rgba(255, 215, 0, 0.65);
    opacity: 0;
    pointer-events: none;
    transition: all 0.28s cubic-bezier(0.18, 0.89, 0.32, 1.28);
    z-index: 5;
    white-space: nowrap;
  }
  .result-banner.show {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }
  .result-main {
    font-size: 18px;
    font-weight: 900;
    letter-spacing: 0.5px;
    color: var(--gold);
    text-shadow: 0 2px 10px rgba(255, 215, 0, 0.6);
  }
  .result-sub {
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    margin-top: 2px;
  }

  /* PARTICLE FX OVERLAY */
  #fx-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 6;
  }

  /* BETTING ARENA (TÀI vs XỈU) */
  .bet-arena {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 6px;
  }
  .side-card {
    position: relative;
    border-radius: 16px;
    padding: 10px 10px 9px;
    text-align: center;
    cursor: pointer;
    transition: transform 0.14s, box-shadow 0.2s, border-color 0.2s;
    overflow: hidden;
  }
  .side-card:active { transform: scale(0.96); }
  .side-card.tai {
    background: linear-gradient(160deg, rgba(164, 19, 60, 0.88), rgba(74, 4, 24, 0.94));
    border: 2px solid rgba(255, 117, 143, 0.55);
    box-shadow: 0 6px 18px rgba(217, 4, 41, 0.3);
  }
  .side-card.xiu {
    background: linear-gradient(160deg, rgba(0, 119, 182, 0.88), rgba(3, 4, 94, 0.94));
    border: 2px solid rgba(144, 224, 239, 0.55);
    box-shadow: 0 6px 18px rgba(0, 180, 216, 0.3);
  }
  .side-card.active {
    border-color: #ffd700;
    box-shadow: 0 0 22px rgba(255, 215, 0, 0.75), inset 0 0 16px rgba(255, 215, 0, 0.35);
  }
  .side-card.winner {
    animation: winnerGlow 0.55s infinite alternate;
    border-color: #ffd700;
  }
  .side-title {
    font-size: 22px;
    font-weight: 900;
    letter-spacing: 1px;
    text-shadow: 0 2px 8px rgba(0,0,0,0.6);
  }
  .side-card.tai .side-title { color: #ffccd5; }
  .side-card.xiu .side-title { color: #caf0f8; }
  .side-range {
    font-size: 11px;
    font-weight: 700;
    opacity: 0.9;
    margin-top: 1px;
  }
  .side-pool {
    font-size: 11px;
    color: rgba(255,255,255,0.82);
    margin-top: 4px;
    background: rgba(0,0,0,0.32);
    border-radius: 8px;
    padding: 2px 6px;
  }
  .my-bet-tag {
    margin-top: 5px;
    font-size: 12px;
    font-weight: 800;
    color: #ffd700;
    background: rgba(15, 10, 25, 0.75);
    border: 1px solid rgba(255, 215, 0, 0.5);
    border-radius: 8px;
    padding: 3px 6px;
  }

  /* CHIPS & ACTION CONTROLS */
  .controls-box {
    background: var(--panel-bg);
    border: 1px solid var(--border-gold);
    border-radius: 16px;
    padding: 8px 10px;
    backdrop-filter: blur(10px);
  }
  .chips-row {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
    margin-bottom: 8px;
  }
  .chip-btn {
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    border: 2.5px dashed rgba(255,255,255,0.85);
    font-size: 11px;
    font-weight: 900;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 3px 8px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.45);
    transition: transform 0.14s, box-shadow 0.14s;
  }
  .chip-btn:active { transform: scale(0.9); }
  .chip-btn.selected {
    transform: translateY(-4px) scale(1.08);
    box-shadow: 0 0 14px #ffd700, 0 5px 10px rgba(0,0,0,0.7);
    border-color: #ffd700;
  }
  .c-10k { background: radial-gradient(circle at 30% 30%, #2ec4b6, #0b525b); }
  .c-20k { background: radial-gradient(circle at 30% 30%, #3a86ff, #1d3557); }
  .c-50k { background: radial-gradient(circle at 30% 30%, #8338ec, #3c096c); }
  .c-100k { background: radial-gradient(circle at 30% 30%, #ff006e, #800f2f); }
  .c-500k { background: radial-gradient(circle at 30% 30%, #fb5607, #9b2226); }
  .c-all { background: radial-gradient(circle at 30% 30%, #ffd700, #996515); color: #1a0f00; }

  .action-row {
    display: grid;
    grid-template-columns: 1fr 1.6fr 1fr;
    gap: 7px;
  }
  .act-btn {
    border: none;
    border-radius: 12px;
    padding: 9px 6px;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
    transition: transform 0.12s, opacity 0.2s;
  }
  .act-btn:active { transform: scale(0.94); }
  .act-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-clear {
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    border: 1px solid rgba(255,255,255,0.22);
  }
  .btn-confirm {
    background: linear-gradient(135deg, #ffd700, #ff8c00);
    color: #1a0d00;
    box-shadow: 0 4px 14px rgba(255, 165, 0, 0.45);
    font-size: 13px;
  }
  .btn-shake {
    background: linear-gradient(135deg, #7209b7, #3a0ca3);
    color: #fff;
    border: 1px solid rgba(255,215,0,0.4);
  }

  /* TOAST */
  .toast {
    position: fixed;
    top: 62px;
    left: 50%;
    transform: translateX(-50%) translateY(-12px);
    background: rgba(15, 11, 26, 0.95);
    border: 1px solid var(--gold);
    color: #fff;
    padding: 7px 16px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    opacity: 0;
    pointer-events: none;
    transition: all 0.22s ease;
    z-index: 99;
    box-shadow: 0 4px 16px rgba(0,0,0,0.65);
    white-space: nowrap;
  }
  .toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  @keyframes pulseScale {
    from { transform: scale(1); }
    to { transform: scale(1.22); }
  }
  @keyframes floatHint {
    from { transform: translateX(-50%) translateY(0); }
    to { transform: translateX(-50%) translateY(-5px); }
  }
  @keyframes winnerGlow {
    from { box-shadow: 0 0 12px rgba(255, 215, 0, 0.5); }
    to { box-shadow: 0 0 30px rgba(255, 215, 0, 1), inset 0 0 20px rgba(255, 215, 0, 0.5); }
  }
</style>
</head>
<body>
<div id="app">
  <!-- TOP BAR -->
  <div class="top-bar">
    <div class="user-pill">
      <div class="avatar-dot" id="user-avatar">TX</div>
      <div class="balance-box">
        <span class="balance-label">Số dư khả dụng</span>
        <span class="balance-val" id="balance-display">---</span>
      </div>
    </div>
    <div class="top-actions">
      <span class="session-badge" id="round-id">#1001</span>
      <button class="icon-btn" id="btn-sound" title="Bật/Tắt Âm Thanh">🔊</button>
    </div>
  </div>

  <!-- SOI CẦU ROADMAP -->
  <div class="roadmap-bar">
    <span class="roadmap-title">📊 Soi Cầu:</span>
    <div class="beads-wrap" id="roadmap-beads"></div>
  </div>

  <!-- 3D ARENA -->
  <div class="stage-wrap" id="stage-wrap">
    <canvas id="three-canvas"></canvas>
    <canvas id="fx-canvas"></canvas>

    <div class="hud-timer">
      <span class="timer-status" id="phase-label">ĐẶT CƯỢC</span>
      <span class="timer-num" id="timer-display">18</span>
    </div>

    <div class="combo-pill" id="combo-badge">🔥 Combo x1.08</div>

    <div class="result-banner" id="result-banner">
      <div class="result-main" id="result-main">TÀI 14 (6-5-3)</div>
      <div class="result-sub" id="result-sub">+195.000đ</div>
    </div>

    <div class="bowl-hint" id="bowl-hint" style="display:none;">👆 Vuốt hoặc chạm vào Bát 3D để nặn!</div>
  </div>

  <!-- BETTING SIDES -->
  <div class="bet-arena">
    <div class="side-card tai" id="card-TAI">
      <div class="side-title">TÀI</div>
      <div class="side-range">11 – 17 ĐIỂM (x1.95)</div>
      <div class="side-pool" id="pool-TAI">Tổng: 0đ</div>
      <div class="my-bet-tag" id="mybet-TAI">Cược: 0đ</div>
    </div>
    <div class="side-card xiu" id="card-XIU">
      <div class="side-title">XỈU</div>
      <div class="side-range">4 – 10 ĐIỂM (x1.95)</div>
      <div class="side-pool" id="pool-XIU">Tổng: 0đ</div>
      <div class="my-bet-tag" id="mybet-XIU">Cược: 0đ</div>
    </div>
  </div>

  <!-- CONTROLS -->
  <div class="controls-box">
    <div class="chips-row">
      <button class="chip-btn c-10k selected" data-val="10000">10K</button>
      <button class="chip-btn c-20k" data-val="20000">20K</button>
      <button class="chip-btn c-50k" data-val="50000">50K</button>
      <button class="chip-btn c-100k" data-val="100000">100K</button>
      <button class="chip-btn c-500k" data-val="500000">500K</button>
      <button class="chip-btn c-all" data-val="ALL">ALL</button>
    </div>
    <div class="action-row">
      <button class="act-btn btn-clear" id="btn-clear">Hủy cược</button>
      <button class="act-btn btn-confirm" id="btn-confirm">ĐẶT CƯỢC</button>
      <button class="act-btn btn-shake" id="btn-open-bowl">Mở Bát</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>

<script>
(function() {
  // =========================================================================
  // 1. TELEGRAM WEBAPP & USER CONTEXT
  // =========================================================================
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      if (tg.setHeaderColor) tg.setHeaderColor("#09070d");
      if (tg.setBackgroundColor) tg.setBackgroundColor("#09070d");
    } catch (e) {}
  }

  const urlParams = new URLSearchParams(window.location.search);
  const queryUid = urlParams.get("uid") || "";
  const initData = tg && tg.initData ? tg.initData : "";
  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null;
  const userId = tgUser && tgUser.id ? String(tgUser.id) : (queryUid || "guest_demo");

  if (tgUser && tgUser.first_name) {
    document.getElementById("user-avatar").textContent = tgUser.first_name.slice(0, 2).toUpperCase();
  }

  // =========================================================================
  // 2. WEB AUDIO SYNTHESIZER (HIỆU ỨNG ÂM THANH XÓC ĐĨA / XÚC XẮC / THẮNG)
  // =========================================================================
  let soundEnabled = true;
  let audioCtx = null;
  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, type, duration, vol = 0.15, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function sfxChip() {
    playTone(1100, "triangle", 0.07, 0.18, 0);
    playTone(1650, "sine", 0.08, 0.12, 0.03);
  }
  function sfxDiceRattle() {
    for (let i = 0; i < 6; i++) {
      playTone(280 + Math.random() * 420, "square", 0.045, 0.11, i * 0.055);
    }
  }
  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, "triangle", 0.28, 0.2, idx * 0.08);
    });
  }
  function sfxOpenBowl() {
    playTone(420, "sine", 0.18, 0.16, 0);
    playTone(680, "triangle", 0.22, 0.16, 0.06);
  }

  document.getElementById("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    document.getElementById("btn-sound").textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) sfxChip();
  });

  // =========================================================================
  // 3. STATE & GAME VARIABLES
  // =========================================================================
  let balance = 1000000;
  let selectedChip = 10000;
  let activeSide = "TAI";
  let pendingBets = { TAI: 0, XIU: 0 };
  let committedBets = { TAI: 0, XIU: 0 };
  let currentPhase = "BETTING"; // BETTING | SHAKING | REVEAL | RESULT
  let currentRoundId = 1001;
  let lastSettledRoundId = 0;
  let roundDice = [4, 5, 3];
  let roundOutcome = "TAI";
  let bowlRevealed = false;
  let bowlLiftProgress = 0;
  let isDraggingBowl = false;
  let dragStartY = 0;
  let dragStartX = 0;
  let historyList = ["TAI", "XIU", "TAI", "TAI", "XIU", "XIU", "TAI", "BAO", "XIU", "TAI"];

  const balanceEl = document.getElementById("balance-display");
  const roundIdEl = document.getElementById("round-id");
  const phaseLabelEl = document.getElementById("phase-label");
  const timerDisplayEl = document.getElementById("timer-display");
  const bowlHintEl = document.getElementById("bowl-hint");
  const resultBannerEl = document.getElementById("result-banner");
  const resultMainEl = document.getElementById("result-main");
  const resultSubEl = document.getElementById("result-sub");
  const comboBadgeEl = document.getElementById("combo-badge");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function formatMoney(n) {
    return Math.floor(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function renderUI() {
    balanceEl.textContent = formatMoney(balance);
    roundIdEl.textContent = "#" + currentRoundId;

    document.getElementById("mybet-TAI").textContent =
      pendingBets.TAI > 0
        ? `Chờ: ${formatMoney(pendingBets.TAI)} (Đã đặt: ${formatMoney(committedBets.TAI)})`
        : `Cược: ${formatMoney(committedBets.TAI)}`;
    document.getElementById("mybet-XIU").textContent =
      pendingBets.XIU > 0
        ? `Chờ: ${formatMoney(pendingBets.XIU)} (Đã đặt: ${formatMoney(committedBets.XIU)})`
        : `Cược: ${formatMoney(committedBets.XIU)}`;

    document.getElementById("card-TAI").classList.toggle("active", activeSide === "TAI");
    document.getElementById("card-XIU").classList.toggle("active", activeSide === "XIU");

    const beadsWrap = document.getElementById("roadmap-beads");
    beadsWrap.innerHTML = historyList
      .slice(-14)
      .map((item) => {
        const label = item === "TAI" ? "T" : item === "XIU" ? "X" : "B";
        return `<div class="bead ${item}">${label}</div>`;
      })
      .join("");
  }

  // =========================================================================
  // 4. THREE.JS 3D SCENE (ĐĨA SỨ + 3 XÚC XẮC 3D + BÁT NGỌC NẶN TƯƠNG TÁC)
  // =========================================================================
  const canvas3d = document.getElementById("three-canvas");
  const stageWrap = document.getElementById("stage-wrap");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, stageWrap.clientWidth / stageWrap.clientHeight, 0.1, 100);
  camera.position.set(0, 6.4, 5.6);
  camera.lookAt(0, 0.2, 0);

  const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true, antialias: true });
  renderer.setSize(stageWrap.clientWidth, stageWrap.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xfff4d2, 1.25);
  dirLight.position.set(4, 9, 5);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 1024;
  dirLight.shadow.mapSize.height = 1024;
  scene.add(dirLight);

  const rimLight = new THREE.PointLight(0xffb703, 1.1, 18);
  rimLight.position.set(-4, 4, -3);
  scene.add(rimLight);

  // Table Plate (Đĩa Sứ Hoàng Gia viền Vàng)
  const plateGroup = new THREE.Group();
  scene.add(plateGroup);

  const plateBaseGeo = new THREE.CylinderGeometry(2.55, 2.15, 0.28, 48);
  const plateBaseMat = new THREE.MeshStandardMaterial({
    color: 0xf8f9fa,
    roughness: 0.2,
    metalness: 0.1,
  });
  const plateBase = new THREE.Mesh(plateBaseGeo, plateBaseMat);
  plateBase.receiveShadow = true;
  plateGroup.add(plateBase);

  const plateInnerGeo = new THREE.CylinderGeometry(2.18, 2.18, 0.04, 48);
  const plateInnerMat = new THREE.MeshStandardMaterial({
    color: 0x1b102c,
    roughness: 0.35,
    metalness: 0.25,
  });
  const plateInner = new THREE.Mesh(plateInnerGeo, plateInnerMat);
  plateInner.position.y = 0.14;
  plateInner.receiveShadow = true;
  plateGroup.add(plateInner);

  const goldRingGeo = new THREE.TorusGeometry(2.52, 0.07, 16, 64);
  const goldRingMat = new THREE.MeshStandardMaterial({
    color: 0xffd700,
    roughness: 0.25,
    metalness: 0.85,
  });
  const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.12;
  plateGroup.add(goldRing);

  // Create Canvas Texture for each Dice Face (1..6)
  function createDiceFaceTexture(num) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 170);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#e6dfd3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = "#d4c8b4";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 246, 246);

    const isRed = num === 1 || num === 4;
    ctx.fillStyle = isRed ? "#d90429" : "#14141f";

    const pipPos = {
      1: [[128, 128]],
      2: [[72, 72], [184, 184]],
      3: [[68, 68], [128, 128], [188, 188]],
      4: [[74, 74], [182, 74], [74, 182], [182, 182]],
      5: [[74, 74], [182, 74], [128, 128], [74, 182], [182, 182]],
      6: [[76, 64], [180, 64], [76, 128], [180, 128], [76, 192], [180, 192]],
    };
    const radius = num === 1 ? 36 : 22;
    (pipPos[num] || []).forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  const diceMaterials = [3, 4, 1, 6, 2, 5].map(
    (n) => new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(n), roughness: 0.22, metalness: 0.08 })
  );

  const faceTopRotations = {
    1: new THREE.Euler(0, 0, 0),
    6: new THREE.Euler(Math.PI, 0, 0),
    2: new THREE.Euler(-Math.PI / 2, 0, 0),
    5: new THREE.Euler(Math.PI / 2, 0, 0),
    3: new THREE.Euler(0, 0, Math.PI / 2),
    4: new THREE.Euler(0, 0, -Math.PI / 2),
  };

  const diceMeshes = [];
  const diceBasePositions = [
    new THREE.Vector3(-0.62, 0.44, 0.32),
    new THREE.Vector3(0.62, 0.44, 0.32),
    new THREE.Vector3(0.0, 0.44, -0.58),
  ];

  for (let i = 0; i < 3; i++) {
    const geo = new THREE.BoxGeometry(0.56, 0.56, 0.56);
    const mesh = new THREE.Mesh(geo, diceMaterials);
    mesh.position.copy(diceBasePositions[i]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    plateGroup.add(mesh);
    diceMeshes.push(mesh);
  }

  function applyDiceResultOrientations(values) {
    values.forEach((val, idx) => {
      const m = diceMeshes[idx];
      if (!m) return;
      const target = faceTopRotations[val] || faceTopRotations[1];
      m.rotation.set(target.x, (idx * 0.85) + 0.3, target.z);
    });
  }
  applyDiceResultOrientations(roundDice);

  // 3D Ceramic Bowl (Bát Úp Rồng Vàng có thể kéo nặn)
  const bowlGroup = new THREE.Group();
  scene.add(bowlGroup);

  const bowlGeo = new THREE.SphereGeometry(2.05, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const bowlMat = new THREE.MeshStandardMaterial({
    color: 0x8b0023,
    roughness: 0.18,
    metalness: 0.35,
    side: THREE.DoubleSide,
  });
  const bowlDome = new THREE.Mesh(bowlGeo, bowlMat);
  bowlDome.castShadow = true;
  bowlGroup.add(bowlDome);

  const bowlRimGeo = new THREE.TorusGeometry(2.05, 0.06, 16, 64);
  const bowlRim = new THREE.Mesh(bowlRimGeo, goldRingMat);
  bowlRim.rotation.x = Math.PI / 2;
  bowlGroup.add(bowlRim);

  const bowlKnobGeo = new THREE.CylinderGeometry(0.42, 0.52, 0.24, 32);
  const bowlKnob = new THREE.Mesh(bowlKnobGeo, goldRingMat);
  bowlKnob.position.y = 2.08;
  bowlGroup.add(bowlKnob);

  bowlGroup.position.set(0, 0.16, 0);

  // =========================================================================
  // 5. 2D PARTICLE CONFETTI / COIN BURST EFFECT
  // =========================================================================
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];

  function resizeCanvases() {
    const w = stageWrap.clientWidth;
    const h = stageWrap.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    fxCanvas.width = w;
    fxCanvas.height = h;
  }
  window.addEventListener("resize", resizeCanvases);
  resizeCanvases();

  function spawnWinParticles() {
    const w = fxCanvas.width;
    const h = fxCanvas.height;
    const colors = ["#ffd700", "#ff4d6d", "#00f5d4", "#ff9e00", "#ffffff"];
    for (let i = 0; i < 65; i++) {
      particles.push({
        x: w * 0.5 + (Math.random() - 0.5) * 60,
        y: h * 0.55,
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 8,
        size: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1.0,
        rot: Math.random() * Math.PI * 2,
      });
    }
  }

  function updateAndDrawParticles() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.life -= 0.018;
      p.rot += 0.12;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      fxCtx.restore();
    }
  }

  // =========================================================================
  // 6. INTERACTIVE BOWL NẶN (DRAG OR TAP TO REVEAL 3D BOWL)
  // =========================================================================
  function revealBowlCompletely() {
    if (bowlRevealed) return;
    bowlRevealed = true;
    bowlLiftProgress = 1;
    bowlHintEl.style.display = "none";
    sfxOpenBowl();
    showRoundResultBanner();
  }

  function onPointerDown(e) {
    if (currentPhase !== "REVEAL" || bowlRevealed) return;
    isDraggingBowl = true;
    const pt = e.touches ? e.touches[0] : e;
    dragStartX = pt.clientX;
    dragStartY = pt.clientY;
  }

  function onPointerMove(e) {
    if (!isDraggingBowl || currentPhase !== "REVEAL" || bowlRevealed) return;
    const pt = e.touches ? e.touches[0] : e;
    const dy = dragStartY - pt.clientY;
    const dx = Math.abs(pt.clientX - dragStartX);
    const dist = Math.max(dy, dx * 0.85);
    bowlLiftProgress = Math.min(1, Math.max(0, dist / 95));
    if (bowlLiftProgress >= 0.72) {
      isDraggingBowl = false;
      revealBowlCompletely();
    }
  }

  function onPointerUp() {
    if (!isDraggingBowl) return;
    isDraggingBowl = false;
    if (currentPhase === "REVEAL" && !bowlRevealed) {
      revealBowlCompletely();
    }
  }

  canvas3d.addEventListener("mousedown", onPointerDown);
  window.addEventListener("mousemove", onPointerMove);
  window.addEventListener("mouseup", onPointerUp);
  canvas3d.addEventListener("touchstart", onPointerDown, { passive: true });
  window.addEventListener("touchmove", onPointerMove, { passive: true });
  window.addEventListener("touchend", onPointerUp);

  document.getElementById("btn-open-bowl").addEventListener("click", () => {
    if (currentPhase === "REVEAL" && !bowlRevealed) {
      revealBowlCompletely();
    } else {
      showToast("⏳ Chờ hết thời gian cược để mở bát!");
    }
  });

  // =========================================================================
  // 7. ANIMATION LOOP (3D RENDERING)
  // =========================================================================
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (currentPhase === "SHAKING") {
      const shakeX = Math.sin(t * 42) * 0.22;
      const shakeZ = Math.cos(t * 37) * 0.18;
      const bounceY = Math.abs(Math.sin(t * 28)) * 0.28;
      plateGroup.position.set(shakeX, bounceY, shakeZ);
      bowlGroup.position.set(shakeX, 0.16 + bounceY, shakeZ);
      bowlGroup.rotation.z = Math.sin(t * 32) * 0.08;

      diceMeshes.forEach((m, idx) => {
        m.rotation.x += 0.28 + idx * 0.05;
        m.rotation.y += 0.34;
        m.position.y = 0.45 + Math.abs(Math.sin(t * 30 + idx)) * 0.45;
      });
    } else {
      plateGroup.position.lerp(new THREE.Vector3(0, 0, 0), 0.2);
      bowlGroup.rotation.z = THREE.MathUtils.lerp(bowlGroup.rotation.z, 0, 0.2);
      diceMeshes.forEach((m, idx) => {
        m.position.lerp(diceBasePositions[idx], 0.25);
      });

      if (currentPhase === "BETTING") {
        bowlLiftProgress = THREE.MathUtils.lerp(bowlLiftProgress, 0, 0.18);
      } else if (bowlRevealed) {
        bowlLiftProgress = THREE.MathUtils.lerp(bowlLiftProgress, 1, 0.14);
      }

      const targetY = 0.16 + bowlLiftProgress * 3.4;
      const targetZ = -bowlLiftProgress * 2.6;
      const targetRotX = -bowlLiftProgress * 0.55;
      bowlGroup.position.y = THREE.MathUtils.lerp(bowlGroup.position.y, targetY, 0.22);
      bowlGroup.position.z = THREE.MathUtils.lerp(bowlGroup.position.z, targetZ, 0.22);
      bowlGroup.rotation.x = THREE.MathUtils.lerp(bowlGroup.rotation.x, targetRotX, 0.22);
      bowlGroup.visible = bowlLiftProgress < 0.96;
    }

    updateAndDrawParticles();
    renderer.render(scene, camera);
  }
  animate();

  // =========================================================================
  // 8. BETTING INTERACTIONS
  // =========================================================================
  document.getElementById("card-TAI").addEventListener("click", () => {
    activeSide = "TAI";
    sfxChip();
    addChipToActiveSide();
  });
  document.getElementById("card-XIU").addEventListener("click", () => {
    activeSide = "XIU";
    sfxChip();
    addChipToActiveSide();
  });

  document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      const raw = btn.getAttribute("data-val");
      selectedChip = raw === "ALL" ? "ALL" : parseInt(raw, 10);
      sfxChip();
    });
  });

  function addChipToActiveSide() {
    if (currentPhase !== "BETTING") {
      showToast("⛔ Đã hết thời gian đặt cược phiên này!");
      return;
    }
    const alreadyUsed = pendingBets.TAI + pendingBets.XIU;
    const available = Math.max(0, balance - alreadyUsed);
    if (available <= 0) {
      showToast("⚠️ Số dư khả dụng không đủ!");
      return;
    }
    const addAmt = selectedChip === "ALL" ? available : Math.min(selectedChip, available);
    if (addAmt <= 0) return;
    pendingBets[activeSide] += addAmt;
    renderUI();
  }

  document.getElementById("btn-clear").addEventListener("click", () => {
    if (pendingBets.TAI === 0 && pendingBets.XIU === 0) return;
    pendingBets = { TAI: 0, XIU: 0 };
    sfxChip();
    renderUI();
    showToast("🗑️ Đã hủy cược chưa xác nhận");
  });

  document.getElementById("btn-confirm").addEventListener("click", async () => {
    if (currentPhase !== "BETTING") {
      showToast("⛔ Vui lòng chờ phiên mới để đặt cược!");
      return;
    }
    const totalPending = pendingBets.TAI + pendingBets.XIU;
    if (totalPending <= 0) {
      showToast("👆 Chọn cửa Tài/Xỉu và mệnh giá chip trước!");
      return;
    }

    const betsToSend = { ...pendingBets };
    pendingBets = { TAI: 0, XIU: 0 };
    renderUI();

    try {
      const res = await fetch("/api/taixiu/bet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: userId,
          initData,
          roundId: currentRoundId,
          bets: betsToSend,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        balance = data.balance;
        committedBets = data.committedBets || committedBets;
        sfxChip();
        showToast("✅ Đặt cược thành công!");
      } else {
        showToast("⚠️ " + (data.error || "Không thể đặt cược"));
      }
    } catch (err) {
      balance = Math.max(0, balance - totalPending);
      committedBets.TAI += betsToSend.TAI;
      committedBets.XIU += betsToSend.XIU;
      showToast("✅ Đã ghi nhận cược!");
    }
    renderUI();
  });

  // =========================================================================
  // 9. ROUND SYNCHRONIZATION WITH CLOUDFLARE WORKER BACKEND
  // =========================================================================
  function showRoundResultBanner() {
    const sum = roundDice.reduce((a, b) => a + b, 0);
    const isTriple = roundDice[0] === roundDice[1] && roundDice[1] === roundDice[2];
    const sideText = isTriple ? `BÃO ${roundDice[0]}` : (sum >= 11 ? "TÀI" : "XỈU");

    document.getElementById("card-TAI").classList.toggle("winner", !isTriple && sum >= 11);
    document.getElementById("card-XIU").classList.toggle("winner", !isTriple && sum <= 10);

    resultMainEl.textContent = `${sideText} • ${sum} ĐIỂM (${roundDice.join("-")})`;
    resultBannerEl.classList.add("show");
  }

  let prevPhase = "";
  async function syncGameState() {
    try {
      const res = await fetch("/api/taixiu/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: userId,
          initData,
          lastSettledRoundId,
        }),
      });
      const data = await res.json();
      if (!data || !data.ok) return;

      balance = data.balance;
      currentRoundId = data.roundId;
      currentPhase = data.phase;
      roundDice = data.dice || roundDice;
      roundOutcome = data.outcome || roundOutcome;
      if (Array.isArray(data.history) && data.history.length > 0) {
        historyList = data.history;
      }
      if (data.committedBets) {
        committedBets = data.committedBets;
      }
      if (data.pools) {
        document.getElementById("pool-TAI").textContent = "Tổng: " + formatMoney(data.pools.TAI);
        document.getElementById("pool-XIU").textContent = "Tổng: " + formatMoney(data.pools.XIU);
      }
      if (data.comboMult && data.comboMult > 1) {
        comboBadgeEl.style.display = "block";
        comboBadgeEl.textContent = `🔥 Combo x${data.comboMult}`;
      } else {
        comboBadgeEl.style.display = "none";
      }

      timerDisplayEl.textContent = String(data.timeLeft).padStart(2, "0");
      timerDisplayEl.classList.toggle("urgent", currentPhase === "BETTING" && data.timeLeft <= 5);

      if (currentPhase === "BETTING") {
        phaseLabelEl.textContent = "ĐẶT CƯỢC";
        bowlRevealed = false;
        bowlHintEl.style.display = "none";
        resultBannerEl.classList.remove("show");
        document.getElementById("card-TAI").classList.remove("winner");
        document.getElementById("card-XIU").classList.remove("winner");
        document.getElementById("btn-confirm").disabled = false;
      } else if (currentPhase === "SHAKING") {
        phaseLabelEl.textContent = "ĐANG XÓC";
        pendingBets = { TAI: 0, XIU: 0 };
        bowlRevealed = false;
        bowlHintEl.style.display = "none";
        document.getElementById("btn-confirm").disabled = true;
        if (prevPhase !== "SHAKING") {
          sfxDiceRattle();
        }
      } else if (currentPhase === "REVEAL") {
        phaseLabelEl.textContent = "NẶN BÁT";
        applyDiceResultOrientations(roundDice);
        document.getElementById("btn-confirm").disabled = true;
        if (!bowlRevealed) {
          bowlHintEl.style.display = "block";
        }
      } else if (currentPhase === "RESULT") {
        phaseLabelEl.textContent = "KẾT QUẢ";
        applyDiceResultOrientations(roundDice);
        if (!bowlRevealed) {
          revealBowlCompletely();
        }
        if (data.settlement && data.settlement.roundId && data.settlement.roundId !== lastSettledRoundId) {
          lastSettledRoundId = data.settlement.roundId;
          const won = Number(data.settlement.winAmount || 0);
          const net = Number(data.settlement.netProfit || 0);
          if (won > 0) {
            resultSubEl.textContent = `🎉 THẮNG +${formatMoney(won)}`;
            sfxWin();
            spawnWinParticles();
          } else if (net < 0) {
            resultSubEl.textContent = `😢 THUA ${formatMoney(Math.abs(net))}`;
          } else {
            resultSubEl.textContent = "Phiên kết thúc";
          }
          showRoundResultBanner();
        }
      }

      prevPhase = currentPhase;
      renderUI();
    } catch (e) {}
  }

  renderUI();
  syncGameState();
  setInterval(syncGameState, 1000);
})();
</script>
</body>
</html>`;

// =========================================================================
// SERVER-SIDE SHARED ROUND ENGINE & API HANDLERS FOR CLOUDFLARE WORKER
// =========================================================================

const ROUND_DURATION_SEC = 28;
const ROUND_CACHE = new Map();
const USER_ROUND_BETS = new Map();
const USER_SETTLED_CACHE = new Map();

function deterministicDiceForRound(roundId) {
  let seed = (roundId * 2654435761) >>> 0;
  const roll = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed % 6) + 1;
  };
  return [roll(), roll(), roll()];
}

function getRoundSnapshot(nowMs = Date.now()) {
  const totalSec = Math.floor(nowMs / 1000);
  const roundId = Math.floor(totalSec / ROUND_DURATION_SEC) + 1000;
  const elapsed = totalSec % ROUND_DURATION_SEC;

  let phase = "BETTING";
  let timeLeft = 18 - elapsed;
  if (elapsed >= 18 && elapsed < 21) {
    phase = "SHAKING";
    timeLeft = 21 - elapsed;
  } else if (elapsed >= 21 && elapsed < 26) {
    phase = "REVEAL";
    timeLeft = 26 - elapsed;
  } else if (elapsed >= 26) {
    phase = "RESULT";
    timeLeft = 28 - elapsed;
  }

  if (!ROUND_CACHE.has(roundId)) {
    const dice = deterministicDiceForRound(roundId);
    const sum = dice[0] + dice[1] + dice[2];
    const isTriple = dice[0] === dice[1] && dice[1] === dice[2];
    const outcome = isTriple ? "BAO" : sum >= 11 ? "TAI" : "XIU";
    const fakeTaiPool = ((roundId * 37) % 45 + 12) * 100000;
    const fakeXiuPool = ((roundId * 53) % 45 + 12) * 100000;
    ROUND_CACHE.set(roundId, {
      roundId,
      dice,
      sum,
      isTriple,
      outcome,
      pools: { TAI: fakeTaiPool, XIU: fakeXiuPool },
    });
    if (ROUND_CACHE.size > 40) {
      const oldestKey = ROUND_CACHE.keys().next().value;
      ROUND_CACHE.delete(oldestKey);
    }
  }

  const currentRound = ROUND_CACHE.get(roundId);
  const history = [];
  for (let r = roundId - 12; r < roundId; r++) {
    const d = deterministicDiceForRound(r);
    const s = d[0] + d[1] + d[2];
    const tr = d[0] === d[1] && d[1] === d[2];
    history.push(tr ? "BAO" : s >= 11 ? "TAI" : "XIU");
  }

  return {
    roundId,
    phase,
    timeLeft: Math.max(1, timeLeft),
    dice: phase === "BETTING" || phase === "SHAKING" ? null : currentRound.dice,
    outcome: phase === "BETTING" || phase === "SHAKING" ? null : currentRound.outcome,
    pools: currentRound.pools,
    history,
    rawRound: currentRound,
  };
}

export async function handleMiniAppBalance(request, env, deps) {
  const body = await request.json().catch(() => ({}));
  const userId = deps.extractVerifiedTelegramUserId(request, body);
  const config = await deps.loadBotConfig(env);
  const balance = await deps.getUserBalance(userId, config, env);
  return new Response(JSON.stringify({ ok: true, userId, balance }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleSharedTaiXiuState(request, env, deps) {
  const body = await request.json().catch(() => ({}));
  const userId = deps.extractVerifiedTelegramUserId(request, body);
  const config = await deps.loadBotConfig(env);
  let balance = await deps.getUserBalance(userId, config, env);

  const snap = getRoundSnapshot();
  const betKey = `${userId}_${snap.roundId}`;
  const committedBets = USER_ROUND_BETS.get(betKey) || { TAI: 0, XIU: 0 };

  let settlement = null;
  if ((snap.phase === "REVEAL" || snap.phase === "RESULT") && (committedBets.TAI > 0 || committedBets.XIU > 0)) {
    if (!USER_SETTLED_CACHE.has(betKey)) {
      const rate = config.taixiu_payout_rate || 1.95;
      const { sum, isTriple } = snap.rawRound;
      let winAmount = 0;

      if (!isTriple && sum >= 11 && committedBets.TAI > 0) {
        winAmount = Math.floor(committedBets.TAI * rate);
      } else if (!isTriple && sum <= 10 && committedBets.XIU > 0) {
        winAmount = Math.floor(committedBets.XIU * rate);
      }

      const totalStaked = committedBets.TAI + committedBets.XIU;
      const isWin = winAmount > 0;
      let comboMult = 1.0;
      if (deps.recordGameOutcome) {
        const engRes = await deps.recordGameOutcome(userId, isWin, env);
        comboMult = engRes.comboMult || 1.0;
        if (isWin && comboMult > 1) {
          winAmount = Math.floor(winAmount * comboMult);
        }
      }

      if (winAmount > 0) {
        balance += winAmount;
        await deps.setUserBalance(userId, balance, env);
      }

      const netProfit = winAmount - totalStaked;
      settlement = {
        roundId: snap.roundId,
        winAmount,
        netProfit,
        comboMult,
      };
      USER_SETTLED_CACHE.set(betKey, settlement);
    } else {
      settlement = USER_SETTLED_CACHE.get(betKey);
    }
  }

  let comboMult = 1.0;
  if (deps.getUserEngagementProfile && deps.getComboMultiplier) {
    const prof = await deps.getUserEngagementProfile(userId, env);
    comboMult = deps.getComboMultiplier(prof.winStreak, prof.lastPlayAt);
  }

  return new Response(
    JSON.stringify({
      ok: true,
      userId,
      balance,
      roundId: snap.roundId,
      phase: snap.phase,
      timeLeft: snap.timeLeft,
      dice: snap.dice,
      outcome: snap.outcome,
      pools: snap.pools,
      history: snap.history,
      committedBets,
      settlement,
      comboMult,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

export async function handleSharedTaiXiuBet(request, env, deps) {
  const body = await request.json().catch(() => ({}));
  const userId = deps.extractVerifiedTelegramUserId(request, body);
  const config = await deps.loadBotConfig(env);
  const snap = getRoundSnapshot();

  if (snap.phase !== "BETTING") {
    return new Response(
      JSON.stringify({ ok: false, error: "Đã hết thời gian đặt cược phiên này!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const bets = body.bets || {};
  const addTai = Math.max(0, Math.floor(Number(bets.TAI) || 0));
  const addXiu = Math.max(0, Math.floor(Number(bets.XIU) || 0));
  const totalAdd = addTai + addXiu;

  if (totalAdd <= 0) {
    return new Response(
      JSON.stringify({ ok: false, error: "Số tiền cược không hợp lệ!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const curBal = await deps.getUserBalance(userId, config, env);
  if (curBal < totalAdd) {
    return new Response(
      JSON.stringify({ ok: false, error: "Số dư không đủ để đặt cược!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const newBal = curBal - totalAdd;
  await deps.setUserBalance(userId, newBal, env);

  const betKey = `${userId}_${snap.roundId}`;
  const prev = USER_ROUND_BETS.get(betKey) || { TAI: 0, XIU: 0 };
  const updatedBets = {
    TAI: prev.TAI + addTai,
    XIU: prev.XIU + addXiu,
  };
  USER_ROUND_BETS.set(betKey, updatedBets);

  snap.rawRound.pools.TAI += addTai;
  snap.rawRound.pools.XIU += addXiu;

  return new Response(
    JSON.stringify({
      ok: true,
      balance: newBal,
      committedBets: updatedBets,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export async function handleMiniAppTaiXiu(request, env, deps) {
  return handleSharedTaiXiuBet(request, env, deps);
}

// =========================================================================
// XỬ LÝ INLINE CALLBACK TÀI XỈU TRỰC TIẾP TRONG CHAT TELEGRAM
// =========================================================================
export async function handleTaiXiuCallback(data, chatId, messageId, userId, config, env, botToken, helpers) {
  const {
    getUserBalance,
    setUserBalance,
    resolveBetAmount,
    buildBetAmountKeyboard,
    callTelegram,
    sleep,
  } = helpers;

  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;

  if (data === "game_taixiu") {
    const balance = await getUserBalance(userId, config, env);
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: [
          "🎲 <b>GAME TÀI XỈU - LẮC 3 XÚC XẮC</b> 🎲",
          "",
          "📖 <b>Luật chơi:</b>",
          "• <b>TÀI (11 – 17 điểm):</b> Thắng <b>x" + rate + "</b>",
          "• <b>XỈU (4 – 10 điểm):</b> Thắng <b>x" + rate + "</b>",
          "• <b>NỔ BÃO (3 viên giống nhau):</b> Thưởng <b>x" + baoRate + "</b>",
          "",
          `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
          "👇 <b>Mời bạn chọn cửa đặt cược:</b>",
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              { text: "🔴 Cửa TÀI (11-17)", callback_data: "tx_side_TAI" },
              { text: "🔵 Cửa XỈU (4-10)", callback_data: "tx_side_XIU" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data === "tx_side_TAI" || data === "tx_side_XIU") {
    const side = data.replace("tx_side_", "");
    const sideLabel = side === "TAI" ? "🔴 TÀI (11 - 17 điểm)" : "🔵 XỈU (4 - 10 điểm)";
    const balance = await getUserBalance(userId, config, env);
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: [
          "🎲 <b>TÀI XỈU - CHỌN MỨC CƯỢC</b> 🎲",
          "",
          `🎯 Cửa chọn: <b>${sideLabel}</b>`,
          `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
          "👇 Chọn mức tiền cược bên dưới:",
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildBetAmountKeyboard("tx_bet", side, "game_taixiu"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("tx_bet_")) {
    const parts = data.split("_");
    const side = parts[2];
    const rawAmount = parts[3];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;

    const currentBalance = await getUserBalance(userId, config, env);
    const betTag = rawAmount === "ALL" ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: `🎲 <b>ĐANG LẮC 3 XÚC XẮC...</b>\n• Cửa chọn: <b>${side === "TAI" ? "🔴 TÀI" : "🔵 XỈU"}</b>\n• Tiền cược: <b>${betTag}</b>`,
        parse_mode: "HTML",
      },
      botToken
    );

    const d1Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
    const d2Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
    const d3Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);

    const d1 = d1Res?.result?.dice?.value || (Math.floor(Math.random() * 6) + 1);
    const d2 = d2Res?.result?.dice?.value || (Math.floor(Math.random() * 6) + 1);
    const d3 = d3Res?.result?.dice?.value || (Math.floor(Math.random() * 6) + 1);

    await sleep(3200);

    const sum = d1 + d2 + d3;
    const isTriple = d1 === d2 && d2 === d3;
    const resultSide = isTriple ? "BAO" : sum >= 11 ? "TAI" : "XIU";
    const isWin = !isTriple && resultSide === side;
    const winAmount = isWin ? Math.floor(amount * rate) : 0;
    const newBalance = Math.max(0, currentBalance + (isWin ? winAmount - amount : -amount));
    await setUserBalance(userId, newBalance, env);

    const outcomeText = isTriple
      ? `💥 NỔ BÃO ${d1}-${d2}-${d3} (${sum} điểm)`
      : resultSide === "TAI"
      ? `🔴 TÀI - ${sum} điểm (${d1}-${d2}-${d3})`
      : `🔵 XỈU - ${sum} điểm (${d1}-${d2}-${d3})`;

    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "🎲 <b>KẾT QUẢ PHIÊN TÀI XỈU</b> 🎲",
          "━━━━━━━━━━━━━━━━━━",
          `🎲 Xúc xắc: <b>${outcomeText}</b>`,
          `🎯 Bạn đặt: <b>${side === "TAI" ? "🔴 TÀI" : "🔵 XỈU"}</b> (${betTag})`,
          "━━━━━━━━━━━━━━━━━━",
          isWin
            ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
            : `😢 <b>CHƯA MAY MẮN RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
          `💰 Số dư mới: <b>${newBalance.toLocaleString("vi-VN")}đ</b>`,
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              { text: "🔴 Cửa TÀI", callback_data: "tx_side_TAI" },
              { text: "🔵 Cửa XỈU", callback_data: "tx_side_XIU" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
  }
}
