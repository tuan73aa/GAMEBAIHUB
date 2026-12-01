// =========================================================================
// CẤU HÌNH MẶC ĐỊNH (Dùng làm dự phòng khi chưa thiết lập qua Bot Admin / KV)
// =========================================================================
const DEFAULT_CONFIG = {
  banner_url: "https://cdn.upanhlaylink.com/i/RyqRBuwO.jpeg",
  welcome_caption: [
    "♠️ <b>CHÀO MỪNG BẠN ĐẾN VỚI GAME BÀI HUB!</b> ♠️",
    "",
    "✨ Trải nghiệm phong cách chơi mới tại Game Bài Hub ✨",
    "",
    "🎮 Chơi trực tiếp trên Mini App mượt mà 3D",
    "⚡ Không cần tải app – Nhanh, tiện, cực dễ chơi!",
  ].join("\n"),
  menu_prompt: "⚡ Chọn trò chơi bên dưới hoặc bấm <b>🎮 MỞ SẢNH MINI APP</b> để chơi trực tiếp:",

  // Bàn phím chức năng dưới khung nhập chat (Reply Keyboard - 6 nút)
  reply_keyboard: [
    [{ text: "💳 Nạp Tiền" }, { text: "💸 Rút Tiền" }],
    [{ text: "👤 Tài Khoản" }, { text: "🏦 Ngân Hàng" }],
    [{ text: "📜 Lịch Sử" }, { text: "🎧 Hỗ Trợ" }],
  ],

  // Số dư mặc định cho người chơi mới (lưu thực tế trên Cloudflare KV)
  default_balance: 1000000,

  // =========================================================================
  // CẤU HÌNH TỶ LỆ THẮNG CỦA NGƯỜI CHƠI (0.0 -> 1.0)
  // Chạy ngầm 100% trong Cloudflare Worker qua Mini App (không qua nhóm/kênh)
  // =========================================================================
  taixiu_win_chance: 0.35,        // Tỷ lệ người chơi thắng Tài Xỉu (35%)
  taixiu_bao_chance: 0.03,        // Tỷ lệ nổ Bão x3 (3%)
  xocdia_win_chance: 0.35,        // Tỷ lệ người chơi thắng Xóc Đĩa (35%)
  xocdia_tu_chance: 0.04,         // Tỷ lệ nổ Tứ Tử x3 (4%)
  dabong_win_chance: 0.40,        // Tỷ lệ sút vào lưới Đá Bóng (40%)
  banbia_win_chance: 0.35,        // Tỷ lệ trúng vòng trong Bắn Bia (35%)
  banbia_bullseye_chance: 0.08,   // Tỷ lệ trúng Hồng Tâm (8%)
  bongro_win_chance: 0.32,        // Tỷ lệ ném vào rổ Bóng Rổ (32%)
  sicbo1_win_chance: 0.15,        // Tỷ lệ đoán trúng Sicbo 1 viên (15%)
  lactienty_jackpot_chance: 0.12, // Tỷ lệ nổ Hũ Tiền Tỷ x5 (12%)
  lactienty_small_chance: 0.33,   // Tỷ lệ trúng Lộc Nhỏ x1.2 (33%), còn lại 55% Bom Xịt
  bowling_win_chance: 0.25,       // Tỷ lệ Spare 5 pin Bowling (25%)
  bowling_strike_chance: 0.08,    // Tỷ lệ Strike 6 pin Bowling (8%)
  slot777_pair_chance: 0.25,      // Tỷ lệ trùng 2 biểu tượng Slot (25%)
  slot777_triple_chance: 0.05,    // Tỷ lệ trùng 3 biểu tượng Slot (5%)
  slot777_jackpot_chance: 0.01,   // Tỷ lệ nổ Jackpot 7-7-7 (1%)

  // Cấu hình tỷ lệ trả thưởng toàn bộ 9 game (Bot Admin có thể chỉnh qua /admin/api)
  taixiu_payout_rate: 1.95,
  taixiu_bao_rate: 3.0,
  xocdia_payout_rate: 1.95,
  xocdia_tu_rate: 3.0,
  dabong_payout_rate: 1.6,
  banbia_payout_rate: 1.9,
  banbia_bullseye_rate: 3.5,
  bongro_payout_rate: 2.3,
  sicbo1_payout_rate: 5.5,
  lactienty_jackpot_rate: 5.0,
  bowling_payout_rate: 2.8,
  bowling_strike_rate: 4.5,
  slot777_pair_rate: 2.0,
  slot777_triple_rate: 5.0,
  slot777_jackpot_rate: 15.0,

  maintenance_mode: false,
  maintenance_msg: "🛠️ Hệ thống đang bảo trì nâng cấp. Vui lòng quay lại sau!",
};

const FALLBACK_BOT_TOKEN = "8312820146:AAGDV1JYVu9lqPJ8JqE_OCIk0QHUCgKcKA8";

const WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Game Bài Hub - Mini App</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #0b0f19;
      --card: #131a2b;
      --card-2: #1a233a;
      --border: rgba(255, 255, 255, 0.08);
      --gold: #f5b942;
      --gold-2: #ffdf7e;
      --green: #10b981;
      --red: #ef4444;
      --blue: #3b82f6;
      --text: #f3f4f6;
      --muted: #9ca3af;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at top, #18223d 0%, var(--bg) 65%);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 24px;
    }
    .header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(11, 15, 25, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 15px;
      letter-spacing: 0.3px;
      color: var(--gold-2);
    }
    .brand-badge {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #111;
      font-size: 11px;
      font-weight: 900;
      padding: 2px 6px;
      border-radius: 6px;
    }
    .balance-pill {
      background: linear-gradient(135deg, rgba(245, 185, 66, 0.18), rgba(217, 119, 6, 0.1));
      border: 1px solid rgba(245, 185, 66, 0.4);
      padding: 6px 12px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 700;
      font-size: 14px;
      color: var(--gold-2);
    }
    .container {
      max-width: 480px;
      margin: 0 auto;
      padding: 14px;
    }
    .lobby-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .game-card {
      background: linear-gradient(160deg, var(--card-2), var(--card));
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease;
      position: relative;
      overflow: hidden;
    }
    .game-card:active { transform: scale(0.96); border-color: var(--gold); }
    .game-icon { font-size: 34px; margin-bottom: 6px; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.4)); }
    .game-title { font-weight: 700; font-size: 14px; color: #fff; }
    .game-rate {
      margin-top: 4px;
      font-size: 11px;
      font-weight: 600;
      color: var(--gold);
      background: rgba(245, 185, 66, 0.12);
      padding: 2px 8px;
      border-radius: 99px;
    }
    .game-card.wide { grid-column: span 2; flex-direction: row; justify-content: space-between; padding: 14px 18px; text-align: left; }
    .game-card.wide .game-icon { margin-bottom: 0; font-size: 36px; }

    /* Game View */
    .hidden { display: none !important; }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .back-btn {
      background: var(--card-2);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .stage-box {
      background: radial-gradient(circle at center, #1e2946 0%, #101625 100%);
      border: 1px solid rgba(245, 185, 66, 0.25);
      border-radius: 20px;
      padding: 20px 16px;
      text-align: center;
      min-height: 210px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      box-shadow: inset 0 0 30px rgba(0,0,0,0.45);
      margin-bottom: 14px;
    }
    .stage-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--gold);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      margin-bottom: 12px;
    }
    .dice-row {
      display: flex;
      gap: 14px;
      justify-content: center;
      align-items: center;
      margin: 8px 0;
    }
    .die-box {
      width: 64px;
      height: 64px;
      background: linear-gradient(145deg, #ffffff, #e5e7eb);
      color: #111827;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 30px;
      font-weight: 900;
      box-shadow: 0 8px 18px rgba(0,0,0,0.45), inset 0 -3px 0 #cbd5e1;
      transition: transform 0.2s ease;
    }
    .die-box.red-dot { color: #dc2626; }
    .shaking { animation: shake 0.14s infinite alternate; }
    @keyframes shake {
      0% { transform: translate(-3px, -2px) rotate(-6deg) scale(1.04); }
      100% { transform: translate(3px, 2px) rotate(6deg) scale(1.04); }
    }
    .coin-row { display: flex; gap: 12px; justify-content: center; margin: 10px 0; }
    .coin {
      width: 54px; height: 54px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 26px; font-weight: 900;
      box-shadow: 0 6px 14px rgba(0,0,0,0.45);
      border: 3px solid rgba(255,255,255,0.25);
    }
    .coin.red { background: radial-gradient(circle at 30% 30%, #f87171, #b91c1c); }
    .coin.white { background: radial-gradient(circle at 30% 30%, #ffffff, #cbd5e1); }

    .hero-emoji {
      font-size: 64px;
      line-height: 1.1;
      margin: 6px 0;
      filter: drop-shadow(0 8px 18px rgba(0,0,0,0.5));
    }
    .slot-machine {
      display: flex;
      gap: 10px;
      background: #090d16;
      padding: 12px 16px;
      border-radius: 16px;
      border: 2px solid var(--gold);
    }
    .slot-reel {
      width: 66px;
      height: 74px;
      background: linear-gradient(180deg, #e5e7eb, #ffffff, #d1d5db);
      color: #111;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      font-weight: 900;
    }
    .result-banner {
      margin-top: 12px;
      padding: 8px 14px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 700;
      background: rgba(255,255,255,0.06);
      color: var(--text);
      max-width: 100%;
    }
    .result-banner.win {
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid rgba(16, 185, 129, 0.5);
      color: #6ee7b7;
    }
    .result-banner.lose {
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #fca5a5;
    }

    /* Choice buttons */
    .section-label {
      font-size: 12px;
      color: var(--muted);
      font-weight: 600;
      margin: 10px 0 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .choice-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-bottom: 10px;
    }
    .choice-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
    .choice-btn {
      background: var(--card-2);
      border: 1.5px solid var(--border);
      color: var(--text);
      padding: 12px 8px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .choice-btn.active {
      background: rgba(245, 185, 66, 0.18);
      border-color: var(--gold);
      color: var(--gold-2);
      box-shadow: 0 0 14px rgba(245, 185, 66, 0.25);
    }

    /* Bet chips */
    .chip-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 7px;
      margin-bottom: 14px;
    }
    .chip-btn {
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 10px 4px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .chip-btn.active {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: #111;
      border-color: #fbbf24;
    }
    .chip-btn.allin {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.4);
    }
    .chip-btn.allin.active {
      background: linear-gradient(135deg, #ef4444, #b91c1c);
      color: #fff;
      border-color: #f87171;
    }

    .play-btn {
      width: 100%;
      padding: 15px;
      border: none;
      border-radius: 14px;
      background: linear-gradient(135deg, #f5b942, #d97706);
      color: #111827;
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.5px;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(217, 119, 6, 0.35);
      transition: transform 0.12s ease, opacity 0.15s ease;
    }
    .play-btn:active { transform: scale(0.98); }
    .play-btn:disabled { opacity: 0.55; cursor: not-allowed; }

    .history-box {
      margin-top: 16px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 12px;
    }
    .history-title {
      font-size: 12px;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 8px;
    }
    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      padding: 6px 0;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .history-item:last-child { border-bottom: none; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">
      <span>♠️ GAME BÀI HUB</span>
      <span class="brand-badge">LIVE</span>
    </div>
    <div class="balance-pill">
      <span>💰</span>
      <span id="balanceDisplay">...</span>
    </div>
  </div>

  <div class="container">
    <!-- LOBBY -->
    <div id="lobbyView">
      <div class="lobby-grid" id="gameGrid"></div>
    </div>

    <!-- ACTIVE GAME -->
    <div id="gameView" class="hidden">
      <div class="topbar">
        <button class="back-btn" onclick="showLobby()">⬅️ Sảnh Game</button>
        <span id="gameRuleTag" style="font-size:12px;color:var(--gold);font-weight:700;"></span>
      </div>

      <div class="stage-box">
        <div class="stage-title" id="stageTitle">TÀI XỈU</div>
        <div id="stageVisual"></div>
        <div class="result-banner" id="resultBanner">Chọn cửa & mức cược bên dưới để bắt đầu</div>
      </div>

      <div id="choiceSection">
        <div class="section-label">1. Chọn cửa đặt cược</div>
        <div class="choice-grid" id="choiceGrid"></div>
      </div>

      <div class="section-label">2. Chọn mức tiền cược</div>
      <div class="chip-grid" id="chipGrid"></div>

      <button class="play-btn" id="playBtn" onclick="startRound()">🎲 QUAY NGAY</button>

      <div class="history-box">
        <div class="history-title">📜 LỊCH SỬ PHIÊN GẦN NHẤT</div>
        <div id="historyList"><div style="font-size:12px;color:var(--muted);">Chưa có lượt chơi nào trong phiên này.</div></div>
      </div>
    </div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) {
      tg.ready();
      tg.expand();
    }

    const urlParams = new URLSearchParams(window.location.search);
    const userId = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id)
      ? String(tg.initDataUnsafe.user.id)
      : (urlParams.get("uid") || "guest_demo");

    let currentBalance = 0;
    let rates = {};
    let activeGame = null;
    let selectedSide = null;
    let selectedBet = 10000;
    let isRolling = false;
    const recentHistory = [];

    const GAMES = [
      {
        id: "taixiu",
        name: "Tài Xỉu",
        icon: "🎲",
        rateText: () => \`Thắng x\${rates.taixiu_payout_rate || 1.95} • Bão x\${rates.taixiu_bao_rate || 3}\`,
        actionText: "🎲 LẮC XÚC XẮC",
        choices: [
          { id: "TAI", label: "⚫ TÀI (11–17)" },
          { id: "XIU", label: "⚪ XỈU (4–10)" }
        ]
      },
      {
        id: "xocdia",
        name: "Xóc Đĩa",
        icon: "⚪",
        rateText: () => \`Thắng x\${rates.xocdia_payout_rate || 1.95} • Tứ Tử x\${rates.xocdia_tu_rate || 3}\`,
        actionText: "🥣 XÓC ĐĨA NGAY",
        choices: [
          { id: "CHAN", label: "🔴 CHẴN" },
          { id: "LE", label: "⚪️ LẺ" }
        ]
      },
      {
        id: "dabong",
        name: "Đá Bóng",
        icon: "⚽",
        rateText: () => \`Vào lưới x\${rates.dabong_payout_rate || 1.6}\`,
        actionText: "⚽ SÚT PENALTY",
        choices: []
      },
      {
        id: "banbia",
        name: "Bắn Bia",
        icon: "🎯",
        rateText: () => \`Trúng x\${rates.banbia_payout_rate || 1.9} • Tâm x\${rates.banbia_bullseye_rate || 3.5}\`,
        actionText: "🎯 PHI TIÊU",
        choices: []
      },
      {
        id: "bongro",
        name: "Bóng Rổ",
        icon: "🏀",
        rateText: () => \`Vào rổ x\${rates.bongro_payout_rate || 2.3}\`,
        actionText: "🏀 NÉM BÓNG",
        choices: []
      },
      {
        id: "sicbo1",
        name: "Sicbo 1 Viên",
        icon: "🎲",
        rateText: () => \`Đoán đúng x\${rates.sicbo1_payout_rate || 5.5}\`,
        actionText: "🎲 TUNG 1 VIÊN",
        cols: 3,
        choices: [
          { id: "1", label: "1️⃣ Mặt 1" },
          { id: "2", label: "2️⃣ Mặt 2" },
          { id: "3", label: "3️⃣ Mặt 3" },
          { id: "4", label: "4️⃣ Mặt 4" },
          { id: "5", label: "5️⃣ Mặt 5" },
          { id: "6", label: "6️⃣ Mặt 6" }
        ]
      },
      {
        id: "lactienty",
        name: "Lắc Tiền Tỷ",
        icon: "💰",
        rateText: () => \`Lộc x1.2 • Nổ Hũ x\${rates.lactienty_jackpot_rate || 5}\`,
        actionText: "🏺 KHUI HŨ VÀNG",
        cols: 3,
        choices: [
          { id: "1", label: "🏺 Hũ 1" },
          { id: "2", label: "🏺 Hũ 2" },
          { id: "3", label: "🏺 Hũ 3" }
        ]
      },
      {
        id: "bowling",
        name: "Bowling",
        icon: "🎳",
        rateText: () => \`Spare x\${rates.bowling_payout_rate || 2.8} • Strike x\${rates.bowling_strike_rate || 4.5}\`,
        actionText: "🎳 NÉM BOWLING",
        choices: []
      },
      {
        id: "slot777",
        name: "777 Slot Machine",
        icon: "🎰",
        wide: true,
        rateText: () => \`2 Giống x\${rates.slot777_pair_rate || 2} • 3 Giống x\${rates.slot777_triple_rate || 5} • 777 x\${rates.slot777_jackpot_rate || 15}\`,
        actionText: "🎰 QUAY HŨ 777",
        choices: []
      }
    ];

    const CHIPS = [
      { value: 10000, label: "10K" },
      { value: 20000, label: "20K" },
      { value: 50000, label: "50K" },
      { value: 100000, label: "100K" },
      { value: 200000, label: "200K" },
      { value: 500000, label: "500K" },
      { value: 1000000, label: "1M" },
      { value: "ALL", label: "🔥 ALL IN", allin: true }
    ];

    function fmtMoney(n) {
      return Number(n || 0).toLocaleString("vi-VN") + "đ";
    }

    function updateBalanceUI(bal) {
      currentBalance = bal;
      document.getElementById("balanceDisplay").textContent = fmtMoney(bal);
    }

    async function initApp() {
      try {
        const res = await fetch("/api/balance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId })
        });
        const data = await res.json();
        if (data.ok) {
          rates = data.rates || {};
          updateBalanceUI(data.balance);
        }
      } catch (e) {
        updateBalanceUI(1000000);
      }
      renderLobby();
      renderChips();
    }

    function renderLobby() {
      const grid = document.getElementById("gameGrid");
      grid.innerHTML = GAMES.map(g => {
        if (g.wide) {
          return \`
            <div class="game-card wide" onclick="openGame('\${g.id}')">
              <div>
                <div class="game-title" style="font-size:16px;">\${g.name}</div>
                <div class="game-rate">\${g.rateText()}</div>
              </div>
              <div class="game-icon">\${g.icon}</div>
            </div>
          \`;
        }
        return \`
          <div class="game-card" onclick="openGame('\${g.id}')">
            <div class="game-icon">\${g.icon}</div>
            <div class="game-title">\${g.name}</div>
            <div class="game-rate">\${g.rateText()}</div>
          </div>
        \`;
      }).join("");
    }

    function renderChips() {
      const grid = document.getElementById("chipGrid");
      grid.innerHTML = CHIPS.map(c => \`
        <button class="chip-btn \${c.allin ? "allin" : ""} \${selectedBet === c.value ? "active" : ""}"
          onclick="selectChip(\${typeof c.value === 'string' ? \`'\${c.value}'\` : c.value})">
          \${c.label}
        </button>
      \`).join("");
    }

    function selectChip(val) {
      if (isRolling) return;
      selectedBet = val;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    function showLobby() {
      if (isRolling) return;
      document.getElementById("gameView").classList.add("hidden");
      document.getElementById("lobbyView").classList.remove("hidden");
    }

    function openGame(gameId) {
      activeGame = GAMES.find(g => g.id === gameId);
      if (!activeGame) return;

      document.getElementById("lobbyView").classList.add("hidden");
      document.getElementById("gameView").classList.remove("hidden");
      document.getElementById("stageTitle").textContent = \`\${activeGame.icon} \${activeGame.name}\`;
      document.getElementById("gameRuleTag").textContent = activeGame.rateText();
      document.getElementById("playBtn").textContent = activeGame.actionText;

      const banner = document.getElementById("resultBanner");
      banner.className = "result-banner";
      banner.textContent = "Chọn mức cược và bấm nút bên dưới để bắt đầu!";

      const choiceSection = document.getElementById("choiceSection");
      const choiceGrid = document.getElementById("choiceGrid");

      if (activeGame.choices && activeGame.choices.length > 0) {
        choiceSection.classList.remove("hidden");
        choiceGrid.className = \`choice-grid \${activeGame.cols === 3 ? "cols-3" : ""}\`;
        selectedSide = activeGame.choices[0].id;
        renderChoices();
      } else {
        choiceSection.classList.add("hidden");
        selectedSide = null;
      }

      renderIdleStage(activeGame.id);
    }

    function renderChoices() {
      const choiceGrid = document.getElementById("choiceGrid");
      choiceGrid.innerHTML = activeGame.choices.map(ch => \`
        <button class="choice-btn \${selectedSide === ch.id ? "active" : ""}" onclick="selectChoice('\${ch.id}')">
          \${ch.label}
        </button>
      \`).join("");
    }

    function selectChoice(id) {
      if (isRolling) return;
      selectedSide = id;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChoices();
    }

    function renderIdleStage(gameId) {
      const stage = document.getElementById("stageVisual");
      if (gameId === "taixiu") {
        stage.innerHTML = \`
          <div class="dice-row">
            <div class="die-box red-dot">?</div>
            <div class="die-box">?</div>
            <div class="die-box">?</div>
          </div>\`;
      } else if (gameId === "xocdia") {
        stage.innerHTML = \`
          <div class="coin-row">
            <div class="coin red">🔴</div>
            <div class="coin white">⚪️</div>
            <div class="coin red">🔴</div>
            <div class="coin white">⚪️</div>
          </div>\`;
      } else if (gameId === "sicbo1") {
        stage.innerHTML = \`<div class="dice-row"><div class="die-box red-dot">🎲</div></div>\`;
      } else if (gameId === "lactienty") {
        stage.innerHTML = \`
          <div class="dice-row">
            <div class="die-box" style="background:#1f2937;color:#fbbf24;border:1px solid #f59e0b;">🏺1</div>
            <div class="die-box" style="background:#1f2937;color:#fbbf24;border:1px solid #f59e0b;">🏺2</div>
            <div class="die-box" style="background:#1f2937;color:#fbbf24;border:1px solid #f59e0b;">🏺3</div>
          </div>\`;
      } else if (gameId === "slot777") {
        stage.innerHTML = \`
          <div class="slot-machine">
            <div class="slot-reel">7️⃣</div>
            <div class="slot-reel">7️⃣</div>
            <div class="slot-reel">7️⃣</div>
          </div>\`;
      } else {
        stage.innerHTML = \`<div class="hero-emoji">\${activeGame.icon}</div>\`;
      }
    }

    function startRollingVisual(gameId) {
      const stage = document.getElementById("stageVisual");
      if (gameId === "taixiu") {
        stage.innerHTML = \`
          <div class="dice-row">
            <div class="die-box shaking">🎲</div>
            <div class="die-box shaking">🎲</div>
            <div class="die-box shaking">🎲</div>
          </div>\`;
      } else if (gameId === "xocdia") {
        stage.innerHTML = \`
          <div class="coin-row">
            <div class="coin red shaking">🥣</div>
            <div class="coin white shaking">🥣</div>
            <div class="coin red shaking">🥣</div>
            <div class="coin white shaking">🥣</div>
          </div>\`;
      } else if (gameId === "sicbo1") {
        stage.innerHTML = \`<div class="dice-row"><div class="die-box shaking">🎲</div></div>\`;
      } else if (gameId === "lactienty") {
        stage.innerHTML = \`
          <div class="dice-row">
            <div class="die-box shaking" style="background:#1f2937;color:#fbbf24;">🏺</div>
            <div class="die-box shaking" style="background:#1f2937;color:#fbbf24;">🏺</div>
            <div class="die-box shaking" style="background:#1f2937;color:#fbbf24;">🏺</div>
          </div>\`;
      } else if (gameId === "slot777") {
        stage.innerHTML = \`
          <div class="slot-machine">
            <div class="slot-reel shaking">🎰</div>
            <div class="slot-reel shaking">🎰</div>
            <div class="slot-reel shaking">🎰</div>
          </div>\`;
      } else {
        stage.innerHTML = \`<div class="hero-emoji shaking">\${activeGame.icon}</div>\`;
      }
    }

    function renderFinalVisual(gameId, payload) {
      const stage = document.getElementById("stageVisual");
      if (gameId === "taixiu") {
        const [a, b, c] = payload.dice;
        stage.innerHTML = \`
          <div class="dice-row">
            <div class="die-box \${a === 1 || a === 4 ? "red-dot" : ""}">\${a}</div>
            <div class="die-box \${b === 1 || b === 4 ? "red-dot" : ""}">\${b}</div>
            <div class="die-box \${c === 1 || c === 4 ? "red-dot" : ""}">\${c}</div>
          </div>\`;
      } else if (gameId === "xocdia") {
        stage.innerHTML = \`
          <div class="coin-row">
            \${payload.coins.map(c => \`<div class="coin \${c === 1 ? "red" : "white"}">\${c === 1 ? "🔴" : "⚪️"}</div>\`).join("")}
          </div>\`;
      } else if (gameId === "sicbo1") {
        const v = payload.face;
        stage.innerHTML = \`<div class="dice-row"><div class="die-box \${v === 1 || v === 4 ? "red-dot" : ""}">\${v}</div></div>\`;
      } else if (gameId === "lactienty") {
        stage.innerHTML = \`
          <div class="dice-row">
            \${payload.jars.map((icon, idx) => \`
              <div class="die-box" style="background:\${idx + 1 === payload.chosenJar ? "#78350f" : "#1f2937"};color:#fff;border:\${idx + 1 === payload.chosenJar ? "2px solid #fbbf24" : "1px solid #374151"};">
                \${icon}
              </div>\`).join("")}
          </div>\`;
      } else if (gameId === "slot777") {
        stage.innerHTML = \`
          <div class="slot-machine">
            \${payload.reels.map(sym => \`<div class="slot-reel">\${sym}</div>\`).join("")}
          </div>\`;
      } else {
        stage.innerHTML = \`<div class="hero-emoji">\${payload.heroIcon || activeGame.icon}</div>\`;
      }
    }

    async function startRound() {
      if (isRolling || !activeGame) return;
      isRolling = true;
      const playBtn = document.getElementById("playBtn");
      const banner = document.getElementById("resultBanner");
      playBtn.disabled = true;
      banner.className = "result-banner";
      banner.textContent = "Đang xử lý phiên cược...";
      startRollingVisual(activeGame.id);

      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("medium");

      try {
        const [res] = await Promise.all([
          fetch("/api/play", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId,
              game: activeGame.id,
              side: selectedSide,
              bet: selectedBet
            })
          }).then(r => r.json()),
          new Promise(r => setTimeout(r, 950))
        ]);

        if (!res.ok) {
          banner.className = "result-banner lose";
          banner.textContent = res.error || "Có lỗi xảy ra!";
          renderIdleStage(activeGame.id);
        } else {
          renderFinalVisual(activeGame.id, res.visual || {});
          updateBalanceUI(res.newBalance);

          if (res.isWin) {
            banner.className = "result-banner win";
            banner.textContent = \`\${res.headline} (+\${fmtMoney(res.winAmount)})\`;
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
          } else {
            banner.className = "result-banner lose";
            banner.textContent = \`\${res.headline} (-\${fmtMoney(res.betAmount)})\`;
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("error");
          }

          recentHistory.unshift({
            game: activeGame.name,
            detail: res.headline,
            delta: res.isWin ? \`+\${fmtMoney(res.winAmount)}\` : \`-\${fmtMoney(res.betAmount)}\`,
            win: res.isWin
          });
          if (recentHistory.length > 8) recentHistory.pop();
          renderHistory();
        }
      } catch (err) {
        banner.className = "result-banner lose";
        banner.textContent = "Lỗi kết nối máy chủ, vui lòng thử lại!";
        renderIdleStage(activeGame.id);
      } finally {
        isRolling = false;
        playBtn.disabled = false;
      }
    }

    function renderHistory() {
      const list = document.getElementById("historyList");
      list.innerHTML = recentHistory.map(item => \`
        <div class="history-item">
          <span><b>\${item.game}</b> • \${item.detail}</span>
          <span style="font-weight:800;color:\${item.win ? "#34d399" : "#f87171"};">\${item.delta}</span>
        </div>
      \`).join("");
    }

    initApp();
  </script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const botToken = env.BOT_TOKEN || FALLBACK_BOT_TOKEN;

    // 1. Giao diện Telegram Mini App (Mở trực tiếp bên trong Telegram, không qua nhóm/kênh)
    if (url.pathname === "/webapp" && request.method === "GET") {
      return new Response(WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    // 2. API lấy số dư & tỷ lệ thưởng cho Mini App
    if (url.pathname === "/api/balance" && request.method === "POST") {
      return handleMiniAppBalance(request, env);
    }

    // 3. API xử lý cược & chạy ngầm kết quả theo tỷ lệ cài đặt cho Mini App
    if (url.pathname === "/api/play" && request.method === "POST") {
      return handleMiniAppPlay(request, env);
    }

    // 4. API nội bộ cho Bot Admin cập nhật tỷ lệ thắng/trả thưởng
    if (url.pathname === "/admin/api" && request.method === "POST") {
      return handleAdminApi(request, env);
    }

    // 5. Webhook nhận tin nhắn từ Telegram Bot
    if (request.method !== "POST") {
      return new Response("Game Bai Hub Bot & Mini App is running!", { status: 200 });
    }

    try {
      const update = await request.json();
      const config = await loadBotConfig(env);
      const origin = url.origin;

      if (update.message && update.message.text) {
        const chatId = update.message.chat.id;
        const userId = update.message.from.id;
        const text = update.message.text.trim();

        if (config.maintenance_mode && !isAdmin(userId, env)) {
          await callTelegram(
            "sendMessage",
            { chat_id: chatId, text: config.maintenance_msg },
            botToken
          );
          return new Response("OK", { status: 200 });
        }

        if (text === "/start") {
          await handleStartCommand(chatId, userId, origin, config, botToken);
        } else {
          await handleReplyKeyboardSelection(chatId, userId, origin, text, config, env, botToken);
        }
      }

      if (update.callback_query) {
        const cq = update.callback_query;
        await callTelegram("answerCallbackQuery", { callback_query_id: cq.id }, botToken);
        if (cq.data === "check_balance") {
          const bal = await getUserBalance(cq.from.id, config, env);
          await callTelegram(
            "sendMessage",
            {
              chat_id: cq.message.chat.id,
              text: `💰 Số dư hiện tại của bạn: <b>${bal.toLocaleString("vi-VN")}đ</b>`,
              parse_mode: "HTML",
            },
            botToken
          );
        }
      }

      return new Response("OK", { status: 200 });
    } catch (err) {
      return new Response("Error: " + err.message, { status: 200 });
    }
  },
};

// =========================================================================
// HÀM NẠP CẤU HÌNH & QUẢN LÝ SỐ DƯ TỪ CLOUDFLARE KV
// =========================================================================
async function loadBotConfig(env) {
  if (!env.BOT_KV) return DEFAULT_CONFIG;
  try {
    const savedConfig = await env.BOT_KV.get("BOT_CONFIG", { type: "json" });
    if (savedConfig) return { ...DEFAULT_CONFIG, ...savedConfig };
  } catch (e) {}
  return DEFAULT_CONFIG;
}

async function getUserBalance(userId, config, env) {
  const fallback = config.default_balance || 1000000;
  if (!env.BOT_KV) return fallback;
  try {
    const raw = await env.BOT_KV.get(`USER_BAL_${userId}`);
    if (raw === null) {
      await env.BOT_KV.put(`USER_BAL_${userId}`, String(fallback));
      return fallback;
    }
    return parseInt(raw, 10) || 0;
  } catch (e) {
    return fallback;
  }
}

async function setUserBalance(userId, newBalance, env) {
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_BAL_${userId}`, String(Math.max(0, Math.floor(newBalance))));
  } catch (e) {}
}

function isAdmin(userId, env) {
  if (!env.ADMIN_IDS) return false;
  const adminList = env.ADMIN_IDS.split(",").map((id) => id.trim());
  return adminList.includes(String(userId));
}

// =========================================================================
// API MINI APP: LẤY SỐ DƯ & TỶ LỆ TRẢ THƯỞNG
// =========================================================================
async function handleMiniAppBalance(request, env) {
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = String(body.userId || "guest_demo");
  const balance = await getUserBalance(userId, config, env);

  return new Response(
    JSON.stringify({
      ok: true,
      balance,
      rates: {
        taixiu_payout_rate: config.taixiu_payout_rate,
        taixiu_bao_rate: config.taixiu_bao_rate,
        xocdia_payout_rate: config.xocdia_payout_rate,
        xocdia_tu_rate: config.xocdia_tu_rate,
        dabong_payout_rate: config.dabong_payout_rate,
        banbia_payout_rate: config.banbia_payout_rate,
        banbia_bullseye_rate: config.banbia_bullseye_rate,
        bongro_payout_rate: config.bongro_payout_rate,
        sicbo1_payout_rate: config.sicbo1_payout_rate,
        lactienty_jackpot_rate: config.lactienty_jackpot_rate,
        bowling_payout_rate: config.bowling_payout_rate,
        bowling_strike_rate: config.bowling_strike_rate,
        slot777_pair_rate: config.slot777_pair_rate,
        slot777_triple_rate: config.slot777_triple_rate,
        slot777_jackpot_rate: config.slot777_jackpot_rate,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

// =========================================================================
// API MINI APP: CHẠY NGẦM TOÀN BỘ 9 GAME THEO TỶ LỆ CÀI ĐẶT
// =========================================================================
async function handleMiniAppPlay(request, env) {
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = String(body.userId || "guest_demo");
  const game = String(body.game || "");
  const side = body.side ? String(body.side) : "";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return jsonResponse({ ok: false, error: config.maintenance_msg });
  }

  const currentBalance = await getUserBalance(userId, config, env);
  let betAmount = 0;
  if (body.bet === "ALL") {
    if (currentBalance <= 0) {
      return jsonResponse({ ok: false, error: "Số dư bằng 0đ, không thể đặt Tất Tay!" });
    }
    betAmount = currentBalance;
  } else {
    betAmount = parseInt(body.bet, 10) || 10000;
    if (betAmount <= 0 || currentBalance < betAmount) {
      return jsonResponse({
        ok: false,
        error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
      });
    }
  }

  let isWin = false;
  let winAmount = 0;
  let headline = "";
  let visual = {};

  // 1. TÀI XỈU
  if (game === "taixiu") {
    const rate = config.taixiu_payout_rate || 1.95;
    const baoRate = config.taixiu_bao_rate || 3.0;
    const winChance = config.taixiu_win_chance ?? 0.35;
    const baoChance = config.taixiu_bao_chance ?? 0.03;
    const r = Math.random();
    let desired = "LOSE";
    if (r < baoChance) desired = "BAO";
    else if (r < baoChance + winChance) desired = "WIN";

    const dice = generateTaiXiuDice(side, desired);
    const total = dice[0] + dice[1] + dice[2];
    const isTriple = dice[0] === dice[1] && dice[1] === dice[2];

    if (isTriple) {
      isWin = true;
      winAmount = Math.floor(betAmount * baoRate);
      headline = `💥 NỔ BÃO (${dice.join("-")}) x${baoRate}!`;
    } else if (total >= 11) {
      isWin = side === "TAI";
      winAmount = isWin ? Math.floor(betAmount * rate) : 0;
      headline = isWin ? `⚫ TÀI (${total}đ) — THẮNG!` : `⚫ TÀI (${total}đ) — THUA`;
    } else {
      isWin = side === "XIU";
      winAmount = isWin ? Math.floor(betAmount * rate) : 0;
      headline = isWin ? `⚪ XỈU (${total}đ) — THẮNG!` : `⚪ XỈU (${total}đ) — THUA`;
    }
    visual = { dice };
  }

  // 2. XÓC ĐĨA
  else if (game === "xocdia") {
    const rate = config.xocdia_payout_rate || 1.95;
    const tuRate = config.xocdia_tu_rate || 3.0;
    const winChance = config.xocdia_win_chance ?? 0.35;
    const tuChance = config.xocdia_tu_chance ?? 0.04;
    const r = Math.random();
    let coins = [1, 1, 0, 0];

    if (r < tuChance) {
      coins = Math.random() < 0.5 ? [1, 1, 1, 1] : [0, 0, 0, 0];
    } else {
      const playerWins = r < tuChance + winChance;
      const wantEven = (side === "CHAN" && playerWins) || (side === "LE" && !playerWins);
      coins = wantEven ? [1, 1, 0, 0] : Math.random() < 0.5 ? [1, 1, 1, 0] : [1, 0, 0, 0];
      for (let i = coins.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [coins[i], coins[j]] = [coins[j], coins[i]];
      }
    }

    const redCount = coins.reduce((s, c) => s + c, 0);
    const isQuad = redCount === 4 || redCount === 0;
    const isEven = redCount % 2 === 0;

    if (isQuad) {
      isWin = true;
      winAmount = Math.floor(betAmount * tuRate);
      headline = `💥 NỔ TỨ TỬ (${redCount === 4 ? "4 Đỏ" : "4 Trắng"}) x${tuRate}!`;
    } else if (isEven) {
      isWin = side === "CHAN";
      winAmount = isWin ? Math.floor(betAmount * rate) : 0;
      headline = isWin ? `🔴 CHẴN (${redCount} Đỏ) — THẮNG!` : `🔴 CHẴN (${redCount} Đỏ) — THUA`;
    } else {
      isWin = side === "LE";
      winAmount = isWin ? Math.floor(betAmount * rate) : 0;
      headline = isWin ? `⚪️ LẺ (${redCount} Đỏ) — THẮNG!` : `⚪️ LẺ (${redCount} Đỏ) — THUA`;
    }
    visual = { coins };
  }

  // 3. ĐÁ BÓNG
  else if (game === "dabong") {
    const rate = config.dabong_payout_rate || 1.6;
    const wantGoal = Math.random() < (config.dabong_win_chance ?? 0.40);
    isWin = wantGoal;
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? "⚽️ VÀO LƯỚI (GOAL!) — THẮNG!" : "🥅 DỘI XÀ / TRƯỢT KHUNG THÀNH";
    visual = { heroIcon: isWin ? "🥅⚽️" : "❌⚽️" };
  }

  // 4. BẮN BIA
  else if (game === "banbia") {
    const rate = config.banbia_payout_rate || 1.9;
    const bullseyeRate = config.banbia_bullseye_rate || 3.5;
    const winChance = config.banbia_win_chance ?? 0.35;
    const bullseyeChance = config.banbia_bullseye_chance ?? 0.08;
    const r = Math.random();

    if (r < bullseyeChance) {
      isWin = true;
      winAmount = Math.floor(betAmount * bullseyeRate);
      headline = `💥 HỒNG TÂM BULLSEYE x${bullseyeRate}!`;
      visual = { heroIcon: "🎯💥" };
    } else if (r < bullseyeChance + winChance) {
      isWin = true;
      winAmount = Math.floor(betAmount * rate);
      headline = `🎯 TRÚNG VÒNG TRONG x${rate}!`;
      visual = { heroIcon: "🎯✨" };
    } else {
      isWin = false;
      headline = "❌ TRƯỢT VÒNG NGOÀI";
      visual = { heroIcon: "💨🎯" };
    }
  }

  // 5. BÓNG RỔ
  else if (game === "bongro") {
    const rate = config.bongro_payout_rate || 2.3;
    isWin = Math.random() < (config.bongro_win_chance ?? 0.32);
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? `🏀 VÀO RỔ SWISH x${rate}!` : "😬 BẬT VÀNH RỔ RA NGOÀI";
    visual = { heroIcon: isWin ? "🏀🔥" : "❌🏀" };
  }

  // 6. SICBO 1 VIÊN
  else if (game === "sicbo1") {
    const rate = config.sicbo1_payout_rate || 5.5;
    const chosenFace = Math.min(6, Math.max(1, parseInt(side, 10) || 1));
    const wantWin = Math.random() < (config.sicbo1_win_chance ?? 0.15);
    let rolledFace = chosenFace;
    if (!wantWin) {
      const others = [1, 2, 3, 4, 5, 6].filter((f) => f !== chosenFace);
      rolledFace = others[Math.floor(Math.random() * others.length)];
    }
    isWin = rolledFace === chosenFace;
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin
      ? `🎲 RA MẶT [${rolledFace}] — TRÚNG X${rate}!`
      : `🎲 RA MẶT [${rolledFace}] — TRƯỢT RỒI`;
    visual = { face: rolledFace };
  }

  // 7. LẮC TIỀN TỶ
  else if (game === "lactienty") {
    const jackpotRate = config.lactienty_jackpot_rate || 5.0;
    const chosenJar = Math.min(3, Math.max(1, parseInt(side, 10) || 1));
    const jackpotChance = config.lactienty_jackpot_chance ?? 0.12;
    const smallChance = config.lactienty_small_chance ?? 0.33;
    const r = Math.random();

    const bom = { mult: 0, icon: "💣" };
    const small = { mult: 1.2, icon: "💵" };
    const jackpot = { mult: jackpotRate, icon: "👑" };

    let picked = bom;
    let others = [small, jackpot];
    if (r < jackpotChance) {
      picked = jackpot;
      others = [bom, small];
    } else if (r < jackpotChance + smallChance) {
      picked = small;
      others = [bom, jackpot];
    }
    if (Math.random() < 0.5) others.reverse();

    const jars = [null, null, null];
    jars[chosenJar - 1] = picked.icon;
    let idx = 0;
    for (let i = 0; i < 3; i++) {
      if (!jars[i]) jars[i] = others[idx++].icon;
    }

    isWin = picked.mult > 0;
    winAmount = isWin ? Math.floor(betAmount * picked.mult) : 0;
    headline =
      picked.mult === jackpotRate
        ? `👑 NỔ HŨ TIỀN TỶ X${jackpotRate}!`
        : isWin
        ? "💵 TRÚNG LỘC NHỎ X1.2!"
        : "💣 TRÚNG BOM XỊT!";
    visual = { jars, chosenJar };
  }

  // 8. BOWLING
  else if (game === "bowling") {
    const rate = config.bowling_payout_rate || 2.8;
    const strikeRate = config.bowling_strike_rate || 4.5;
    const winChance = config.bowling_win_chance ?? 0.25;
    const strikeChance = config.bowling_strike_chance ?? 0.08;
    const r = Math.random();

    if (r < strikeChance) {
      isWin = true;
      winAmount = Math.floor(betAmount * strikeRate);
      headline = `💥 STRIKE! HẠ TRỌN 6 PIN X${strikeRate}!`;
      visual = { heroIcon: "🎳💥" };
    } else if (r < strikeChance + winChance) {
      isWin = true;
      winAmount = Math.floor(betAmount * rate);
      headline = `🎳 SPARE! HẠ 5 PIN X${rate}!`;
      visual = { heroIcon: "🎳✨" };
    } else {
      isWin = false;
      headline = "❌ CHƯA HẠ ĐỦ PIN";
      visual = { heroIcon: "💨🎳" };
    }
  }

  // 9. 777 SLOT MACHINE
  else if (game === "slot777") {
    const pairRate = config.slot777_pair_rate || 2.0;
    const tripleRate = config.slot777_triple_rate || 5.0;
    const jackpotRate = config.slot777_jackpot_rate || 15.0;
    const pairChance = config.slot777_pair_chance ?? 0.25;
    const tripleChance = config.slot777_triple_chance ?? 0.05;
    const jackpotChance = config.slot777_jackpot_chance ?? 0.01;
    const r = Math.random();

    const syms = ["BAR", "🍇", "🍋", "7️⃣"];
    let reels = ["BAR", "🍇", "🍋"];

    if (r < jackpotChance) {
      reels = ["7️⃣", "7️⃣", "7️⃣"];
      isWin = true;
      winAmount = Math.floor(betAmount * jackpotRate);
      headline = `👑 NỔ JACKPOT 7-7-7 X${jackpotRate}!`;
    } else if (r < jackpotChance + tripleChance) {
      const s = syms[Math.floor(Math.random() * 3)];
      reels = [s, s, s];
      isWin = true;
      winAmount = Math.floor(betAmount * tripleRate);
      headline = `💥 TRÙNG 3 BIỂU TƯỢNG ${s} X${tripleRate}!`;
    } else if (r < jackpotChance + tripleChance + pairChance) {
      const s1 = syms[Math.floor(Math.random() * syms.length)];
      const others = syms.filter((x) => x !== s1);
      const s2 = others[Math.floor(Math.random() * others.length)];
      reels = [s1, s1, s2].sort(() => Math.random() - 0.5);
      isWin = true;
      winAmount = Math.floor(betAmount * pairRate);
      headline = `✨ TRÙNG 2 BIỂU TƯỢNG X${pairRate}!`;
    } else {
      reels = [...syms].sort(() => Math.random() - 0.5).slice(0, 3);
      isWin = false;
      headline = "❌ KHÔNG TRÙNG BIỂU TƯỢNG";
    }
    visual = { reels };
  } else {
    return jsonResponse({ ok: false, error: "Trò chơi không hợp lệ!" });
  }

  const netProfit = isWin ? winAmount - betAmount : -betAmount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  return jsonResponse({
    ok: true,
    isWin,
    betAmount,
    winAmount,
    newBalance,
    headline,
    visual,
  });
}

function generateTaiXiuDice(side, desired) {
  if (desired === "BAO") {
    const face = Math.floor(Math.random() * 6) + 1;
    return [face, face, face];
  }
  while (true) {
    const a = Math.floor(Math.random() * 6) + 1;
    const b = Math.floor(Math.random() * 6) + 1;
    const c = Math.floor(Math.random() * 6) + 1;
    if (a === b && b === c) continue;
    const sum = a + b + c;
    const isTai = sum >= 11;
    const playerWins = (side === "TAI" && isTai) || (side === "XIU" && !isTai);
    if (desired === "WIN" && playerWins) return [a, b, c];
    if (desired === "LOSE" && !playerWins) return [a, b, c];
  }
}

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// =========================================================================
// [VÙNG MỞ RỘNG] ENDPOINT GIAO TIẾP VỚI BOT ADMIN
// =========================================================================
async function handleAdminApi(request, env) {
  const secret = request.headers.get("X-Admin-Secret");
  if (!env.ADMIN_SECRET || secret !== env.ADMIN_SECRET) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }
  if (!env.BOT_KV) {
    return jsonResponse({ ok: false, error: "Chưa kết nối Cloudflare KV (BOT_KV)" }, 400);
  }
  const body = await request.json();
  const currentConfig = await loadBotConfig(env);

  if (body.action === "update_config" && body.data) {
    const updatedConfig = { ...currentConfig, ...body.data };
    await env.BOT_KV.put("BOT_CONFIG", JSON.stringify(updatedConfig));
    return jsonResponse({ ok: true, config: updatedConfig });
  }
  if (body.action === "get_config") {
    return jsonResponse({ ok: true, config: currentConfig });
  }
  return jsonResponse({ ok: false, error: "Invalid action" }, 400);
}

// =========================================================================
// GIAO DIỆN KHI NGƯỜI CHƠI NHẤN /START (GẮN NÚT MỞ TELEGRAM MINI APP)
// =========================================================================
async function handleStartCommand(chatId, userId, origin, config, botToken) {
  const webAppUrl = `${origin}/webapp?uid=${userId}`;

  const photoRes = await callTelegram(
    "sendPhoto",
    {
      chat_id: chatId,
      photo: config.banner_url,
      caption: config.welcome_caption,
      parse_mode: "HTML",
      reply_markup: {
        keyboard: config.reply_keyboard,
        resize_keyboard: true,
        is_persistent: true,
      },
    },
    botToken
  );

  if (!photoRes || !photoRes.ok) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: config.welcome_caption,
        parse_mode: "HTML",
        reply_markup: {
          keyboard: config.reply_keyboard,
          resize_keyboard: true,
          is_persistent: true,
        },
      },
      botToken
    );
  }

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: config.menu_prompt,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🎮 MỞ SẢNH GAME MINI APP (3D)",
              web_app: { url: webAppUrl },
            },
          ],
          [
            { text: "💰 Kiểm Tra Số Dư", callback_data: "check_balance" },
          ],
        ],
      },
    },
    botToken
  );
}

// =========================================================================
// XỬ LÝ 6 NÚT CHỨC NĂNG DƯỚI BÀN PHÍM
// =========================================================================
async function handleReplyKeyboardSelection(chatId, userId, origin, text, config, env, botToken) {
  if (text === "👤 Tài Khoản") {
    const bal = await getUserBalance(userId, config, env);
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "👤 <b>THÔNG TIN TÀI KHOẢN</b>",
          "━━━━━━━━━━━━━━━━━━",
          `🆔 ID người chơi: <code>${userId}</code>`,
          `💰 Số dư hiện tại: <b>${bal.toLocaleString("vi-VN")}đ</b>`,
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "🎮 VÀO SẢNH GAME NGAY", web_app: { url: `${origin}/webapp?uid=${userId}` } }],
          ],
        },
      },
      botToken
    );
    return;
  }

  const validButtons = config.reply_keyboard.flat().map((btn) => btn.text);
  if (validButtons.includes(text)) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: `Bạn đã chọn chức năng: <b>${text}</b>\n(Tính năng đang được cập nhật...)`,
        parse_mode: "HTML",
      },
      botToken
    );
  }
}

// =========================================================================
// HÀM GỌI TELEGRAM BOT API
// =========================================================================
async function callTelegram(method, payload, botToken) {
  const url = `https://api.telegram.org/bot${botToken}/${method}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return response.json();
}
