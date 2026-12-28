export const BO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>WEFINEX - BTC/USD Binary Options</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root {
    --bg-deep: #0b0720;
    --bg-sidebar: #0e0929;
    --bg-chart: #1a1147;
    --bg-panel: #120d2e;
    --bg-card: #1d1542;
    --green: #00d285;
    --red: #ff4757;
    --blue-line: #4b7bec;
    --pink-line: #ff4b7d;
    --gold: #f7931a;
    --text: #ffffff;
    --muted: #9a92c4;
    --border: rgba(255,255,255,0.09);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; user-select: none; }
  html, body {
    width: 100%; height: 100%; overflow: hidden;
    background: var(--bg-deep); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .app { display: flex; flex-direction: column; width: 100vw; height: 100vh; }

  /* TOPBAR */
  .topbar {
    height: 50px; flex-shrink: 0;
    background: linear-gradient(90deg, #10092d 0%, #1c1049 55%, #120b30 100%);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 12px; gap: 10px; z-index: 30;
  }
  .brand {
    display: flex; align-items: center; gap: 8px;
    font-weight: 900; font-size: 18px; letter-spacing: 0.5px;
    color: #fff; cursor: pointer;
  }
  .brand span.accent { color: #ff4b7d; }
  .brand-x {
    display: inline-flex; align-items: center; justify-content: center;
    width: 20px; height: 20px; border-radius: 5px;
    background: linear-gradient(135deg, #ff4b7d, #7c4dff);
    font-size: 12px; font-weight: 900; margin: 0 -2px;
  }
  .topbar-right { display: flex; align-items: center; gap: 8px; }
  .btn-borrow {
    background: linear-gradient(180deg, #3b82f6, #2563eb);
    border: none; color: #fff; font-size: 11px; font-weight: 800;
    padding: 7px 11px; border-radius: 6px; cursor: pointer; white-space: nowrap;
  }
  .acc-pill {
    background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14);
    border-radius: 6px; padding: 4px 10px; display: flex; flex-direction: column;
    line-height: 1.1; min-width: 112px; cursor: pointer;
  }
  .acc-label { font-size: 9px; color: var(--muted); }
  .acc-val { font-size: 12px; font-weight: 800; color: #fff; }
  .btn-deposit-top {
    background: linear-gradient(180deg, #00d285, #00a86b);
    border: none; color: #fff; font-size: 11px; font-weight: 800;
    padding: 7px 11px; border-radius: 6px; cursor: pointer; white-space: nowrap;
  }
  .icon-btn {
    background: transparent; border: none; color: #cfc8f0;
    font-size: 15px; cursor: pointer; padding: 4px 6px; border-radius: 6px;
  }
  .icon-btn:hover { background: rgba(255,255,255,0.08); color: #fff; }

  /* BODY GRID */
  .main-grid {
    flex: 1; min-height: 0; display: grid;
    grid-template-columns: 74px 1fr 228px;
  }

  /* LEFT SIDEBAR */
  .sidebar {
    background: var(--bg-sidebar); border-right: 1px solid var(--border);
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 10px 4px; gap: 4px;
  }
  .side-group { display: flex; flex-direction: column; gap: 4px; }
  .side-btn {
    background: transparent; border: none; color: var(--muted);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 3px; padding: 8px 2px; border-radius: 8px; cursor: pointer;
    font-size: 10px; font-weight: 600; position: relative;
  }
  .side-btn .ico { font-size: 17px; line-height: 1; }
  .side-btn.active { color: #3b82f6; background: rgba(59,130,246,0.12); }
  .side-btn.active::before {
    content: ""; position: absolute; left: 0; top: 6px; bottom: 6px;
    width: 3px; border-radius: 0 3px 3px 0; background: #3b82f6;
  }

  /* CENTER WORKSPACE */
  .center-col {
    display: flex; flex-direction: column; min-width: 0; min-height: 0;
    background: var(--bg-chart); position: relative;
  }
  .view-pane { display: none; flex: 1; min-height: 0; flex-direction: column; }
  .view-pane.active { display: flex; }

  .chart-area {
    flex: 1; min-height: 180px; position: relative;
    background: radial-gradient(circle at 45% 42%, #2a1b6e 0%, #170f3f 68%, #100a2e 100%);
    overflow: hidden;
  }
  .world-bg {
    position: absolute; inset: 0; opacity: 0.14; pointer-events: none;
    background-image:
      radial-gradient(ellipse 18% 22% at 22% 38%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 14% 25% at 30% 66%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 16% 18% at 52% 36%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 13% 24% at 55% 63%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 24% 26% at 74% 42%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 12% 14% at 85% 74%, #8f7ae8 0%, transparent 70%);
  }
  .pair-floating {
    position: absolute; top: 10px; left: 12px; z-index: 5;
    display: flex; align-items: center; gap: 8px;
    background: rgba(16, 10, 46, 0.82); border: 1px solid rgba(255,255,255,0.14);
    border-radius: 6px; padding: 5px 10px; font-size: 12px; font-weight: 800;
  }
  .btc-badge {
    width: 18px; height: 18px; border-radius: 50%; background: var(--gold);
    color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 11px;
  }
  canvas#candleChart { width: 100%; height: 100%; display: block; position: relative; z-index: 2; }

  /* BOTTOM RESULTS MATRIX */
  .matrix-bar {
    height: 146px; flex-shrink: 0;
    background: #0d0826; border-top: 1px solid var(--border);
    padding: 8px 12px; display: flex; flex-direction: column; gap: 8px;
  }
  .matrix-head {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 12px; font-weight: 800;
  }
  .matrix-head .up-txt { color: var(--green); }
  .matrix-head .dn-txt { color: var(--red); }
  .matrix-head .mid-txt { color: #d8d2f5; }
  .bead-groups {
    flex: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px;
    align-items: center;
  }
  .bead-group {
    display: grid; grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(4, 1fr);
    gap: 4px; justify-items: center; align-items: center;
  }
  .bead {
    width: 13px; height: 13px; border-radius: 50%;
    background: rgba(255,255,255,0.08);
  }
  .bead.UP { background: var(--green); box-shadow: 0 0 5px rgba(0,210,133,0.45); }
  .bead.DOWN { background: var(--red); box-shadow: 0 0 5px rgba(255,71,87,0.45); }

  /* RIGHT TRADE PANEL */
  .trade-panel {
    background: var(--bg-panel); border-left: 1px solid var(--border);
    padding: 12px; display: flex; flex-direction: column; gap: 10px;
    overflow-y: auto;
  }
  .panel-title { font-size: 12px; color: var(--muted); font-weight: 700; }
  .val-box {
    background: #1c1442; border: 1px solid rgba(255,255,255,0.14);
    border-radius: 6px; padding: 8px 10px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .val-prefix { color: var(--muted); font-size: 13px; font-weight: 700; margin-right: 4px; }
  .val-input {
    width: 100%; background: transparent; border: none; color: #fff;
    font-size: 15px; font-weight: 800; outline: none;
  }
  .clear-x {
    background: rgba(255,255,255,0.16); border: none; color: #fff;
    width: 18px; height: 18px; border-radius: 50%; font-size: 11px; cursor: pointer;
    flex-shrink: 0;
  }
  .preset-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
  }
  .preset-btn {
    background: #231a52; border: 1px solid rgba(255,255,255,0.12);
    border-radius: 5px; color: #e2dcfb; font-size: 11px; font-weight: 700;
    padding: 7px 0; cursor: pointer;
  }
  .preset-btn:hover, .preset-btn.active { background: #3b2d8a; border-color: #7c4dff; color: #fff; }
  .profit-block { display: flex; flex-direction: column; gap: 3px; }
  .profit-nums { display: flex; align-items: baseline; gap: 8px; }
  .profit-pct { color: var(--green); font-size: 15px; font-weight: 900; }
  .profit-usd { color: #fff; font-size: 15px; font-weight: 800; }
  .sentiment-lbl { font-size: 11px; color: var(--muted); font-weight: 700; }
  .sent-bar {
    height: 6px; border-radius: 4px; background: var(--red); overflow: hidden;
  }
  .sent-fill { height: 100%; background: var(--green); transition: width 0.4s; }
  .sent-pcts {
    display: flex; justify-content: space-between; font-size: 10px; font-weight: 800;
  }
  .btn-side {
    height: 44px; border: none; border-radius: 7px; color: #fff;
    font-size: 14px; font-weight: 900; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 6px;
    transition: transform 0.1s, opacity 0.2s;
  }
  .btn-side:active { transform: scale(0.98); }
  .btn-side:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-up { background: linear-gradient(180deg, #00d285, #00a86b); }
  .btn-dn { background: linear-gradient(180deg, #ff4757, #d6303e); }
  .wait-box {
    background: #221b47; border: 1px solid rgba(255,255,255,0.14);
    border-radius: 7px; padding: 8px 6px; text-align: center; line-height: 1.25;
  }
  .wait-txt { font-size: 11px; color: #d8d2f5; font-weight: 700; }
  .wait-sec { font-size: 14px; color: #fff; font-weight: 900; }

  /* SECONDARY VIEWS */
  .sub-page { padding: 16px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 12px; }
  .card {
    background: var(--bg-card); border: 1px solid var(--border);
    border-radius: 10px; padding: 14px;
  }
  .stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .stat-val { font-size: 20px; font-weight: 900; margin-top: 4px; }
  .hist-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 12px; border-radius: 8px; background: #140e33;
    border: 1px solid var(--border); font-size: 13px;
  }

  /* POPUP */
  .popup-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.5);
    display: none; align-items: center; justify-content: center; z-index: 100;
  }
  .popup-overlay.show { display: flex; }
  .win-modal {
    width: 300px; background: #140d33; border: 2px solid #ff4b7d;
    border-radius: 12px; padding: 22px 16px; text-align: center; position: relative;
  }
  .win-close {
    position: absolute; top: 8px; right: 12px; background: none; border: none;
    color: #fff; font-size: 18px; cursor: pointer;
  }
  .toast {
    position: fixed; top: 60px; left: 50%; transform: translateX(-50%);
    background: #1d1542; border: 1px solid #7c4dff; color: #fff;
    padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: 800;
    z-index: 120; display: none;
  }
  .toast.show { display: block; }

  @media (max-width: 780px) {
    .main-grid { grid-template-columns: 58px 1fr; grid-template-rows: 1fr auto; }
    .sidebar { grid-row: 1 / 3; }
    .trade-panel {
      grid-column: 2; border-left: none; border-top: 1px solid var(--border);
      display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 8px 10px;
    }
    .panel-title, .profit-block { grid-column: 1 / -1; }
    .matrix-bar { height: 118px; }
    .bead { width: 9px; height: 9px; }
    .btn-borrow, .btn-deposit-top { padding: 6px 8px; font-size: 10px; }
    .acc-pill { min-width: 88px; padding: 3px 7px; }
  }
</style>
</head>
<body>
<div class="app">
  <!-- TOPBAR -->
  <div class="topbar">
    <div class="brand" onclick="switchView('trade')">
      <span>WEF</span><span class="brand-x">I</span><span>NE</span><span class="accent">X</span>
    </div>
    <div class="topbar-right">
      <button class="btn-borrow" onclick="showToast('💡 Liên hệ Admin Bot để nạp/vay vốn')">💳 VAY NGAY</button>
      <div class="acc-pill" onclick="switchView('wallet')">
        <span class="acc-label">Tài khoản Thực</span>
        <span class="acc-val" id="userBalance">0đ</span>
      </div>
      <button class="btn-deposit-top" onclick="showToast('⚡ Mở Nạp Tiền tại menu Bot')">+ Nạp Nhanh</button>
      <button class="icon-btn" onclick="showToast('⚙️ Cài đặt biểu đồ BO')" title="Cài đặt">⚙</button>
      <button class="icon-btn" onclick="closeApp()" title="Đóng">⋮</button>
    </div>
  </div>

  <!-- MAIN BODY -->
  <div class="main-grid">
    <!-- SIDEBAR -->
    <div class="sidebar">
      <div class="side-group">
        <button class="side-btn active" id="nav-trade" onclick="switchView('trade')">
          <span class="ico">📈</span><span>Giao Dịch</span>
        </button>
        <button class="side-btn" id="nav-dashboard" onclick="switchView('dashboard')">
          <span class="ico">⏱</span><span>Bảng Điều Khiển</span>
        </button>
        <button class="side-btn" id="nav-profile" onclick="switchView('profile')">
          <span class="ico">👤</span><span>Hồ Sơ</span>
        </button>
        <button class="side-btn" id="nav-wallet" onclick="switchView('wallet')">
          <span class="ico">👛</span><span>Ví</span>
        </button>
        <button class="side-btn" id="nav-history" onclick="switchView('history')">
          <span class="ico">📜</span><span>Lịch Sử</span>
        </button>
        <button class="side-btn" id="nav-affiliate" onclick="showToast('🔗 Chương trình Đại Lý đang cập nhật')">
          <span class="ico">🕸</span><span>Đại Lý</span>
        </button>
      </div>
      <div class="side-group">
        <button class="side-btn" onclick="showToast('🎧 Hỗ trợ trực tuyến qua Bot')">
          <span class="ico">🎧</span><span>Trợ Giúp</span>
        </button>
        <button class="side-btn" onclick="closeApp()">
          <span class="ico">↪</span><span>Đăng Xuất</span>
        </button>
      </div>
    </div>

    <!-- CENTER PANE -->
    <div class="center-col">
      <!-- TRADE -->
      <div class="view-pane active" id="view-trade">
        <div class="chart-area">
          <div class="world-bg"></div>
          <div class="pair-floating">
            <span class="btc-badge">₿</span>
            <span>BTC/USD</span>
            <span id="livePrice" style="color:var(--green);">77,800.0</span>
            <span id="phaseBadge" style="font-size:10px;padding:2px 6px;border-radius:4px;background:rgba(0,210,133,0.2);color:var(--green);">Đặt lệnh 30s</span>
          </div>
          <canvas id="candleChart"></canvas>
        </div>

        <div class="matrix-bar">
          <div class="matrix-head">
            <span class="up-txt">TĂNG <span id="countUp">0</span></span>
            <span class="mid-txt">100 kết quả mới</span>
            <span class="dn-txt">GIẢM <span id="countDown">0</span></span>
          </div>
          <div class="bead-groups" id="beadGroups"></div>
        </div>
      </div>

      <!-- DASHBOARD -->
      <div class="view-pane" id="view-dashboard">
        <div class="sub-page">
          <div class="card">
            <div style="font-size:15px;font-weight:800;margin-bottom:10px;">📊 Bảng Điều Khiển Lợi Nhuận</div>
            <div class="stat-grid">
              <div><div class="acc-label">Tổng lượt</div><div class="stat-val" id="stTotal">0</div></div>
              <div><div class="acc-label">Thắng</div><div class="stat-val" style="color:var(--green);" id="stWins">0</div></div>
              <div><div class="acc-label">Thua</div><div class="stat-val" style="color:var(--red);" id="stLoses">0</div></div>
              <div><div class="acc-label">Tỉ lệ thắng</div><div class="stat-val" id="stRate">0%</div></div>
            </div>
          </div>
          <div class="stat-grid" style="grid-template-columns:1fr 1fr;">
            <div class="card" style="background:linear-gradient(135deg,#c92440,#8e162b);">
              <div class="acc-label" style="color:#fff;">Lợi nhuận ròng</div>
              <div class="stat-val" id="stNet">0đ</div>
            </div>
            <div class="card" style="background:linear-gradient(135deg,#009e63,#006b43);">
              <div class="acc-label" style="color:#fff;">Tổng doanh thu</div>
              <div class="stat-val" id="stRev">0đ</div>
            </div>
          </div>
        </div>
      </div>

      <!-- PROFILE -->
      <div class="view-pane" id="view-profile">
        <div class="sub-page">
          <div class="card">
            <div style="font-size:15px;font-weight:800;margin-bottom:6px;">👤 Hồ Sơ Tài Khoản</div>
            <div style="color:var(--muted);font-size:13px;">Telegram UID: <b style="color:#fff;" id="profUid">-</b></div>
            <div style="color:var(--muted);font-size:13px;margin-top:4px;">Tỷ lệ trả thưởng hiện tại: <b style="color:var(--green);" id="profRate">x1.95</b></div>
          </div>
        </div>
      </div>

      <!-- WALLET -->
      <div class="view-pane" id="view-wallet">
        <div class="sub-page">
          <div class="card">
            <div style="font-size:15px;font-weight:800;margin-bottom:6px;">👛 Ví Giao Dịch</div>
            <div style="font-size:24px;font-weight:900;color:var(--green);" id="walletBal">0đ</div>
            <div style="color:var(--muted);font-size:12px;margin-top:4px;">Đồng bộ trực tiếp với số dư Bot KV.</div>
          </div>
        </div>
      </div>

      <!-- HISTORY -->
      <div class="view-pane" id="view-history">
        <div class="sub-page" id="histList"></div>
      </div>
    </div>

    <!-- RIGHT PANEL -->
    <div class="trade-panel">
      <div class="panel-title">Giá trị</div>
      <div class="val-box">
        <span class="val-prefix">₫</span>
        <input class="val-input" id="betInput" type="number" value="10000" min="10000" step="10000" oninput="updateEstPayout()">
        <button class="clear-x" onclick="setBet(10000)">✕</button>
      </div>
      <div class="preset-grid">
        <button class="preset-btn" onclick="setBet(10000)">10K</button>
        <button class="preset-btn" onclick="setBet(50000)">50K</button>
        <button class="preset-btn" onclick="setBet(100000)">100K</button>
        <button class="preset-btn" onclick="setBet(200000)">200K</button>
        <button class="preset-btn" onclick="setBet(500000)">500K</button>
        <button class="preset-btn" onclick="setBetAll()">All</button>
      </div>

      <div class="profit-block">
        <div class="panel-title">Lợi nhuận</div>
        <div class="profit-nums">
          <span class="profit-pct" id="payoutRateText">95%</span>
          <span class="profit-usd" id="estPayout">+19,500đ</span>
        </div>
        <div class="sentiment-lbl">Chỉ báo tâm lý</div>
        <div class="sent-bar"><div class="sent-fill" id="sentFill" style="width:50%;"></div></div>
        <div class="sent-pcts">
          <span style="color:var(--green);" id="pctBuy">50%</span>
          <span style="color:var(--red);" id="pctSell">50%</span>
        </div>
      </div>

      <button class="btn-side btn-up" id="btnBuy" onclick="placeOrder('UP')">TĂNG ↗</button>
      <div class="wait-box">
        <div class="wait-txt" id="centerLabel">Chờ Kết quả</div>
        <div class="wait-sec" id="centerSec">30s</div>
      </div>
      <button class="btn-side btn-dn" id="btnSell" onclick="placeOrder('DOWN')">GIẢM ↘</button>
    </div>
  </div>
</div>

<!-- RESULT POPUP -->
<div class="popup-overlay" id="resultPopup" onclick="closePopup()">
  <div class="win-modal" onclick="event.stopPropagation()">
    <button class="win-close" onclick="closePopup()">✕</button>
    <div style="font-weight:900;font-size:16px;color:#ff4b7d;margin-bottom:8px;">WEFINEX</div>
    <div style="font-size:16px;font-weight:800;margin-bottom:6px;" id="popupTitle">Xin chúc mừng</div>
    <div style="font-size:24px;font-weight:900;color:var(--green);" id="popupAmount">+0đ</div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script>
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { tg.ready(); tg.expand(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); }
  const params = new URLSearchParams(window.location.search);
  const UID = params.get("uid") || "guest_demo";
  const INIT_DATA = tg ? tg.initData : "";
  document.getElementById("profUid").textContent = UID;

  let state = {
    balance: 0, payoutRate: 1.95, roundId: 0, phase: "BET", timeLeft: 30,
    currentPrice: 77800, candles: [], history: [], openOrders: [], myOrders: [],
    stats: { wins: 0, loses: 0, draws: 0, volume: 0, netProfit: 0, revenue: 0 }
  };
  let lastSettledRound = 0;

  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ"; }
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function closeApp() { if (tg && tg.close) tg.close(); else window.history.back(); }

  function switchView(name) {
    document.querySelectorAll(".view-pane").forEach(v => v.classList.remove("active"));
    const el = document.getElementById("view-" + name);
    if (el) el.classList.add("active");
    document.querySelectorAll(".side-btn").forEach(b => b.classList.remove("active"));
    const nb = document.getElementById("nav-" + name);
    if (nb) nb.classList.add("active");
    if (name === "trade") resizeCanvas();
    if (name === "dashboard") renderDashboard();
    if (name === "history") renderHistory();
  }

  function getBetVal() { return Math.max(0, parseInt(document.getElementById("betInput").value, 10) || 0); }
  function setBet(v) { document.getElementById("betInput").value = v; updateEstPayout(); }
  function setBetAll() { document.getElementById("betInput").value = Math.max(10000, state.balance); updateEstPayout(); }
  function updateEstPayout() {
    const amt = getBetVal();
    const rate = state.payoutRate || 1.95;
    document.getElementById("payoutRateText").textContent = Math.round((rate - 1) * 100) + "%";
    document.getElementById("estPayout").textContent = "+" + fmt(Math.floor(amt * rate));
    document.getElementById("profRate").textContent = "x" + rate;
  }

  function closePopup() { document.getElementById("resultPopup").classList.remove("show"); }
  function showResultPopup(isWin, amount) {
    document.getElementById("popupTitle").textContent = isWin ? "Xin chúc mừng" : "Rất tiếc!";
    const el = document.getElementById("popupAmount");
    el.textContent = (isWin ? "+" : "-") + fmt(amount);
    el.style.color = isWin ? "var(--green)" : "var(--red)";
    document.getElementById("resultPopup").classList.add("show");
    clearTimeout(window._popTimer); window._popTimer = setTimeout(closePopup, 3600);
  }

  async function syncState() {
    try {
      const res = await fetch("/api/bo/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: UID, initData: INIT_DATA })
      });
      const data = await res.json();
      if (!data || !data.ok) return;
      state.balance = data.balance;
      state.payoutRate = data.payoutRate || 1.95;
      state.roundId = data.roundId;
      state.phase = data.phase;
      state.timeLeft = data.timeLeft;
      state.currentPrice = data.currentPrice;
      state.candles = data.candles || [];
      state.history = data.history || [];
      state.openOrders = data.openOrders || [];
      state.myOrders = data.myOrders || [];
      if (data.stats) state.stats = data.stats;

      if (data.settledEvent && data.settledEvent.roundId !== lastSettledRound) {
        lastSettledRound = data.settledEvent.roundId;
        if (data.settledEvent.totalWin > 0) showResultPopup(true, data.settledEvent.totalWin);
        else if (data.settledEvent.totalLose > 0) showResultPopup(false, data.settledEvent.totalLose);
      }
      updateUI();
    } catch (e) {}
  }

  async function placeOrder(side) {
    if (state.phase !== "BET") { showToast("⏳ Đã hết thời gian đặt lệnh!"); return; }
    const amount = getBetVal();
    if (amount < 10000) { showToast("⚠️ Cược tối thiểu 10.000đ!"); return; }
    if (amount > state.balance) { showToast("⚠️ Số dư không đủ!"); return; }
    document.getElementById("btnBuy").disabled = true;
    document.getElementById("btnSell").disabled = true;
    try {
      const res = await fetch("/api/bo/bet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: UID, initData: INIT_DATA, side, amount })
      });
      const data = await res.json();
      if (data.ok) {
        state.balance = data.balance;
        showToast((side === "UP" ? "🟢 TĂNG " : "🔴 GIẢM ") + fmt(amount) + " thành công!");
        await syncState();
      } else showToast("⚠️ " + (data.error || "Không thể đặt lệnh"));
    } catch (e) { showToast("⚠️ Lỗi kết nối máy chủ"); }
    finally { updateUI(); }
  }

  function renderBeadMatrix() {
    const groupsEl = document.getElementById("beadGroups");
    const hist = state.history.slice(-100);
    let ups = 0, downs = 0;
    hist.forEach(h => { if (h === "UP") ups++; else downs++; });
    document.getElementById("countUp").textContent = ups;
    document.getElementById("countDown").textContent = downs;

    const total = Math.max(1, ups + downs);
    const upPct = Math.round((ups / total) * 100);
    document.getElementById("pctBuy").textContent = upPct + "%";
    document.getElementById("pctSell").textContent = (100 - upPct) + "%";
    document.getElementById("sentFill").style.width = upPct + "%";

    const groups = [];
    for (let g = 0; g < 5; g++) {
      let cells = "";
      for (let i = 0; i < 20; i++) {
        const idx = g * 20 + i;
        const val = hist[idx] || "";
        cells += '<div class="bead ' + val + '"></div>';
      }
      groups.push('<div class="bead-group">' + cells + '</div>');
    }
    groupsEl.innerHTML = groups.join("");
  }

  function renderDashboard() {
    const s = state.stats;
    const total = s.wins + s.loses + s.draws;
    document.getElementById("stTotal").textContent = total;
    document.getElementById("stWins").textContent = s.wins;
    document.getElementById("stLoses").textContent = s.loses;
    document.getElementById("stRate").textContent = total > 0 ? ((s.wins / total) * 100).toFixed(1) + "%" : "0%";
    document.getElementById("stNet").textContent = (s.netProfit >= 0 ? "+" : "") + fmt(s.netProfit);
    document.getElementById("stRev").textContent = fmt(s.revenue);
  }

  function renderHistory() {
    const el = document.getElementById("histList");
    const items = [...state.openOrders, ...state.myOrders];
    if (!items.length) {
      el.innerHTML = '<div class="card" style="text-align:center;color:var(--muted);">Chưa có lệnh nào</div>';
      return;
    }
    el.innerHTML = items.map(o => {
      const cls = o.status === "WIN" ? "var(--green)" : o.status === "LOSE" ? "var(--red)" : "#f5b942";
      const txt = o.status === "WIN" ? "+" + fmt(o.payout) : o.status === "LOSE" ? "-" + fmt(o.amount) : "Đang mở...";
      return '<div class="hist-row"><b>BTC/USD ' + (o.side === "UP" ? "↗ TĂNG" : "↘ GIẢM") + '</b><span>' + fmt(o.amount) + '</span><b style="color:' + cls + '">' + txt + '</b></div>';
    }).join("");
  }

  function updateUI() {
    document.getElementById("userBalance").textContent = fmt(state.balance);
    document.getElementById("walletBal").textContent = fmt(state.balance);
    document.getElementById("livePrice").textContent = Number(state.currentPrice).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const isBet = state.phase === "BET";
    document.getElementById("phaseBadge").textContent = (isBet ? "Đặt lệnh " : "Chờ KQ ") + state.timeLeft + "s";
    document.getElementById("centerLabel").textContent = isBet ? "Đặt lệnh" : "Chờ Kết quả";
    document.getElementById("centerSec").textContent = state.timeLeft + "s";
    document.getElementById("btnBuy").disabled = !isBet;
    document.getElementById("btnSell").disabled = !isBet;
    updateEstPayout();
    renderBeadMatrix();
    drawChart();
  }

  const canvas = document.getElementById("candleChart");
  const ctx = canvas.getContext("2d");
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(300, rect.width * dpr);
    canvas.height = Math.max(180, rect.height * dpr);
    drawChart();
  }
  window.addEventListener("resize", resizeCanvas);

  function drawChart() {
    const w = canvas.width, h = canvas.height;
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, w, h);
    const candles = state.candles;
    if (!candles || !candles.length) return;

    const padRight = 66 * dpr, padTop = 36 * dpr, padBottom = 24 * dpr;
    const cwArea = w - padRight, chArea = h - padTop - padBottom;
    let minP = Infinity, maxP = -Infinity;
    candles.forEach(c => { if (c.l < minP) minP = c.l; if (c.h > maxP) maxP = c.h; });
    const span = Math.max(10, maxP - minP);
    minP -= span * 0.12; maxP += span * 0.12;
    const yOf = p => padTop + chArea - ((p - minP) / (maxP - minP)) * chArea;

    // Horizontal grid
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#9a92c4";
    ctx.font = (10 * dpr) + "px sans-serif";
    for (let i = 0; i <= 4; i++) {
      const p = minP + (i / 4) * (maxP - minP);
      const y = yOf(p);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cwArea, y); ctx.stroke();
      ctx.fillText(p.toFixed(0), cwArea + 6 * dpr, y + 3 * dpr);
    }

    // Candles + Volume bars
    const step = cwArea / Math.max(24, candles.length);
    const bw = Math.max(3, step * 0.58);
    const maPink = [], maBlue = [];
    candles.forEach((c, i) => {
      const x = i * step + step / 2;
      const isUp = c.c >= c.o;
      const col = isUp ? "#00d285" : "#ff4757";
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1, dpr);

      // Wick
      ctx.beginPath(); ctx.moveTo(x, yOf(c.h)); ctx.lineTo(x, yOf(c.l)); ctx.stroke();
      // Body
      const top = yOf(Math.max(c.o, c.c));
      const bot = yOf(Math.min(c.o, c.c));
      ctx.fillRect(x - bw / 2, top, bw, Math.max(2, bot - top));
      // Volume bar at bottom
      const vh = Math.min(28 * dpr, Math.max(3 * dpr, Math.abs(c.c - c.o) * 0.9 * dpr));
      ctx.globalAlpha = 0.75;
      ctx.fillRect(x - bw / 2, h - padBottom - vh, bw, vh);
      ctx.globalAlpha = 1;

      const avg = (c.o + c.c) / 2;
      const prevP = maPink.length ? maPink[maPink.length - 1].y : yOf(avg);
      const prevB = maBlue.length ? maBlue[maBlue.length - 1].y : yOf(avg);
      maPink.push({ x, y: prevP * 0.65 + yOf(c.c) * 0.35 });
      maBlue.push({ x, y: prevB * 0.8 + yOf(avg) * 0.2 });
    });

    // Pink & Blue moving average lines
    const drawLine = (pts, color) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.6 * dpr; ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();
    };
    drawLine(maPink, "#ff4b7d");
    drawLine(maBlue, "#4b7bec");

    // Current price line + tag
    const curY = yOf(state.currentPrice);
    ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.moveTo(0, curY); ctx.lineTo(cwArea, curY); ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(cwArea + 2, curY - 10 * dpr, padRight - 4, 20 * dpr);
    ctx.fillStyle = "#fff"; ctx.font = "bold " + (10 * dpr) + "px sans-serif";
    ctx.fillText(Number(state.currentPrice).toFixed(1), cwArea + 6 * dpr, curY + 4 * dpr);
  }

  resizeCanvas();
  syncState();
  setInterval(syncState, 1000);
</script>
</body>
</html>`;

// =========================================================================
// BACKEND LOGIC: ĐỒNG BỘ PHIÊN 60S (30S ĐẶT LỆNH + 30S CHỜ KẾT QUẢ) & SỐ DƯ KV
// =========================================================================
const BO_MEM_ORDERS = new Map(); // uid -> array of orders
const BO_MEM_STATS = new Map();  // uid -> stats
const BO_MEM_HISTORY = [];       // array of "UP" | "DOWN"
let BO_LAST_SETTLED_ROUND = 0;

function generateSeedCandles(roundId) {
  const candles = [];
  let price = 77750 + Math.sin(roundId * 0.3) * 80;
  for (let i = 0; i < 28; i++) {
    const seed = Math.sin((roundId - 28 + i) * 12.9898) * 43758.5453;
    const rnd = seed - Math.floor(seed);
    const delta = (rnd - 0.49) * 28;
    const o = price;
    const c = o + delta;
    const h = Math.max(o, c) + rnd * 14;
    const l = Math.min(o, c) - (1 - rnd) * 14;
    candles.push({ o, h, l, c });
    price = c;
  }
  return candles;
}

function getRoundResult(roundId) {
  const seed = Math.sin(roundId * 78.233) * 43758.5453;
  const rnd = seed - Math.floor(seed);
  return rnd >= 0.5 ? "UP" : "DOWN";
}

function ensureHistory(currentRoundId) {
  if (BO_MEM_HISTORY.length === 0) {
    for (let r = currentRoundId - 50; r < currentRoundId; r++) {
      BO_MEM_HISTORY.push(getRoundResult(r));
    }
  }
}

async function getBoUserData(uid, env) {
  if (BO_MEM_ORDERS.has(uid) && BO_MEM_STATS.has(uid)) {
    return { orders: BO_MEM_ORDERS.get(uid), stats: BO_MEM_STATS.get(uid) };
  }
  let orders = [];
  let stats = { wins: 0, loses: 0, draws: 0, volume: 0, netProfit: 0, revenue: 0 };
  if (env.BOT_KV) {
    try {
      const saved = await env.BOT_KV.get(`BO_DATA_${uid}`, { type: "json" });
      if (saved) {
        orders = saved.orders || [];
        stats = saved.stats || stats;
      }
    } catch (e) {}
  }
  BO_MEM_ORDERS.set(uid, orders);
  BO_MEM_STATS.set(uid, stats);
  return { orders, stats };
}

async function saveBoUserData(uid, orders, stats, env) {
  const trimmed = orders.slice(0, 50);
  BO_MEM_ORDERS.set(uid, trimmed);
  BO_MEM_STATS.set(uid, stats);
  if (env.BOT_KV) {
    try {
      await env.BOT_KV.put(`BO_DATA_${uid}`, JSON.stringify({ orders: trimmed, stats }), {
        expirationTtl: 86400 * 14,
      });
    } catch (e) {}
  }
}

export async function handleSharedBoState(request, env, helpers) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId } = helpers;
  const body = await request.json().catch(() => ({}));
  const uid = extractVerifiedTelegramUserId(request, body);
  const config = await loadBotConfig(env);
  const payoutRate = config.bo_payout_rate || 1.95;

  const nowSec = Math.floor(Date.now() / 1000);
  const roundId = Math.floor(nowSec / 60);
  const secInRound = nowSec % 60;
  const phase = secInRound < 30 ? "BET" : "WAIT";
  const timeLeft = phase === "BET" ? 30 - secInRound : 60 - secInRound;

  ensureHistory(roundId);

  const candles = generateSeedCandles(roundId);
  const liveDelta = Math.sin(nowSec * 0.9) * 18 + (getRoundResult(roundId) === "UP" ? 10 : -10);
  const lastC = candles[candles.length - 1];
  const currentPrice = Number((lastC.c + (phase === "WAIT" ? liveDelta : Math.sin(nowSec) * 6)).toFixed(2));
  candles.push({
    o: lastC.c,
    c: currentPrice,
    h: Math.max(lastC.c, currentPrice) + 5,
    l: Math.min(lastC.c, currentPrice) - 5,
  });

  const { orders, stats } = await getBoUserData(uid, env);
  let balance = await getUserBalance(uid, config, env);
  let settledEvent = null;

  // Chốt lệnh cho các phiên đã qua
  let totalWin = 0;
  let totalLose = 0;
  let changed = false;
  for (const o of orders) {
    if (o.status === "PENDING" && o.roundId < roundId) {
      const resSide = getRoundResult(o.roundId);
      if (o.side === resSide) {
        const winAmt = Math.floor(o.amount * payoutRate);
        o.status = "WIN";
        o.payout = winAmt;
        balance += winAmt;
        stats.wins += 1;
        stats.netProfit += winAmt - o.amount;
        stats.revenue += winAmt;
        totalWin += winAmt;
      } else {
        o.status = "LOSE";
        o.payout = 0;
        stats.loses += 1;
        stats.netProfit -= o.amount;
        totalLose += o.amount;
      }
      changed = true;
      settledEvent = { roundId: o.roundId, totalWin, totalLose };
    }
  }

  if (BO_LAST_SETTLED_ROUND !== roundId) {
    BO_LAST_SETTLED_ROUND = roundId;
    BO_MEM_HISTORY.push(getRoundResult(roundId - 1));
    if (BO_MEM_HISTORY.length > 60) BO_MEM_HISTORY.shift();
  }

  if (changed) {
    await setUserBalance(uid, balance, env);
    await saveBoUserData(uid, orders, stats, env);
  }

  const openOrders = orders.filter((o) => o.status === "PENDING");
  const myOrders = orders.filter((o) => o.status !== "PENDING");

  return new Response(
    JSON.stringify({
      ok: true,
      balance,
      payoutRate,
      roundId,
      phase,
      timeLeft,
      currentPrice,
      candles,
      history: BO_MEM_HISTORY.slice(-60),
      openOrders,
      myOrders: myOrders.slice(0, 30),
      stats,
      settledEvent,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export async function handleSharedBoBet(request, env, helpers) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId } = helpers;
  const body = await request.json().catch(() => ({}));
  const uid = extractVerifiedTelegramUserId(request, body);
  const config = await loadBotConfig(env);

  const side = body.side === "UP" ? "UP" : body.side === "DOWN" ? "DOWN" : "";
  const amount = Math.floor(Number(body.amount) || 0);
  if (!side || amount < 10000) {
    return new Response(JSON.stringify({ ok: false, error: "Số tiền cược tối thiểu 10.000đ" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const roundId = Math.floor(nowSec / 60);
  const secInRound = nowSec % 60;
  if (secInRound >= 30) {
    return new Response(JSON.stringify({ ok: false, error: "Đã hết thời gian đặt lệnh phiên này!" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const balance = await getUserBalance(uid, config, env);
  if (balance < amount) {
    return new Response(JSON.stringify({ ok: false, error: "Số dư không đủ!" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const newBalance = balance - amount;
  await setUserBalance(uid, newBalance, env);

  const { orders, stats } = await getBoUserData(uid, env);
  stats.volume += amount;
  orders.unshift({
    id: "BO" + Date.now().toString().slice(-6),
    roundId,
    side,
    amount,
    payout: 0,
    status: "PENDING",
    time: Date.now(),
  });
  await saveBoUserData(uid, orders, stats, env);

  return new Response(JSON.stringify({ ok: true, balance: newBalance }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
