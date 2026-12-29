// =========================================================================
// MODULE GAME GIAO DỊCH BO (WINDEFI / BTC-USD) - ĐỒNG BỘ TIỀN VỚI INDEX.JS
// =========================================================================

export const BO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>WINDEFI - BTC/USD Binary Options</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root {
    --bg-main: #0b0e18;
    --bg-card: #131826;
    --bg-panel: #1a2033;
    --green: #00d285;
    --green-dark: #009e63;
    --red: #ff3b5c;
    --red-dark: #c92440;
    --blue: #2f55ff;
    --text-main: #ffffff;
    --text-muted: #8b95b0;
    --border: #232b42;
    --gold: #f7931a;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; user-select: none; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: var(--bg-main);
    color: var(--text-main);
    height: 100vh;
    width: 100vw;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  /* HEADER */
  .header {
    height: 56px;
    background: #141928;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    flex-shrink: 0;
    z-index: 20;
  }
  .header-left { display: flex; align-items: center; gap: 10px; }
  .menu-btn {
    background: none; border: none; color: #fff; font-size: 22px; cursor: pointer;
    width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;
    border-radius: 8px;
  }
  .menu-btn:active { background: rgba(255,255,255,0.08); }
  .prize-pool {
    background: linear-gradient(135deg, #2d1b4e, #1a1f36);
    border: 1px solid #593399;
    border-radius: 10px;
    padding: 3px 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .prize-icon { font-size: 18px; }
  .prize-info { display: flex; flex-direction: column; line-height: 1.1; }
  .prize-label { font-size: 9px; color: #c7b8ea; }
  .prize-val { font-size: 12px; font-weight: 800; color: #ff5ca8; }

  .balance-box {
    background: #232a3f;
    border: 1px solid #353f5e;
    border-radius: 10px;
    padding: 4px 10px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    line-height: 1.15;
    min-width: 112px;
  }
  .bal-label { font-size: 9px; color: var(--text-muted); }
  .bal-val { font-size: 13px; font-weight: 800; color: #fff; }

  .close-btn {
    background: rgba(255,59,92,0.15);
    border: 1px solid rgba(255,59,92,0.4);
    color: #ff5c77;
    width: 32px; height: 32px;
    border-radius: 50%;
    font-size: 16px; font-weight: bold;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    margin-left: 6px;
  }

  /* SIDEBAR DRAWER */
  .drawer-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 50;
    display: none;
  }
  .drawer-overlay.active { display: block; }
  .drawer {
    position: fixed; top: 0; left: 0; bottom: 0; width: 240px;
    background: #131826; border-right: 1px solid var(--border);
    z-index: 60; padding: 18px 12px;
    transform: translateX(-100%); transition: transform 0.22s ease;
    display: flex; flex-direction: column; gap: 8px;
  }
  .drawer.active { transform: translateX(0); }
  .drawer-brand {
    font-size: 18px; font-weight: 900; color: #ff6a3d;
    letter-spacing: 1px; padding: 6px 10px 14px; border-bottom: 1px solid var(--border);
    margin-bottom: 6px;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 14px; border-radius: 10px;
    color: #b4bed6; font-size: 14px; font-weight: 600;
    cursor: pointer; border: none; background: transparent; text-align: left;
  }
  .nav-item.active, .nav-item:active { background: #1f273d; color: #fff; }
  .nav-item.active { border-left: 3px solid var(--red); }

  /* MAIN VIEWS */
  .views-wrap { flex: 1; position: relative; overflow: hidden; }
  .view {
    position: absolute; inset: 0;
    display: none; flex-direction: column;
    overflow-y: auto;
  }
  .view.active { display: flex; }

  /* TRADE VIEW */
  .pair-bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 8px 12px 4px;
    flex-shrink: 0;
  }
  .pair-badge {
    background: #1a2135; border: 1px solid var(--border);
    border-radius: 8px; padding: 5px 10px;
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 700;
  }
  .btc-icon {
    width: 18px; height: 18px; border-radius: 50%;
    background: var(--gold); color: #fff;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 900;
  }
  .phase-pill {
    font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px;
    display: flex; align-items: center; gap: 6px;
  }
  .phase-pill.bet { background: rgba(0,210,133,0.16); color: var(--green); border: 1px solid rgba(0,210,133,0.4); }
  .phase-pill.wait { background: rgba(255,59,92,0.16); color: var(--red); border: 1px solid rgba(255,59,92,0.4); }

  .chart-wrap {
    flex: 1; min-height: 210px; position: relative; padding: 0 4px;
  }
  canvas#candleChart { width: 100%; height: 100%; display: block; }

  /* SENTIMENT BAR */
  .sentiment-wrap {
    display: flex; align-items: center; gap: 6px; padding: 2px 12px 4px;
    font-size: 10px; font-weight: 700; flex-shrink: 0;
  }
  .sent-bar { flex: 1; height: 5px; background: var(--red); border-radius: 4px; overflow: hidden; }
  .sent-fill { height: 100%; background: var(--green); transition: width 0.5s; }

  /* TABS: INDICATORS / LAST RESULTS */
  .tabs-bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 4px 12px; border-top: 1px solid var(--border);
    flex-shrink: 0;
  }
  .tabs-left { display: flex; gap: 16px; }
  .tab-btn {
    background: none; border: none; color: var(--text-muted);
    font-size: 12px; font-weight: 700; padding: 4px 0; cursor: pointer;
    border-bottom: 2px solid transparent;
  }
  .tab-btn.active { color: #fff; border-bottom-color: var(--red); }
  .tabs-stats { display: flex; gap: 10px; font-size: 11px; font-weight: 700; }
  .stat-up { color: var(--green); }
  .stat-down { color: var(--red); }

  .tab-panel { height: 82px; padding: 6px 12px; flex-shrink: 0; overflow: hidden; }
  .results-grid {
    display: grid;
    grid-template-columns: repeat(15, 1fr);
    gap: 5px;
    height: 100%;
    align-content: center;
  }
  .dot {
    width: 14px; height: 14px; border-radius: 50%; margin: 0 auto;
    background: #232b42;
  }
  .dot.UP { background: var(--green); box-shadow: 0 0 6px rgba(0,210,133,0.4); }
  .dot.DOWN { background: var(--red); box-shadow: 0 0 6px rgba(255,59,92,0.4); }

  .gauges-row {
    display: flex; justify-content: space-around; align-items: center; height: 100%;
  }
  .gauge-box { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .gauge-title { font-size: 10px; color: var(--text-muted); }
  .gauge-arc {
    width: 72px; height: 36px; border-radius: 72px 72px 0 0;
    border: 6px solid #262e45; border-bottom: none;
    position: relative; overflow: hidden;
    background: linear-gradient(90deg, rgba(255,59,92,0.25), rgba(255,200,0,0.15), rgba(0,210,133,0.25));
  }
  .gauge-needle {
    position: absolute; bottom: 0; left: 50%;
    width: 2px; height: 30px; background: #fff;
    transform-origin: bottom center;
    transition: transform 0.6s ease;
  }
  .gauge-val { font-size: 10px; font-weight: 800; letter-spacing: 0.4px; }

  /* BET CONTROLS */
  .controls {
    background: #141928;
    border-top: 1px solid var(--border);
    padding: 8px 12px 12px;
    flex-shrink: 0;
  }
  .profit-line {
    text-align: center; font-size: 12px; color: var(--text-muted); margin-bottom: 6px;
  }
  .profit-line .rate { color: var(--red); font-weight: 800; margin: 0 4px; }
  .profit-line .payout { color: var(--green); font-weight: 800; }

  .amount-row {
    display: flex; align-items: center; gap: 8px; margin-bottom: 6px;
  }
  .amt-btn {
    width: 44px; height: 38px; border-radius: 8px;
    background: #232a3f; border: 1px solid #353f5e;
    color: #fff; font-size: 20px; font-weight: bold; cursor: pointer;
  }
  .amt-btn:active { background: #313b57; }
  .amt-input {
    flex: 1; height: 38px; border-radius: 8px;
    background: #6c7280; border: none; color: #fff;
    font-size: 16px; font-weight: 800; text-align: center;
    outline: none;
  }
  .quick-amts {
    display: flex; gap: 6px; margin-bottom: 8px;
  }
  .q-btn {
    flex: 1; padding: 5px 0; border-radius: 6px;
    background: #1e2538; border: 1px solid #2e3854;
    color: #d0d7eb; font-size: 11px; font-weight: 700; cursor: pointer;
  }
  .q-btn:active { background: var(--blue); border-color: var(--blue); }

  .action-row {
    display: flex; align-items: center; gap: 8px;
  }
  .trade-btn {
    flex: 1; height: 48px; border: none; border-radius: 10px;
    color: #fff; font-size: 16px; font-weight: 800;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;
    transition: transform 0.1s, opacity 0.2s;
  }
  .trade-btn:active { transform: scale(0.97); }
  .trade-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-sell { background: linear-gradient(180deg, #ff4765, #d42644); }
  .btn-buy { background: linear-gradient(180deg, #00e08e, #00a86b); }
  .timer-center {
    width: 92px; height: 48px; border-radius: 10px;
    background: #1c2336; border: 1px solid var(--border);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    line-height: 1.15;
  }
  .t-label { font-size: 10px; color: var(--text-muted); font-weight: 600; }
  .t-sec { font-size: 15px; font-weight: 900; color: #fff; }

  /* STATS VIEW */
  .stats-page { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
  .stats-card {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
    padding: 20px 16px; display: flex; flex-direction: column; align-items: center; gap: 12px;
  }
  .donut-wrap {
    width: 150px; height: 150px; border-radius: 50%;
    border: 14px solid var(--blue);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .donut-label { font-size: 12px; color: #fff; margin-bottom: 4px; }
  .donut-val { font-size: 26px; font-weight: 900; }
  .legend-list { width: 100%; max-width: 240px; display: flex; flex-direction: column; gap: 8px; }
  .legend-item { display: flex; align-items: center; justify-content: space-between; font-size: 14px; }
  .l-left { display: flex; align-items: center; gap: 8px; }
  .l-ring { width: 14px; height: 14px; border-radius: 50%; border: 2px solid; }
  .l-ring.win { border-color: var(--blue); }
  .l-ring.draw { border-color: #8b95b0; }
  .l-ring.lose { border-color: var(--red); }
  .big-stat-label { font-size: 12px; color: var(--text-muted); }
  .big-stat-val { font-size: 22px; font-weight: 900; }

  .banner-card {
    border-radius: 14px; padding: 20px;
    display: flex; align-items: center; gap: 16px;
  }
  .banner-card.net { background: linear-gradient(135deg, #ef3423, #d62417); }
  .banner-card.rev { background: linear-gradient(135deg, #10c98f, #0aa575); }
  .banner-icon { font-size: 36px; opacity: 0.9; }
  .banner-title { font-size: 14px; color: rgba(255,255,255,0.9); }
  .banner-val { font-size: 24px; font-weight: 900; }

  /* HISTORY VIEW */
  .hist-page { padding: 14px; display: flex; flex-direction: column; gap: 12px; }
  .hist-header { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 800; }
  .hist-tabs { display: flex; gap: 10px; }
  .h-tab {
    flex: 1; padding: 10px; border-radius: 8px; border: none;
    background: #1d2438; color: #fff; font-size: 13px; font-weight: 700; cursor: pointer;
  }
  .h-tab.active { background: #e32322; }
  .hist-list { display: flex; flex-direction: column; gap: 10px; }
  .hist-item {
    background: #141a2b; border: 1px solid var(--border); border-radius: 12px;
    padding: 12px 14px; display: flex; align-items: center; justify-content: space-between;
  }
  .hi-left { display: flex; flex-direction: column; gap: 6px; }
  .hi-pair { font-size: 14px; font-weight: 800; }
  .hi-dir {
    width: 24px; height: 24px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: bold;
  }
  .hi-dir.UP { background: var(--green); color: #fff; }
  .hi-dir.DOWN { background: var(--red); color: #fff; }
  .hi-time { font-size: 11px; color: var(--text-muted); }
  .hi-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
  .hi-amt { font-size: 14px; font-weight: 800; }
  .hi-res { font-size: 14px; font-weight: 800; }
  .hi-res.WIN { color: var(--green); }
  .hi-res.LOSE { color: var(--red); }
  .hi-res.PENDING { color: #f5b942; }

  /* WIN / LOSE POPUP */
  .popup-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.45);
    display: none; align-items: center; justify-content: center; z-index: 100;
  }
  .popup-overlay.show { display: flex; }
  .win-modal {
    width: 82%; max-width: 320px;
    background: #13161f;
    border: 2px solid #ff5a26;
    border-radius: 14px;
    padding: 26px 18px 22px;
    text-align: center;
    position: relative;
    box-shadow: 0 0 30px rgba(255, 90, 38, 0.35);
    animation: popIn 0.25s ease;
  }
  @keyframes popIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .win-logo {
    display: inline-block; background: #1e1c24; border: 1px solid #ff5a26;
    border-radius: 8px; padding: 5px 14px; font-size: 15px; font-weight: 900;
    color: #ff6a3d; letter-spacing: 1px; margin-bottom: 14px;
  }
  .win-close {
    position: absolute; top: -14px; right: -10px;
    background: none; border: none; color: #fff; font-size: 24px; font-weight: bold; cursor: pointer;
  }
  .win-title { font-size: 20px; font-weight: 800; margin-bottom: 8px; }
  .win-amount { font-size: 28px; font-weight: 900; color: var(--green); }
  .win-amount.lose { color: var(--red); }

  .toast {
    position: fixed; top: 68px; left: 50%; transform: translateX(-50%);
    background: rgba(20, 26, 43, 0.96); border: 1px solid var(--border);
    padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 700;
    z-index: 90; display: none; white-space: nowrap;
  }
  .toast.show { display: block; }
</style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <div class="header-left">
      <button class="menu-btn" onclick="toggleDrawer(true)">☰</button>
      <div class="prize-pool">
        <span class="prize-icon">🎁</span>
        <div class="prize-info">
          <span class="prize-label">Prize Pool</span>
          <span class="prize-val" id="prizePool">$27.64k</span>
        </div>
      </div>
    </div>
    <div style="display:flex;align-items:center;">
      <div class="balance-box">
        <span class="bal-label">Tài khoản Thực</span>
        <span class="bal-val" id="userBalance">0đ</span>
      </div>
      <button class="close-btn" onclick="closeApp()" title="Đóng">✕</button>
    </div>
  </div>

  <!-- DRAWER MENU -->
  <div class="drawer-overlay" id="drawerOverlay" onclick="toggleDrawer(false)"></div>
  <div class="drawer" id="drawer">
    <div class="drawer-brand">🚀 WINDEFI BO</div>
    <button class="nav-item active" id="nav-trade" onclick="switchView('trade')">📈 Giao dịch BTC/USD</button>
    <button class="nav-item" id="nav-stats" onclick="switchView('stats')">📊 Thống kê lợi nhuận</button>
    <button class="nav-item" id="nav-history" onclick="switchView('history')">📜 Lịch sử giao dịch</button>
    <button class="nav-item" onclick="closeApp()" style="margin-top:auto;color:#ff5c77;">🚪 Thoát về Bot</button>
  </div>

  <!-- MAIN VIEWS -->
  <div class="views-wrap">

    <!-- 1. TRADE VIEW -->
    <div class="view active" id="view-trade">
      <div class="pair-bar">
        <div class="pair-badge">
          <span class="btc-icon">₿</span>
          <span>BTC/USD</span>
          <span id="livePrice" style="color:var(--green);margin-left:4px;">77,800.00</span>
        </div>
        <div class="phase-pill bet" id="phasePill">
          <span id="phaseLabel">Hãy đặt lệnh</span>
          <span id="phaseSec">30s</span>
        </div>
      </div>

      <div class="chart-wrap">
        <canvas id="candleChart"></canvas>
      </div>

      <div class="sentiment-wrap">
        <span id="pctSell" style="color:var(--red);">48%</span>
        <div class="sent-bar"><div class="sent-fill" id="sentFill" style="width:52%;"></div></div>
        <span id="pctBuy" style="color:var(--green);">52%</span>
      </div>

      <div class="tabs-bar">
        <div class="tabs-left">
          <button class="tab-btn active" id="tabBtnResults" onclick="switchSubTab('results')">Last Results</button>
          <button class="tab-btn" id="tabBtnIndicators" onclick="switchSubTab('indicators')">Indicators</button>
        </div>
        <div class="tabs-stats">
          <span class="stat-up">↗ <span id="countUp">0</span></span>
          <span class="stat-down">↘ <span id="countDown">0</span></span>
        </div>
      </div>

      <div class="tab-panel" id="panelResults">
        <div class="results-grid" id="resultsGrid"></div>
      </div>

      <div class="tab-panel" id="panelIndicators" style="display:none;">
        <div class="gauges-row">
          <div class="gauge-box">
            <span class="gauge-title">Oscillators</span>
            <div class="gauge-arc"><div class="gauge-needle" id="needleOsc"></div></div>
            <span class="gauge-val" id="txtOsc">NEUTRAL</span>
          </div>
          <div class="gauge-box">
            <span class="gauge-title">Summary</span>
            <div class="gauge-arc"><div class="gauge-needle" id="needleSum"></div></div>
            <span class="gauge-val" id="txtSum" style="color:var(--red);">SELL</span>
          </div>
          <div class="gauge-box">
            <span class="gauge-title">Moving Averages</span>
            <div class="gauge-arc"><div class="gauge-needle" id="needleMa"></div></div>
            <span class="gauge-val" id="txtMa" style="color:var(--green);">BUY</span>
          </div>
        </div>
      </div>

      <div class="controls">
        <div class="profit-line">
          Lợi nhuận <span class="rate" id="payoutRateText">95%</span>
          <span class="payout" id="estPayout">+19,500đ</span>
        </div>
        <div class="amount-row">
          <button class="amt-btn" onclick="changeBet(-10000)">−</button>
          <input class="amt-input" id="betInput" type="number" value="10000" min="10000" step="10000" oninput="updateEstPayout()">
          <button class="amt-btn" onclick="changeBet(10000)">+</button>
        </div>
        <div class="quick-amts">
          <button class="q-btn" onclick="setBet(10000)">10K</button>
          <button class="q-btn" onclick="setBet(50000)">50K</button>
          <button class="q-btn" onclick="setBet(100000)">100K</button>
          <button class="q-btn" onclick="setBet(500000)">500K</button>
          <button class="q-btn" onclick="setBetAll()">ALL</button>
        </div>
        <div class="action-row">
          <button class="trade-btn btn-sell" id="btnSell" onclick="placeOrder('DOWN')">BÁN ↘</button>
          <div class="timer-center">
            <span class="t-label" id="centerLabel">Đặt lệnh</span>
            <span class="t-sec" id="centerSec">30s</span>
          </div>
          <button class="trade-btn btn-buy" id="btnBuy" onclick="placeOrder('UP')">MUA ↗</button>
        </div>
      </div>
    </div>

    <!-- 2. STATS VIEW -->
    <div class="view" id="view-stats">
      <div class="stats-page">
        <div class="stats-card">
          <div class="donut-wrap">
            <span class="donut-label">Lượt giao dịch</span>
            <span class="donut-val" id="stTotalRounds">0</span>
          </div>
          <div class="legend-list">
            <div class="legend-item"><span class="l-left"><span class="l-ring win"></span>Tổng vòng thắng</span><b id="stWins">0</b></div>
            <div class="legend-item"><span class="l-left"><span class="l-ring draw"></span>Tổng vòng hòa</span><b id="stDraws">0</b></div>
            <div class="legend-item"><span class="l-left"><span class="l-ring lose"></span>Tổng vòng thua</span><b id="stLoses">0</b></div>
          </div>
          <div style="text-align:center;margin-top:6px;">
            <div class="big-stat-label">Tỉ lệ thắng</div>
            <div class="big-stat-val" id="stWinRate">0.00%</div>
          </div>
          <div style="text-align:center;">
            <div class="big-stat-label">Tổng giao dịch</div>
            <div class="big-stat-val" id="stTotalVol">0đ</div>
          </div>
        </div>
        <div class="banner-card net">
          <div class="banner-icon">📊</div>
          <div>
            <div class="banner-title">Lợi nhuận ròng</div>
            <div class="banner-val" id="stNetProfit">0đ</div>
          </div>
        </div>
        <div class="banner-card rev">
          <div class="banner-icon">🌱</div>
          <div>
            <div class="banner-title">Tổng doanh thu</div>
            <div class="banner-val" id="stTotalRev">0đ</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. HISTORY VIEW -->
    <div class="view" id="view-history">
      <div class="hist-page">
        <div class="hist-header">
          <button class="menu-btn" onclick="switchView('trade')">←</button>
          <span>Lịch sử giao dịch</span>
        </div>
        <div class="hist-tabs">
          <button class="h-tab" id="hTabOpen" onclick="switchHistTab('open')">Lệnh Đang Mở</button>
          <button class="h-tab active" id="hTabClosed" onclick="switchHistTab('closed')">Lệnh Đã Khớp</button>
        </div>
        <div class="hist-list" id="histList"></div>
      </div>
    </div>

  </div>

  <!-- RESULT POPUP -->
  <div class="popup-overlay" id="resultPopup" onclick="closePopup()">
    <div class="win-modal" onclick="event.stopPropagation()">
      <button class="win-close" onclick="closePopup()">✕</button>
      <div class="win-logo">WINDEFI</div>
      <div class="win-title" id="popupTitle">Xin chúc mừng</div>
      <div class="win-amount" id="popupAmount">+0đ</div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

<script>
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();
  }

  const params = new URLSearchParams(window.location.search);
  const UID = params.get("uid") || "guest_demo";
  const INIT_DATA = tg ? tg.initData : "";

  let state = {
    balance: 0,
    payoutRate: 1.95,
    roundId: 0,
    phase: "BET",
    timeLeft: 30,
    currentPrice: 77800,
    candles: [],
    history: [],
    myOrders: [],
    openOrders: [],
    stats: { wins: 0, loses: 0, draws: 0, volume: 0, netProfit: 0, revenue: 0 }
  };
  let histTab = "closed";
  let lastSettledRound = 0;

  function fmt(n) {
    return Math.round(Number(n) || 0).toLocaleString("vi-VN") + "đ";
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function closeApp() {
    if (tg && tg.close) tg.close();
    else window.history.back();
  }

  function toggleDrawer(show) {
    document.getElementById("drawer").classList.toggle("active", show);
    document.getElementById("drawerOverlay").classList.toggle("active", show);
  }

  function switchView(name) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.getElementById("view-" + name).classList.add("active");
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    const nb = document.getElementById("nav-" + name);
    if (nb) nb.classList.add("active");
    toggleDrawer(false);
    if (name === "stats") renderStats();
    if (name === "history") renderHistory();
    if (name === "trade") resizeCanvas();
  }

  function switchSubTab(tab) {
    const isRes = tab === "results";
    document.getElementById("tabBtnResults").classList.toggle("active", isRes);
    document.getElementById("tabBtnIndicators").classList.toggle("active", !isRes);
    document.getElementById("panelResults").style.display = isRes ? "block" : "none";
    document.getElementById("panelIndicators").style.display = isRes ? "none" : "block";
  }

  function switchHistTab(tab) {
    histTab = tab;
    document.getElementById("hTabOpen").classList.toggle("active", tab === "open");
    document.getElementById("hTabClosed").classList.toggle("active", tab === "closed");
    renderHistory();
  }

  function getBetVal() {
    return Math.max(0, parseInt(document.getElementById("betInput").value, 10) || 0);
  }
  function setBet(v) {
    document.getElementById("betInput").value = v;
    updateEstPayout();
  }
  function setBetAll() {
    document.getElementById("betInput").value = Math.max(10000, state.balance);
    updateEstPayout();
  }
  function changeBet(delta) {
    const cur = getBetVal();
    setBet(Math.max(10000, cur + delta));
  }
  function updateEstPayout() {
    const amt = getBetVal();
    const rate = state.payoutRate || 1.95;
    document.getElementById("payoutRateText").textContent = Math.round((rate - 1) * 100) + "%";
    document.getElementById("estPayout").textContent = "+" + fmt(Math.floor(amt * rate));
  }

  function closePopup() {
    document.getElementById("resultPopup").classList.remove("show");
  }

  function showResultPopup(isWin, amount) {
    document.getElementById("popupTitle").textContent = isWin ? "Xin chúc mừng" : "Rất tiếc!";
    const amtEl = document.getElementById("popupAmount");
    amtEl.textContent = (isWin ? "+" : "-") + fmt(amount);
    amtEl.classList.toggle("lose", !isWin);
    document.getElementById("resultPopup").classList.add("show");
    clearTimeout(window._popTimer);
    window._popTimer = setTimeout(closePopup, 3800);
  }

  // API SYNC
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
        if (data.settledEvent.totalWin > 0) {
          showResultPopup(true, data.settledEvent.totalWin);
        } else if (data.settledEvent.totalLose > 0) {
          showResultPopup(false, data.settledEvent.totalLose);
        }
      }

      updateUI();
    } catch (e) {}
  }

  async function placeOrder(side) {
    if (state.phase !== "BET") {
      showToast("⏳ Đã hết thời gian đặt lệnh phiên này!");
      return;
    }
    const amount = getBetVal();
    if (amount < 10000) {
      showToast("⚠️ Cược tối thiểu 10.000đ!");
      return;
    }
    if (amount > state.balance) {
      showToast("⚠️ Số dư không đủ!");
      return;
    }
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
      } else {
        showToast("⚠️ " + (data.error || "Không thể đặt lệnh"));
      }
    } catch (e) {
      showToast("⚠️ Lỗi kết nối máy chủ");
    } finally {
      updateUI();
    }
  }

  function updateUI() {
    document.getElementById("userBalance").textContent = fmt(state.balance);
    const priceEl = document.getElementById("livePrice");
    priceEl.textContent = Number(state.currentPrice).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const isBet = state.phase === "BET";
    const pill = document.getElementById("phasePill");
    pill.className = "phase-pill " + (isBet ? "bet" : "wait");
    document.getElementById("phaseLabel").textContent = isBet ? "Hãy đặt lệnh" : "Chờ kết quả";
    document.getElementById("phaseSec").textContent = state.timeLeft + "s";
    document.getElementById("centerLabel").textContent = isBet ? "Đặt lệnh" : "Chờ KQ";
    document.getElementById("centerSec").textContent = state.timeLeft + "s";

    document.getElementById("btnBuy").disabled = !isBet;
    document.getElementById("btnSell").disabled = !isBet;

    updateEstPayout();

    // Results grid
    const grid = document.getElementById("resultsGrid");
    const last60 = state.history.slice(-60);
    let ups = 0, downs = 0;
    grid.innerHTML = last60.map(h => {
      if (h === "UP") ups++; else downs++;
      return '<div class="dot ' + h + '"></div>';
    }).join("");
    document.getElementById("countUp").textContent = ups;
    document.getElementById("countDown").textContent = downs;

    const total = Math.max(1, ups + downs);
    const upPct = Math.round((ups / total) * 100);
    document.getElementById("pctBuy").textContent = upPct + "%";
    document.getElementById("pctSell").textContent = (100 - upPct) + "%";
    document.getElementById("sentFill").style.width = upPct + "%";

    // Indicator needles
    const angle = (upPct - 50) * 1.4;
    document.getElementById("needleOsc").style.transform = "translateX(-50%) rotate(" + (angle * 0.6) + "deg)";
    document.getElementById("needleSum").style.transform = "translateX(-50%) rotate(" + angle + "deg)";
    document.getElementById("needleMa").style.transform = "translateX(-50%) rotate(" + (-angle * 0.5) + "deg)";
    document.getElementById("txtSum").textContent = upPct >= 55 ? "BUY" : upPct <= 45 ? "SELL" : "NEUTRAL";
    document.getElementById("txtSum").style.color = upPct >= 55 ? "var(--green)" : upPct <= 45 ? "var(--red)" : "#fff";

    drawChart();
    if (document.getElementById("view-stats").classList.contains("active")) renderStats();
    if (document.getElementById("view-history").classList.contains("active")) renderHistory();
  }

  function renderStats() {
    const s = state.stats;
    const total = s.wins + s.loses + s.draws;
    document.getElementById("stTotalRounds").textContent = total;
    document.getElementById("stWins").textContent = s.wins;
    document.getElementById("stDraws").textContent = s.draws;
    document.getElementById("stLoses").textContent = s.loses;
    const wr = total > 0 ? ((s.wins / total) * 100).toFixed(2) : "0.00";
    document.getElementById("stWinRate").textContent = wr + "%";
    document.getElementById("stTotalVol").textContent = fmt(s.volume);
    document.getElementById("stNetProfit").textContent = (s.netProfit >= 0 ? "+" : "") + fmt(s.netProfit);
    document.getElementById("stTotalRev").textContent = fmt(s.revenue);
  }

  function renderHistory() {
    const list = document.getElementById("histList");
    const items = histTab === "open" ? state.openOrders : state.myOrders;
    if (!items || items.length === 0) {
      list.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:30px 0;">Chưa có lệnh nào</div>';
      return;
    }
    list.innerHTML = items.map(o => {
      const dirArrow = o.side === "UP" ? "↗" : "↘";
      const resClass = o.status === "WIN" ? "WIN" : o.status === "LOSE" ? "LOSE" : "PENDING";
      const resText = o.status === "WIN" ? "+" + fmt(o.payout) : o.status === "LOSE" ? "-" + fmt(o.amount) : "Đang mở...";
      const tStr = new Date(o.time).toLocaleTimeString("vi-VN", { hour12: false });
      return '<div class="hist-item">' +
        '<div class="hi-left">' +
          '<div class="hi-pair">BTC/USD</div>' +
          '<div class="hi-dir ' + o.side + '">' + dirArrow + '</div>' +
          '<div class="hi-time">' + tStr + '</div>' +
        '</div>' +
        '<div class="hi-right">' +
          '<div class="btc-icon">₿</div>' +
          '<div class="hi-amt">' + fmt(o.amount) + '</div>' +
          '<div class="hi-res ' + resClass + '">' + resText + '</div>' +
        '</div>' +
      '</div>';
    }).join("");
  }

  // CANDLESTICK CHART CANVAS
  const canvas = document.getElementById("candleChart");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(300, rect.width * window.devicePixelRatio);
    canvas.height = Math.max(180, rect.height * window.devicePixelRatio);
    drawChart();
  }
  window.addEventListener("resize", resizeCanvas);

  function drawChart() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const candles = state.candles;
    if (!candles || candles.length === 0) return;

    const padRight = 68 * window.devicePixelRatio;
    const padTop = 16 * window.devicePixelRatio;
    const padBottom = 20 * window.devicePixelRatio;
    const chartW = w - padRight;
    const chartH = h - padTop - padBottom;

    let minP = Infinity, maxP = -Infinity;
    candles.forEach(c => {
      if (c.l < minP) minP = c.l;
      if (c.h > maxP) maxP = c.h;
    });
    const range = Math.max(10, maxP - minP);
    minP -= range * 0.1;
    maxP += range * 0.1;
    const yOf = p => padTop + chartH - ((p - minP) / (maxP - minP)) * chartH;

    // Grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#6c7693";
    ctx.font = (10 * window.devicePixelRatio) + "px sans-serif";
    for (let i = 0; i <= 4; i++) {
      const p = minP + (i / 4) * (maxP - minP);
      const y = yOf(p);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(chartW, y);
      ctx.stroke();
      ctx.fillText(p.toFixed(0), chartW + 6 * window.devicePixelRatio, y + 3 * window.devicePixelRatio);
    }

    // Candles
    const step = chartW / Math.max(24, candles.length);
    const cw = Math.max(3, step * 0.62);
    candles.forEach((c, idx) => {
      const x = idx * step + step / 2;
      const isUp = c.c >= c.o;
      ctx.strokeStyle = isUp ? "#00d285" : "#ff3b5c";
      ctx.fillStyle = isUp ? "#00d285" : "#ff3b5c";
      ctx.lineWidth = Math.max(1, window.devicePixelRatio);

      // Wick
      ctx.beginPath();
      ctx.moveTo(x, yOf(c.h));
      ctx.lineTo(x, yOf(c.l));
      ctx.stroke();

      // Body
      const top = yOf(Math.max(c.o, c.c));
      const bot = yOf(Math.min(c.o, c.c));
      const bh = Math.max(2, bot - top);
      ctx.fillRect(x - cw / 2, top, cw, bh);
    });

    // Current price dashed line
    const curY = yOf(state.currentPrice);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#ff3b5c";
    ctx.beginPath();
    ctx.moveTo(0, curY);
    ctx.lineTo(chartW, curY);
    ctx.stroke();
    ctx.restore();

    // Price tag
    ctx.fillStyle = "#d92d4a";
    ctx.fillRect(chartW + 2, curY - 10 * window.devicePixelRatio, padRight - 4, 20 * window.devicePixelRatio);
    ctx.fillStyle = "#fff";
    ctx.font = "bold " + (10 * window.devicePixelRatio) + "px sans-serif";
    ctx.fillText(Number(state.currentPrice).toFixed(1), chartW + 6 * window.devicePixelRatio, curY + 4 * window.devicePixelRatio);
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
