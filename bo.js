// =========================================================================
// MODULE GAME GIAO DỊCH BO (WINDEFI / BTC-USD) - ĐỒNG BỘ TIỀN VỚI INDEX.JS
// =========================================================================

export const BO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>BTC/USD Binary Options</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root {
    --bg-header: #1d1936;
    --bg-main: #0c091e;
    --bg-panel: #120e2a;
    --bg-card: #1b163d;
    --green: #00d285;
    --red: #ff4757;
    --teal-ma: #14b8a6;
    --pink-ma: #e84393;
    --gold: #f7931a;
    --text: #ffffff;
    --muted: #9892bc;
    --border: rgba(255,255,255,0.09);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; user-select: none; }
  html, body {
    width: 100%; height: 100%; overflow: hidden;
    background: var(--bg-main); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  .app { display: flex; flex-direction: column; width: 100vw; height: 100vh; }

  /* HEADER */
  .header {
    height: 58px; flex-shrink: 0;
    background: var(--bg-header);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 12px; gap: 8px; z-index: 30;
  }
  .header-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .menu-btn {
    background: transparent; border: none; color: #fff; font-size: 23px;
    width: 34px; height: 34px; border-radius: 8px; cursor: pointer;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .prize-pill {
    background: linear-gradient(135deg, #5b21b6, #2e1065);
    border: 1px solid #8b5cf6; border-radius: 10px;
    padding: 4px 10px; display: flex; align-items: center; gap: 7px;
  }
  .prize-icon { font-size: 18px; line-height: 1; }
  .prize-txt { display: flex; flex-direction: column; line-height: 1.12; }
  .prize-lbl { font-size: 9px; color: #e9d5ff; font-weight: 700; }
  .prize-val { font-size: 13px; font-weight: 900; color: #f472b6; }

  .header-right { display: flex; align-items: center; gap: 10px; }
  .acc-box {
    background: #272245; border: 1px solid rgba(255,255,255,0.14);
    border-radius: 10px; padding: 4px 12px; display: flex; align-items: center; gap: 10px;
    cursor: pointer; min-width: 126px; justify-content: space-between;
  }
  .acc-lbl { font-size: 9px; color: var(--muted); }
  .acc-val { font-size: 14px; font-weight: 900; color: #fff; }
  .acc-chev {
    width: 20px; height: 20px; border-radius: 50%; background: rgba(255,255,255,0.12);
    display: inline-flex; align-items: center; justify-content: center; font-size: 10px; color: #ddd6fe;
  }
  .bell-btn {
    background: transparent; border: none; color: #e2dcfb;
    font-size: 20px; cursor: pointer; padding: 4px;
  }

  /* DRAWER */
  .drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 50; display: none; }
  .drawer-overlay.show { display: block; }
  .drawer {
    position: fixed; top: 0; left: 0; bottom: 0; width: 240px;
    background: #14102b; border-right: 1px solid var(--border);
    z-index: 60; padding: 16px 12px; display: flex; flex-direction: column; gap: 6px;
    transform: translateX(-100%); transition: transform 0.2s ease;
  }
  .drawer.show { transform: translateX(0); }
  .nav-btn {
    background: transparent; border: none; color: #c4bddf;
    padding: 11px 12px; border-radius: 8px; text-align: left;
    font-size: 14px; font-weight: 700; cursor: pointer;
  }
  .nav-btn.active { background: #261f52; color: #fff; border-left: 3px solid var(--green); }

  /* BODY */
  .body-wrap { flex: 1; min-height: 0; display: flex; flex-direction: column; position: relative; }
  .view { display: none; flex: 1; min-height: 0; flex-direction: column; }
  .view.active { display: flex; }

  /* CHART AREA */
  .chart-wrap {
    flex: 1; min-height: 210px; position: relative;
    background: radial-gradient(circle at 50% 45%, #231954 0%, #130e33 72%, #0c0921 100%);
    overflow: hidden;
  }
  .world-bg {
    position: absolute; inset: 0; opacity: 0.16; pointer-events: none;
    background-image:
      radial-gradient(ellipse 18% 22% at 22% 38%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 14% 25% at 30% 66%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 16% 18% at 52% 36%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 13% 24% at 55% 63%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 24% 26% at 74% 42%, #8f7ae8 0%, transparent 70%),
      radial-gradient(ellipse 12% 14% at 85% 74%, #8f7ae8 0%, transparent 70%);
  }
  .pair-tag {
    position: absolute; top: 10px; left: 10px; z-index: 5;
    background: rgba(20, 16, 48, 0.92); border: 1px solid rgba(255,255,255,0.14);
    border-radius: 6px; padding: 5px 10px; display: inline-flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 800;
  }
  .btc-ico {
    width: 17px; height: 17px; border-radius: 50%; background: var(--gold);
    color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 10px;
  }
  .pct-bot {
    position: absolute; bottom: 26px; left: 10px; z-index: 5;
    color: var(--red); font-size: 12px; font-weight: 800;
  }
  canvas#candleChart { width: 100%; height: 100%; display: block; position: relative; z-index: 2; }

  /* SUB-TABS */
  .subtabs {
    height: 36px; flex-shrink: 0; background: var(--bg-panel);
    border-top: 1px solid var(--border);
    display: flex; align-items: center; gap: 22px; padding: 0 14px;
  }
  .subtab {
    background: none; border: none; color: var(--muted);
    font-size: 13px; font-weight: 700; height: 100%; cursor: pointer;
    border-bottom: 2px solid transparent;
  }
  .subtab.active { color: #3b82f6; border-bottom-color: #3b82f6; }

  /* GAUGES / RESULTS PANEL */
  .panel-box {
    height: 118px; flex-shrink: 0; background: var(--bg-panel);
    padding: 6px 12px; display: flex; flex-direction: column; justify-content: center;
  }
  .gauges-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; align-items: center;
  }
  .gauge-card { display: flex; flex-direction: column; align-items: center; gap: 3px; }
  .gauge-lbl { font-size: 11px; color: #d8d2f5; font-weight: 700; display: flex; align-items: center; gap: 4px; }
  .q-dot {
    width: 13px; height: 13px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.35);
    display: inline-flex; align-items: center; justify-content: center; font-size: 9px; color: var(--muted);
  }
  .arc {
    width: 88px; height: 42px; border-radius: 88px 88px 0 0;
    border: 4px solid #2b2454; border-bottom: none; position: relative; overflow: hidden;
    background: linear-gradient(90deg, rgba(255,71,87,0.42), rgba(255,255,255,0.08), rgba(0,210,133,0.42));
  }
  .needle {
    position: absolute; bottom: 0; left: 50%; width: 2.5px; height: 35px;
    background: #fff; transform-origin: bottom center; transition: transform 0.5s ease;
  }
  .gauge-state { font-size: 11px; font-weight: 900; letter-spacing: 0.4px; }

  /* LAST RESULTS MATRIX (giống video: 3 hàng chấm tròn + 2 badge tổng bên phải) */
  .results-wrap {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 100%;
  }
  .results-dots {
    display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px 10px;
    align-content: center; flex: 1;
  }
  .r-dot {
    width: 20px; height: 20px; border-radius: 50%; margin: 0 auto;
    background: #262049;
  }
  .r-dot.UP { background: var(--green); box-shadow: 0 0 6px rgba(0,210,133,0.35); }
  .r-dot.DOWN { background: var(--red); box-shadow: 0 0 6px rgba(255,71,87,0.35); }
  .results-summary {
    display: flex; flex-direction: column; gap: 8px; flex-shrink: 0;
  }
  .res-pill {
    min-width: 72px; height: 36px; border-radius: 7px; padding: 0 10px;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 13px; font-weight: 900; color: #fff;
  }
  .res-pill.up { background: rgba(0,210,133,0.22); border: 1px solid rgba(0,210,133,0.45); color: var(--green); }
  .res-pill.down { background: rgba(255,71,87,0.22); border: 1px solid rgba(255,71,87,0.45); color: var(--red); }

  /* CONTROLS */
  .controls {
    background: var(--bg-panel); border-top: 1px solid var(--border);
    padding: 8px 12px 14px; display: flex; flex-direction: column; gap: 8px; flex-shrink: 0;
  }
  .profit-bar { text-align: center; font-size: 14px; font-weight: 800; color: #d8d2f5; }
  .profit-bar .pct { color: #ff4757; margin: 0 5px; }
  .profit-bar .val { color: #f472b6; }

  .amt-row { display: flex; align-items: center; gap: 8px; }
  .step-btn {
    width: 54px; height: 44px; border-radius: 8px;
    background: #231d47; border: 1px solid rgba(255,255,255,0.14);
    color: #fff; font-size: 24px; font-weight: 700; cursor: pointer; flex-shrink: 0;
  }
  .amt-input {
    flex: 1; height: 44px; border-radius: 8px; border: none;
    background: #f8fafc; color: #0f172a; font-size: 16px; font-weight: 900;
    padding: 0 14px; outline: none; min-width: 0;
  }

  .btn-row { display: grid; grid-template-columns: 1fr 1.08fr 1fr; gap: 8px; }
  .btn-sell, .btn-buy {
    height: 50px; border: none; border-radius: 9px; color: #fff;
    font-size: 15px; font-weight: 900; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 6px;
  }
  .btn-sell { background: linear-gradient(180deg, #ff5464, #e03447); }
  .btn-buy { background: linear-gradient(180deg, #16db93, #05b374); }
  .btn-sell:disabled, .btn-buy:disabled { opacity: 0.45; cursor: not-allowed; }
  .wait-pill {
    height: 50px; border-radius: 9px; background: #231d47;
    border: 1px solid rgba(255,255,255,0.14);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    line-height: 1.15;
  }
  .wait-lbl { font-size: 11px; font-weight: 700; color: #e2dcfb; }
  .wait-sec { font-size: 15px; font-weight: 900; color: #fff; }

  /* SECONDARY VIEWS */
  .sub-page { padding: 14px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 10px; }
  .card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px; padding: 14px; }
  .hist-item {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 10px;
    padding: 11px 12px; display: flex; justify-content: space-between; align-items: center; font-size: 13px;
  }

  /* POPUP & TOAST */
  .popup-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.52); display: none; align-items: center; justify-content: center; z-index: 100; }
  .popup-overlay.show { display: flex; }
  .popup-card { width: 290px; background: #161230; border: 2px solid var(--green); border-radius: 12px; padding: 20px; text-align: center; }
  .toast {
    position: fixed; top: 68px; left: 50%; transform: translateX(-50%);
    background: #231d47; border: 1px solid #7c3aed; color: #fff;
    padding: 7px 14px; border-radius: 18px; font-size: 12px; font-weight: 800;
    z-index: 120; display: none;
  }
  .toast.show { display: block; }
</style>
</head>
<body>
<div class="app">
  <!-- HEADER -->
  <div class="header">
    <div class="header-left">
      <button class="menu-btn" onclick="toggleDrawer(true)">☰</button>
      <div class="prize-pill">
        <span class="prize-icon">🎁</span>
        <div class="prize-txt">
          <span class="prize-lbl">Prize Pool</span>
          <span class="prize-val" id="prizePool">$32.95k</span>
        </div>
      </div>
    </div>
    <div class="header-right">
      <div class="acc-box" onclick="switchView('history')">
        <div>
          <div class="acc-lbl">Tài khoản Thực</div>
          <div class="acc-val" id="userBalance">0đ</div>
        </div>
        <span class="acc-chev">⌄</span>
      </div>
      <button class="bell-btn" onclick="closeApp()" title="Đóng">🔔</button>
    </div>
  </div>

  <!-- DRAWER -->
  <div class="drawer-overlay" id="drawerOverlay" onclick="toggleDrawer(false)"></div>
  <div class="drawer" id="drawer">
    <div style="font-weight:900;font-size:16px;color:#38bdf8;padding:4px 8px 12px;border-bottom:1px solid var(--border);margin-bottom:6px;">📈 BTC/USD BO</div>
    <button class="nav-btn active" id="nav-trade" onclick="switchView('trade')">Giao dịch</button>
    <button class="nav-btn" id="nav-stats" onclick="switchView('stats')">Thống kê</button>
    <button class="nav-btn" id="nav-history" onclick="switchView('history')">Lịch sử giao dịch</button>
    <button class="nav-btn" onclick="closeApp()" style="margin-top:auto;color:#ff5c77;">Thoát về Bot</button>
  </div>

  <!-- BODY -->
  <div class="body-wrap">
    <!-- TRADE -->
    <div class="view active" id="view-trade">
      <div class="chart-wrap">
        <div class="world-bg"></div>
        <div class="pair-tag">
          <span class="btc-ico">₿</span>
          <span>BTC/USD</span>
        </div>
        <div class="pct-bot" id="pctDown">57.5%</div>
        <canvas id="candleChart"></canvas>
      </div>

      <div class="subtabs">
        <button class="subtab active" id="tabInd" onclick="switchSubTab('ind')">Indicators</button>
        <button class="subtab" id="tabRes" onclick="switchSubTab('res')">Last Results</button>
      </div>

      <div class="panel-box" id="panelInd">
        <div class="gauges-grid">
          <div class="gauge-card">
            <div class="gauge-lbl">Oscillators <span class="q-dot">?</span></div>
            <div class="arc"><div class="needle" id="nOsc"></div></div>
            <div class="gauge-state" id="sOsc" style="color:var(--green);">BUY</div>
          </div>
          <div class="gauge-card">
            <div class="gauge-lbl">Summary <span class="q-dot">?</span></div>
            <div class="arc"><div class="needle" id="nSum"></div></div>
            <div class="gauge-state" id="sSum" style="color:var(--green);">BUY</div>
          </div>
          <div class="gauge-card">
            <div class="gauge-lbl">Moving Averages <span class="q-dot">?</span></div>
            <div class="arc"><div class="needle" id="nMa"></div></div>
            <div class="gauge-state" id="sMa" style="color:var(--red);">SELL</div>
          </div>
        </div>
      </div>

      <div class="panel-box" id="panelRes" style="display:none;">
        <div class="results-wrap">
          <div class="results-dots" id="resultsDots"></div>
          <div class="results-summary">
            <div class="res-pill up"><span>↗</span><span id="sumUp">0</span></div>
            <div class="res-pill down"><span>↘</span><span id="sumDown">0</span></div>
          </div>
        </div>
      </div>

      <div class="controls">
        <div class="profit-bar">
          Lợi nhuận <span class="pct" id="payoutRateText">95%</span>
          <span class="val" id="estPayout">+19,500đ</span>
        </div>
        <div class="amt-row">
          <button class="step-btn" onclick="stepBet(-10000)">−</button>
          <input class="amt-input" id="betInput" type="number" value="10000" min="10000" step="10000" oninput="updateEstPayout()">
          <button class="step-btn" onclick="stepBet(10000)">+</button>
        </div>
        <div class="btn-row">
          <button class="btn-sell" id="btnSell" onclick="placeOrder('DOWN')">BÁN ↘</button>
          <div class="wait-pill">
            <span class="wait-lbl" id="waitLbl">Chờ Kết Quả</span>
            <span class="wait-sec" id="waitSec">29s</span>
          </div>
          <button class="btn-buy" id="btnBuy" onclick="placeOrder('UP')">MUA ↗</button>
        </div>
      </div>
    </div>

    <!-- STATS -->
    <div class="view" id="view-stats">
      <div class="sub-page">
        <div class="card">
          <div style="font-weight:800;margin-bottom:8px;">📊 Thống kê giao dịch</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">
            <div><div style="color:var(--muted);font-size:11px;">Thắng</div><b id="stWins" style="color:var(--green);font-size:18px;">0</b></div>
            <div><div style="color:var(--muted);font-size:11px;">Thua</div><b id="stLoses" style="color:var(--red);font-size:18px;">0</b></div>
            <div><div style="color:var(--muted);font-size:11px;">Lợi nhuận</div><b id="stNet" style="font-size:18px;">0đ</b></div>
          </div>
        </div>
      </div>
    </div>

    <!-- HISTORY -->
    <div class="view" id="view-history">
      <div class="sub-page" id="histList"></div>
    </div>
  </div>
</div>

<!-- POPUP -->
<div class="popup-overlay" id="resultPopup" onclick="closePopup()">
  <div class="popup-card" onclick="event.stopPropagation()">
    <div style="font-weight:900;color:#38bdf8;margin-bottom:6px;">BTC/USD</div>
    <div style="font-size:16px;font-weight:800;" id="popupTitle">Xin chúc mừng</div>
    <div style="font-size:24px;font-weight:900;color:var(--green);margin-top:6px;" id="popupAmount">+0đ</div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script>
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) { tg.ready(); tg.expand(); if (tg.disableVerticalSwipes) tg.disableVerticalSwipes(); }
  const params = new URLSearchParams(window.location.search);
  const UID = params.get("uid") || "guest_demo";
  const INIT_DATA = tg ? tg.initData : "";

  let state = {
    balance: 0, payoutRate: 1.95, roundId: 0, phase: "WAIT", timeLeft: 29,
    currentPrice: 48773.85, candles: [], history: [], openOrders: [], myOrders: [],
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
  function toggleDrawer(show) {
    document.getElementById("drawer").classList.toggle("show", show);
    document.getElementById("drawerOverlay").classList.toggle("show", show);
  }
  function switchView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-" + name).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    const nb = document.getElementById("nav-" + name);
    if (nb) nb.classList.add("active");
    toggleDrawer(false);
    if (name === "trade") resizeCanvas();
    if (name === "stats") renderStats();
    if (name === "history") renderHistory();
  }
  function switchSubTab(tab) {
    const isInd = tab === "ind";
    document.getElementById("tabInd").classList.toggle("active", isInd);
    document.getElementById("tabRes").classList.toggle("active", !isInd);
    document.getElementById("panelInd").style.display = isInd ? "flex" : "none";
    document.getElementById("panelRes").style.display = isInd ? "none" : "block";
  }
  function getBetVal() { return Math.max(0, parseInt(document.getElementById("betInput").value, 10) || 0); }
  function stepBet(d) {
    document.getElementById("betInput").value = Math.max(10000, getBetVal() + d);
    updateEstPayout();
  }
  function updateEstPayout() {
    const amt = getBetVal();
    const rate = state.payoutRate || 1.95;
    document.getElementById("payoutRateText").textContent = Math.round((rate - 1) * 100) + "%";
    document.getElementById("estPayout").textContent = "+" + fmt(Math.floor(amt * rate));
  }
  function closePopup() { document.getElementById("resultPopup").classList.remove("show"); }
  function showResultPopup(isWin, amt) {
    document.getElementById("popupTitle").textContent = isWin ? "Xin chúc mừng" : "Rất tiếc!";
    const el = document.getElementById("popupAmount");
    el.textContent = (isWin ? "+" : "-") + fmt(amt);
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
        showToast((side === "UP" ? "🟢 MUA " : "🔴 BÁN ") + fmt(amount) + " thành công!");
        await syncState();
      } else showToast("⚠️ " + (data.error || "Không thể đặt lệnh"));
    } catch (e) { showToast("⚠️ Lỗi kết nối máy chủ"); }
    finally { updateUI(); }
  }

  function renderStats() {
    document.getElementById("stWins").textContent = state.stats.wins || 0;
    document.getElementById("stLoses").textContent = state.stats.loses || 0;
    document.getElementById("stNet").textContent = (state.stats.netProfit >= 0 ? "+" : "") + fmt(state.stats.netProfit || 0);
  }
  function renderHistory() {
    const el = document.getElementById("histList");
    const items = [...state.openOrders, ...state.myOrders];
    if (!items.length) { el.innerHTML = '<div class="card" style="text-align:center;color:var(--muted);">Chưa có lệnh nào</div>'; return; }
    el.innerHTML = items.map(o => {
      const col = o.status === "WIN" ? "var(--green)" : o.status === "LOSE" ? "var(--red)" : "#f5b942";
      const txt = o.status === "WIN" ? "+" + fmt(o.payout) : o.status === "LOSE" ? "-" + fmt(o.amount) : "Đang mở...";
      return '<div class="hist-item"><b>BTC/USD ' + (o.side === "UP" ? "↗ MUA" : "↘ BÁN") + '</b><span>' + fmt(o.amount) + '</span><b style="color:' + col + '">' + txt + '</b></div>';
    }).join("");
  }

  function setGauge(needleId, stateId, score) {
    const clamped = Math.max(-1, Math.min(1, score));
    const deg = clamped * 68;
    const needle = document.getElementById(needleId);
    const label = document.getElementById(stateId);
    if (needle) needle.style.transform = "translateX(-50%) rotate(" + deg + "deg)";
    if (!label) return;
    if (clamped >= 0.65) { label.textContent = "STRONG BUY"; label.style.color = "var(--green)"; }
    else if (clamped >= 0.15) { label.textContent = "BUY"; label.style.color = "var(--green)"; }
    else if (clamped <= -0.65) { label.textContent = "STRONG SELL"; label.style.color = "var(--red)"; }
    else if (clamped <= -0.15) { label.textContent = "SELL"; label.style.color = "var(--red)"; }
    else { label.textContent = "NEUTRAL"; label.style.color = "#d8d2f5"; }
  }

  function updateUI() {
    document.getElementById("userBalance").textContent = fmt(state.balance);
    const isBet = state.phase === "BET";
    document.getElementById("waitLbl").textContent = isBet ? "Hãy đặt lệnh" : "Chờ Kết Quả";
    document.getElementById("waitSec").textContent = state.timeLeft + "s";
    document.getElementById("btnBuy").disabled = !isBet;
    document.getElementById("btnSell").disabled = !isBet;
    updateEstPayout();

    const hist = state.history.slice(-30);
    let ups = 0, downs = 0;
    hist.forEach(h => { if (h === "UP") ups++; else downs++; });
    const total = Math.max(1, ups + downs);
    const downPct = ((downs / total) * 100).toFixed(1);
    document.getElementById("pctDown").textContent = downPct + "%";

    const dots = [];
    for (let i = 0; i < 30; i++) {
      const h = hist[i] || "";
      dots.push('<div class="r-dot ' + h + '"></div>');
    }
    document.getElementById("resultsDots").innerHTML = dots.join("");
    document.getElementById("sumUp").textContent = ups;
    document.getElementById("sumDown").textContent = downs;

    const mom = (ups - downs) / total;
    setGauge("nOsc", "sOsc", mom * 0.9);
    setGauge("nSum", "sSum", mom * 0.65);
    setGauge("nMa", "sMa", -mom * 0.85);
    drawChart();
  }

  const canvas = document.getElementById("candleChart");
  const ctx = canvas.getContext("2d");
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(280, rect.width * dpr);
    canvas.height = Math.max(180, rect.height * dpr);
    drawChart();
  }
  window.addEventListener("resize", resizeCanvas);

  function drawChart() {
    const w = canvas.width, h = canvas.height, dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, w, h);
    const candles = state.candles;
    if (!candles || !candles.length) return;

    const padRight = 68 * dpr, padTop = 22 * dpr, padBottom = 26 * dpr;
    const cwArea = w - padRight, chArea = h - padTop - padBottom;
    let minP = Infinity, maxP = -Infinity;
    candles.forEach(c => { if (c.l < minP) minP = c.l; if (c.h > maxP) maxP = c.h; });
    const span = Math.max(12, maxP - minP);
    minP -= span * 0.1; maxP += span * 0.1;
    const yOf = p => padTop + chArea - ((p - minP) / (maxP - minP)) * chArea;

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#c4bddf";
    ctx.font = (10.5 * dpr) + "px sans-serif";
    for (let i = 0; i <= 5; i++) {
      const p = minP + (i / 5) * (maxP - minP);
      const y = yOf(p);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cwArea, y); ctx.stroke();
      ctx.fillText(p.toFixed(0), cwArea + 7 * dpr, y + 3.5 * dpr);
    }

    const step = cwArea / Math.max(14, candles.length);
    const bw = Math.max(6, step * 0.54);
    const pinkPts = [], tealPts = [];

    candles.forEach((c, i) => {
      const x = i * step + step / 2;
      const isUp = c.c >= c.o;
      const col = isUp ? "#00d285" : "#ff4757";
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = Math.max(1.4, dpr);

      ctx.beginPath(); ctx.moveTo(x, yOf(c.h)); ctx.lineTo(x, yOf(c.l)); ctx.stroke();
      const top = yOf(Math.max(c.o, c.c));
      const bot = yOf(Math.min(c.o, c.c));
      ctx.fillRect(x - bw / 2, top, bw, Math.max(3, bot - top));

      if (i % 4 === 0) {
        const minLabel = (36 + Math.floor(i / 2)) + ":00";
        ctx.fillStyle = "#9892bc";
        ctx.fillText(minLabel, x - 14 * dpr, h - 6 * dpr);
      }

      const prevP = pinkPts.length ? pinkPts[pinkPts.length - 1].y : yOf(c.c);
      const prevT = tealPts.length ? tealPts[tealPts.length - 1].y : yOf((c.o + c.c) / 2);
      pinkPts.push({ x, y: prevP * 0.45 + yOf(c.c) * 0.55 });
      tealPts.push({ x, y: prevT * 0.78 + yOf((c.o + c.c) / 2) * 0.22 });
    });

    const strokeLine = (pts, color) => {
      ctx.strokeStyle = color; ctx.lineWidth = 2 * dpr; ctx.beginPath();
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();
    };
    strokeLine(tealPts, "#14b8a6");
    strokeLine(pinkPts, "#e84393");

    const curY = yOf(state.currentPrice);
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.moveTo(0, curY); ctx.lineTo(cwArea, curY); ctx.stroke(); ctx.restore();

    ctx.fillStyle = "#12948a";
    ctx.fillRect(cwArea + 2, curY - 19 * dpr, padRight - 4, 18 * dpr);
    ctx.fillStyle = "#fff"; ctx.font = "bold " + (10 * dpr) + "px sans-serif";
    ctx.fillText(Number(state.currentPrice).toFixed(2), cwArea + 5 * dpr, curY - 6 * dpr);

    ctx.fillStyle = "#1e7e9c";
    ctx.fillRect(cwArea + 2, curY + 1 * dpr, padRight - 4, 18 * dpr);
    ctx.fillStyle = "#fff"; ctx.font = "bold " + (10 * dpr) + "px sans-serif";
    const secStr = String(state.timeLeft || 0).padStart(2, "0");
    ctx.fillText("00:" + secStr, cwArea + 12 * dpr, curY + 14 * dpr);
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
  let price = 48790 + Math.sin(roundId * 0.3) * 35;
  for (let i = 0; i < 20; i++) {
    const seed = Math.sin((roundId - 20 + i) * 12.9898) * 43758.5453;
    const rnd = seed - Math.floor(seed);
    const delta = (rnd - 0.51) * 34;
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
    for (let r = currentRoundId - 30; r < currentRoundId; r++) {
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
  const liveDelta = Math.sin(nowSec * 0.9) * 14 + (getRoundResult(roundId) === "UP" ? 7 : -7);
  const lastC = candles[candles.length - 1];
  const currentPrice = Number((lastC.c + (phase === "WAIT" ? liveDelta : Math.sin(nowSec) * 5)).toFixed(2));
  candles.push({
    o: lastC.c,
    c: currentPrice,
    h: Math.max(lastC.c, currentPrice) + 5,
    l: Math.min(lastC.c, currentPrice) - 5,
  });

  const { orders, stats } = await getBoUserData(uid, env);
  let balance = await getUserBalance(uid, config, env);
  let settledEvent = null;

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
