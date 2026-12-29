// =========================================================================
// MODULE GAME GIAO DỊCH BO (WINDEFI / BTC-USD) - ĐỒNG BỘ TIỀN VỚI INDEX.JS
// =========================================================================

export const BO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>WINDEFI - BTC/USD Binary Options</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  :root {
    --bg-main: #0e111d;
    --bg-header: #161a29;
    --bg-card: #181c2b;
    --bg-btn-dark: #252b3d;
    --green: #00cc8f;
    --green-dark: #00a875;
    --teal: #2ab4a1;
    --red: #ff475e;
    --red-dark: #e03148;
    --cyan-line: #00c4c4;
    --pink-line: #d63c77;
    --text-main: #ffffff;
    --text-muted: #8b93ab;
    --border: #23293d;
    --gold: #f7931a;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }
  html, body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: var(--bg-main);
    color: var(--text-main);
    height: 100%;
    height: 100dvh;
    width: 100vw;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  /* HEADER */
  .header {
    height: 58px;
    background: var(--bg-header);
    border-bottom: 1px solid rgba(255,255,255,0.05);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    flex-shrink: 0;
    z-index: 20;
    gap: 8px;
  }
  .menu-btn {
    background: none;
    border: none;
    color: #fff;
    cursor: pointer;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    flex-shrink: 0;
  }
  .menu-btn:active { background: rgba(255,255,255,0.08); }

  .prize-pool {
    background: linear-gradient(90deg, #4b2393 0%, #68289c 100%);
    border: 1px solid rgba(168, 120, 255, 0.35);
    border-radius: 8px;
    padding: 4px 10px 4px 6px;
    display: flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 2px 10px rgba(75, 35, 147, 0.35);
    flex-shrink: 0;
  }
  .prize-icon {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    background: rgba(255,255,255,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  }
  .prize-info { display: flex; flex-direction: column; line-height: 1.15; }
  .prize-label { font-size: 10px; color: #e2d4ff; font-weight: 500; }
  .prize-val {
    font-size: 14px;
    font-weight: 800;
    color: #ffb84d;
    letter-spacing: 0.2px;
  }

  .balance-box {
    background: #232838;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px;
    padding: 4px 8px 4px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-width: 118px;
    flex: 1;
    max-width: 155px;
    cursor: pointer;
  }
  .bal-text { display: flex; flex-direction: column; line-height: 1.15; overflow: hidden; }
  .bal-label { font-size: 10px; color: #b4bed6; white-space: nowrap; }
  .bal-val { font-size: 14px; font-weight: 800; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bal-chevron {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(255,255,255,0.18);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .bell-btn {
    background: none;
    border: none;
    color: #d8deef;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    flex-shrink: 0;
  }
  .bell-btn:active { background: rgba(255,255,255,0.08); }
  .conn-dot {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--green);
    border: 1px solid var(--bg-header);
  }
  .conn-dot.offline { background: var(--red); }

  /* SIDEBAR DRAWER */
  .drawer-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.65); z-index: 50;
    display: none;
  }
  .drawer-overlay.active { display: block; }
  .drawer {
    position: fixed; top: 0; left: 0; bottom: 0; width: 245px;
    background: #141826; border-right: 1px solid var(--border);
    z-index: 60; padding: 18px 12px;
    transform: translateX(-100%); transition: transform 0.22s ease;
    display: flex; flex-direction: column; gap: 8px;
  }
  .drawer.active { transform: translateX(0); }
  .drawer-brand {
    font-size: 20px; font-weight: 900; letter-spacing: 1.5px;
    padding: 8px 10px 14px; border-bottom: 1px solid var(--border);
    margin-bottom: 6px; display: flex; align-items: center; gap: 8px;
    background: linear-gradient(180deg, #fff6e5 0%, #ffb347 45%, #ff5a26 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 2px 0 #7a1d06) drop-shadow(0 4px 10px rgba(255,90,38,0.45));
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 14px; border-radius: 10px;
    color: #b4bed6; font-size: 14px; font-weight: 600;
    cursor: pointer; border: none; background: transparent; text-align: left;
  }
  .nav-item.active, .nav-item:active { background: #1f273d; color: #fff; }
  .nav-item.active { border-left: 3px solid var(--teal); }

  /* MAIN VIEWS */
  .views-wrap { flex: 1; position: relative; overflow: hidden; }
  .view {
    position: absolute; inset: 0;
    display: none; flex-direction: column;
    overflow-y: auto;
  }
  .view.active { display: flex; }

  /* CHART AREA */
  .chart-wrap {
    flex: 1;
    min-height: 220px;
    position: relative;
    background:
      radial-gradient(ellipse at 50% 108%, rgba(0, 204, 143, 0.22) 0%, rgba(20, 92, 118, 0.14) 34%, rgba(14, 17, 29, 0) 68%),
      radial-gradient(circle at 50% 35%, #171e33 0%, #0c0f1a 82%);
    overflow: hidden;
  }
  .pair-badge {
    position: absolute;
    top: 10px;
    left: 12px;
    background: rgba(31, 37, 56, 0.92);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 6px;
    padding: 5px 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 800;
    z-index: 5;
  }
  .btc-icon {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--gold);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 900;
  }

  /* VERTICAL SENTIMENT BAR ON LEFT OF CHART */
  .v-sentiment {
    position: absolute;
    left: 12px;
    top: 66px;
    bottom: 34px;
    width: 34px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    z-index: 4;
    pointer-events: none;
  }
  .vs-pct {
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
    margin-bottom: 4px;
  }
  .vs-pct.up { color: var(--green); }
  .vs-pct.down { color: var(--red); margin-bottom: 0; margin-top: 4px; }
  .vs-track {
    flex: 1;
    width: 6px;
    border-radius: 4px;
    overflow: hidden;
    background: var(--red);
    display: flex;
    flex-direction: column;
  }
  .vs-fill-up {
    width: 100%;
    background: var(--green);
    transition: height 0.5s ease;
  }

  canvas#candleChart {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* TABS: INDICATORS / LAST RESULTS */
  .tabs-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 14px 0;
    border-top: 1px solid rgba(255,255,255,0.04);
    flex-shrink: 0;
    min-height: 40px;
  }
  .tabs-left {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .tab-btn {
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 15px;
    font-weight: 600;
    padding: 6px 2px 8px;
    cursor: pointer;
    border-bottom: 3px solid transparent;
    transition: color 0.15s, border-color 0.15s;
  }
  .tab-btn.active {
    color: #fff;
    font-weight: 700;
    border-bottom-color: #2ab4a1;
  }
  .results-stats-pills {
    display: none;
    align-items: center;
    gap: 8px;
  }
  .results-stats-pills.show {
    display: flex;
  }
  .stat-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #232838;
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
  }

  .tab-panel {
    height: 132px;
    padding: 10px 10px 4px;
    flex-shrink: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* GAUGES */
  .gauges-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    height: 100%;
    gap: 2px;
  }
  .gauge-box {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
  }
  .gauge-box.center {
    flex: 1.2;
  }
  .gauge-title {
    font-size: 11px;
    color: #e6ebf7;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .q-help {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 1px solid #9aa3ba;
    color: #9aa3ba;
    font-size: 9px;
    font-weight: 600;
  }
  .gauge-svg {
    width: 100%;
    max-width: 102px;
    height: 54px;
    display: block;
    overflow: visible;
  }
  .gauge-box.center .gauge-svg {
    max-width: 124px;
    height: 66px;
  }
  .gauge-needle-g {
    will-change: transform;
  }
  .gauge-val {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.3px;
    color: #ffffff;
    text-transform: uppercase;
    margin-top: 1px;
  }

  /* LAST RESULTS GRID: 3 cụm 5x4 = 60 chấm tròn căn đều giống ảnh mẫu */
  .results-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    width: 100%;
    align-items: center;
    justify-items: center;
  }
  .results-block {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 6px;
  }
  .dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #1f2639;
  }
  .dot.UP { background: var(--green); box-shadow: 0 0 6px rgba(0,204,143,0.45); }
  .dot.DOWN { background: var(--red); box-shadow: 0 0 6px rgba(255,71,94,0.45); }

  /* BET CONTROLS */
  .controls {
    background: var(--bg-main);
    padding: 6px 12px max(12px, env(safe-area-inset-bottom));
    flex-shrink: 0;
  }
  .profit-line {
    text-align: center;
    font-size: 14px;
    color: #e6ebf7;
    margin-bottom: 8px;
    font-weight: 500;
  }
  .profit-line .rate {
    color: var(--red);
    font-weight: 800;
    margin: 0 4px;
  }
  .profit-line .payout {
    color: var(--green);
    font-weight: 800;
    font-size: 16px;
    margin-left: 4px;
  }

  .amount-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }
  .amt-btn {
    width: 68px;
    height: 44px;
    border-radius: 8px;
    background: var(--bg-btn-dark);
    border: 1px solid rgba(255,255,255,0.06);
    color: #fff;
    font-size: 22px;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .amt-btn:active { background: #323a52; }
  .amt-input-wrap {
    flex: 1;
    height: 44px;
    border-radius: 8px;
    background: #ffffff;
    display: flex;
    align-items: center;
    padding: 0 12px;
  }
  .amt-prefix {
    color: #111827;
    font-size: 16px;
    font-weight: 700;
    margin-right: 4px;
  }
  .amt-input {
    width: 100%;
    height: 100%;
    border: none;
    background: transparent;
    color: #111827;
    font-size: 17px;
    font-weight: 700;
    outline: none;
  }

  .action-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .trade-btn {
    flex: 1;
    height: 54px;
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.1s, opacity 0.2s;
  }
  .trade-btn:active { transform: scale(0.97); }
  .trade-btn:disabled { background: #9da2ab !important; box-shadow: none !important; opacity: 1; cursor: not-allowed; }
  .btn-sell {
    background: var(--red);
    box-shadow: 0 4px 14px rgba(255, 71, 94, 0.28);
  }
  .btn-buy {
    background: var(--green);
    box-shadow: 0 4px 14px rgba(0, 204, 143, 0.28);
  }
  .timer-center {
    width: 112px;
    height: 54px;
    border-radius: 10px;
    background: var(--bg-btn-dark);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1.2;
    flex-shrink: 0;
  }
  .t-label { font-size: 12px; color: #d6dcef; font-weight: 500; }
  .t-sec { font-size: 17px; font-weight: 800; color: #fff; }

  /* STATS VIEW */
  .stats-page { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
  .stats-card {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
    padding: 20px 16px; display: flex; flex-direction: column; align-items: center; gap: 12px;
  }
  .donut-wrap {
    width: 150px; height: 150px; border-radius: 50%;
    border: 14px solid #2f55ff;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .donut-label { font-size: 12px; color: #fff; margin-bottom: 4px; }
  .donut-val { font-size: 26px; font-weight: 900; }
  .legend-list { width: 100%; max-width: 240px; display: flex; flex-direction: column; gap: 8px; }
  .legend-item { display: flex; align-items: center; justify-content: space-between; font-size: 14px; }
  .l-left { display: flex; align-items: center; gap: 8px; }
  .l-ring { width: 14px; height: 14px; border-radius: 50%; border: 2px solid; }
  .l-ring.win { border-color: #2f55ff; }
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
  .h-tab.active { background: var(--red); }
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
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }
  .popup-overlay.show { display: flex; }
  .win-modal {
    width: 90%;
    max-width: 380px;
    aspect-ratio: 420 / 265;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    animation: popIn 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  }
  @keyframes popIn {
    from { transform: scale(0.82); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  .win-frame-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
    filter: drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65));
  }
  .win-close {
    position: absolute;
    top: -12px;
    right: 10px;
    background: none;
    border: none;
    color: #ffffff;
    cursor: pointer;
    padding: 4px;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    transition: transform 0.15s ease;
  }
  .win-close:active { transform: scale(0.88); }
  .win-logo-badge {
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 184px;
    height: 54px;
    background: #14171f;
    border: 1.5px solid #ff6a2b;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 14px;
    z-index: 5;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55), 0 0 12px rgba(255, 106, 43, 0.18);
  }
  .win-logo-icon {
    width: 32px;
    height: 30px;
    flex-shrink: 0;
  }
  .win-logo-wordmark {
    display: flex;
    align-items: baseline;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-weight: 900;
    font-style: italic;
    font-size: 21px;
    letter-spacing: 0.4px;
    line-height: 1;
    user-select: none;
  }
  .win-logo-win {
    color: #ff6a2b;
    text-shadow: 0 0 10px rgba(255, 106, 43, 0.35);
  }
  .win-logo-defi {
    color: #ffffff;
    font-style: normal;
    letter-spacing: 0.6px;
  }
  .win-body {
    position: relative;
    z-index: 4;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 28px;
    width: 100%;
  }
  .win-title {
    font-size: 24px;
    font-weight: 700;
    color: #f4f6fb;
    margin-bottom: 12px;
    letter-spacing: 0.2px;
  }
  .win-amount {
    font-size: 36px;
    font-weight: 800;
    color: #0ed68a;
    letter-spacing: 0.4px;
    line-height: 1.1;
  }
  .win-amount.lose {
    color: #ff475e;
  }

  /* AMOUNT BOTTOM SHEET / KEYPAD */
  .amt-sheet-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 80;
    display: none; align-items: flex-end; justify-content: center;
  }
  .amt-sheet-overlay.show { display: flex; }
  .amt-sheet {
    width: 100%; max-width: 520px; background: #141828;
    border-top-left-radius: 16px; border-top-right-radius: 16px;
    border-top: 1px solid rgba(255,255,255,0.08);
    overflow: hidden; animation: sheetUp 0.18s ease-out;
  }
  @keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .amt-sheet-title {
    padding: 13px 16px; font-size: 16px; font-weight: 700; color: #eef2ff;
    background: #1b2033; border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .amt-sheet-top {
    padding: 14px 12px 10px; display: flex; align-items: center; gap: 10px;
  }
  .amt-sheet-step {
    width: 58px; height: 48px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08);
    background: #23293d; color: #fff; font-size: 24px; font-weight: 600; cursor: pointer;
  }
  .amt-sheet-field {
    flex: 1; height: 48px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.14);
    background: #0d101b; display: flex; align-items: center; padding: 0 10px; gap: 6px;
  }
  .amt-sheet-prefix { color: #d6dcef; font-size: 18px; font-weight: 700; }
  .amt-sheet-val {
    flex: 1; color: #fff; font-size: 20px; font-weight: 800;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .amt-sheet-clear {
    width: 28px; height: 28px; border-radius: 50%; border: none;
    background: #8c95ad; color: #141828; font-size: 14px; font-weight: 900;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
  }
  .amt-sheet-profit {
    text-align: center; font-size: 16px; color: #e6ebf7; padding: 4px 12px 14px;
  }
  .amt-sheet-profit .rate { color: #ff475e; font-weight: 800; margin: 0 4px; }
  .amt-sheet-profit .payout { color: #00cc8f; font-weight: 800; margin-left: 4px; }
  .amt-quick-row {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: #141828;
  }
  .amt-quick-btn {
    height: 46px; border: none; background: #269c90; color: #fff;
    font-size: 16px; font-weight: 700; cursor: pointer;
  }
  .amt-quick-btn:active { background: #1e8278; }
  .amt-keypad-wrap {
    display: grid; grid-template-columns: 3fr 1fr; background: #101422;
  }
  .amt-digits {
    display: grid; grid-template-columns: repeat(3, 1fr);
  }
  .amt-key {
    height: 54px; border: none; background: transparent; color: #eef2ff;
    font-size: 21px; font-weight: 600; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .amt-key:active { background: rgba(255,255,255,0.08); }
  .amt-side-keys {
    display: flex; flex-direction: column; border-left: 1px solid rgba(255,255,255,0.05);
  }
  .amt-side-btn {
    flex: 1; min-height: 54px; border: none; background: transparent; color: #eef2ff;
    font-size: 16px; font-weight: 700; cursor: pointer;
  }
  .amt-side-btn:active { background: rgba(255,255,255,0.08); }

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
    <button class="menu-btn" onclick="toggleDrawer(true)" aria-label="Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round">
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>

    <div class="prize-pool">
      <div class="prize-icon">🎁</div>
      <div class="prize-info">
        <span class="prize-label">Prize Pool</span>
        <span class="prize-val" id="prizePool">$32.95k</span>
      </div>
    </div>

    <div class="balance-box" onclick="switchView('history')">
      <div class="bal-text">
        <span class="bal-label">Tài khoản Thực</span>
        <span class="bal-val" id="userBalance">0đ</span>
      </div>
      <div class="bal-chevron">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </div>

    <button class="bell-btn" onclick="switchView('history')" title="Thông báo & Lịch sử">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
      <span class="conn-dot" id="connDot"></span>
    </button>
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
      <div class="chart-wrap">
        <div class="pair-badge">
          <span class="btc-icon">₿</span>
          <span>BTC/USD</span>
        </div>

        <div class="v-sentiment">
          <span class="vs-pct up" id="pctBuy">48.6%</span>
          <div class="vs-track">
            <div class="vs-fill-up" id="sentFillUp" style="height:48.6%;"></div>
          </div>
          <span class="vs-pct down" id="pctSell">51.4%</span>
        </div>

        <canvas id="candleChart"></canvas>
      </div>

      <div class="tabs-bar">
        <div class="tabs-left">
          <button class="tab-btn active" id="tabBtnIndicators" onclick="switchSubTab('indicators')">Indicators</button>
          <button class="tab-btn" id="tabBtnResults" onclick="switchSubTab('results')">Last Results</button>
        </div>
        <div class="results-stats-pills" id="resultsStatsPills">
          <span class="stat-pill">
            <svg width="16" height="11" viewBox="0 0 24 16" fill="none" stroke="#00cc8f" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2 13 9 6 13 10 22 2"></polyline>
              <polyline points="17 2 22 2 22 7"></polyline>
            </svg>
            <span id="countUp">0</span>
          </span>
          <span class="stat-pill">
            <svg width="16" height="11" viewBox="0 0 24 16" fill="none" stroke="#ff475e" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2 3 9 10 13 6 22 14"></polyline>
              <polyline points="17 14 22 14 22 9"></polyline>
            </svg>
            <span id="countDown">0</span>
          </span>
        </div>
      </div>

      <!-- INDICATORS PANEL (DEFAULT) -->
      <div class="tab-panel" id="panelIndicators">
        <div class="gauges-row">
          <div class="gauge-box">
            <span class="gauge-title">Oscillators <span class="q-help">?</span></span>
            <svg class="gauge-svg" viewBox="0 0 120 62">
              <defs>
                <linearGradient id="gArcOsc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#ff475e"/>
                  <stop offset="28%" stop-color="#9e4359"/>
                  <stop offset="50%" stop-color="#6d768d"/>
                  <stop offset="72%" stop-color="#2d8f7d"/>
                  <stop offset="100%" stop-color="#00cc8f"/>
                </linearGradient>
                <radialGradient id="gGlowOsc" cx="50%" cy="100%" r="70%">
                  <stop offset="0%" stop-color="rgba(255,255,255,0.02)"/>
                  <stop offset="70%" stop-color="rgba(255,255,255,0.10)"/>
                  <stop offset="100%" stop-color="rgba(255,255,255,0.22)"/>
                </radialGradient>
                <linearGradient id="gNeedle" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#f0f4ff"/>
                  <stop offset="100%" stop-color="#5d657a"/>
                </linearGradient>
              </defs>
              <path d="M 10 58 A 50 50 0 0 1 110 58 Z" fill="url(#gGlowOsc)"/>
              <path d="M 10 58 A 50 50 0 0 1 110 58" fill="none" stroke="url(#gArcOsc)" stroke-width="2.5" stroke-linecap="round"/>
              <g class="gauge-needle-g" id="needleOsc" transform="rotate(0 60 58)">
                <polygon points="57.5,58 62.5,58 60.8,14 59.2,14" fill="url(#gNeedle)"/>
              </g>
            </svg>
            <span class="gauge-val" id="txtOsc">NEUTRAL</span>
          </div>

          <div class="gauge-box center">
            <span class="gauge-title">Summary <span class="q-help">?</span></span>
            <svg class="gauge-svg" viewBox="0 0 120 62">
              <defs>
                <linearGradient id="gArcSum" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#ff475e"/>
                  <stop offset="28%" stop-color="#d9445e"/>
                  <stop offset="50%" stop-color="#7c859c"/>
                  <stop offset="72%" stop-color="#299e82"/>
                  <stop offset="100%" stop-color="#00e09b"/>
                </linearGradient>
                <radialGradient id="gGlowSum" cx="35%" cy="100%" r="75%">
                  <stop offset="0%" stop-color="rgba(14,17,29,0)"/>
                  <stop offset="55%" stop-color="rgba(255,71,94,0.18)"/>
                  <stop offset="100%" stop-color="rgba(255,140,155,0.34)"/>
                </radialGradient>
              </defs>
              <path d="M 8 58 A 52 52 0 0 1 112 58 Z" fill="url(#gGlowSum)"/>
              <path d="M 8 58 A 52 52 0 0 1 112 58" fill="none" stroke="url(#gArcSum)" stroke-width="3" stroke-linecap="round"/>
              <g class="gauge-needle-g" id="needleSum" transform="rotate(-72 60 58)">
                <polygon points="57.5,58 62.5,58 60.8,13 59.2,13" fill="url(#gNeedle)"/>
              </g>
            </svg>
            <span class="gauge-val" id="txtSum">STRONG SELL</span>
          </div>

          <div class="gauge-box">
            <span class="gauge-title">Moving Averages <span class="q-help">?</span></span>
            <svg class="gauge-svg" viewBox="0 0 120 62">
              <path d="M 10 58 A 50 50 0 0 1 110 58 Z" fill="url(#gGlowOsc)"/>
              <path d="M 10 58 A 50 50 0 0 1 110 58" fill="none" stroke="url(#gArcOsc)" stroke-width="2.5" stroke-linecap="round"/>
              <g class="gauge-needle-g" id="needleMa" transform="rotate(0 60 58)">
                <polygon points="57.5,58 62.5,58 60.8,14 59.2,14" fill="url(#gNeedle)"/>
              </g>
            </svg>
            <span class="gauge-val" id="txtMa">NEUTRAL</span>
          </div>
        </div>
      </div>

      <!-- LAST RESULTS PANEL -->
      <div class="tab-panel" id="panelResults" style="display:none;">
        <div class="results-grid-3" id="resultsGrid"></div>
      </div>

      <!-- CONTROLS -->
      <div class="controls">
        <div class="profit-line">
          Lợi nhuận <span class="rate" id="payoutRateText">95%</span>
          <span class="payout" id="estPayout">+19,500đ</span>
        </div>
        <div class="amount-row">
          <button class="amt-btn" onclick="changeBet(-10000)">−</button>
          <div class="amt-input-wrap" onclick="openAmountSheet()" style="cursor:pointer;">
            <span class="amt-prefix">đ</span>
            <input class="amt-input" id="betInput" type="text" inputmode="none" readonly value="10000" onclick="openAmountSheet()">
          </div>
          <button class="amt-btn" onclick="changeBet(10000)">+</button>
        </div>
        <div class="action-row">
          <button class="trade-btn btn-sell" id="btnSell" onclick="placeOrder('DOWN')">
            <span>BÁN</span>
            <svg width="20" height="14" viewBox="0 0 24 16" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2 3 9 10 13 6 22 14"></polyline>
              <polyline points="17 14 22 14 22 9"></polyline>
            </svg>
          </button>
          <div class="timer-center">
            <span class="t-label" id="centerLabel">Hãy đặt lệnh</span>
            <span class="t-sec" id="centerSec">30s</span>
          </div>
          <button class="trade-btn btn-buy" id="btnBuy" onclick="placeOrder('UP')">
            <span>MUA</span>
            <svg width="20" height="14" viewBox="0 0 24 16" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="2 13 9 6 13 10 22 2"></polyline>
              <polyline points="17 2 22 2 22 7"></polyline>
            </svg>
          </button>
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
      <!-- Nút đóng X -->
      <button class="win-close" onclick="closePopup()" aria-label="Đóng">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <!-- Khung viền Cyber / Futuristic SVG giống ảnh mẫu 100% -->
      <svg class="win-frame-svg" viewBox="0 0 420 265" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Nền chính vát góc -->
        <polygon points="32,20 388,20 404,36 404,229 388,245 32,245 16,229 16,36" fill="#13161d" />
        <!-- Viền cam chính -->
        <polygon points="32,20 388,20 404,36 404,229 388,245 32,245 16,229 16,36" stroke="#ff5e24" stroke-width="1.6" />

        <!-- Đường mạch phía trên bên trái & phải -->
        <polyline points="82,20 96,10 130,10" stroke="#ff5e24" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="82" cy="20" r="2.8" fill="#13161d" stroke="#ff5e24" stroke-width="1.5"/>
        <polyline points="290,10 326,10 340,20" stroke="#ff5e24" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="326" cy="10" r="3.2" fill="#13161d" stroke="#ff5e24" stroke-width="1.6"/>
        <line x1="352" y1="13" x2="394" y2="13" stroke="#ff5e24" stroke-width="1.2" opacity="0.85"/>

        <!-- Cạnh trái: rãnh mạch & chấm tròn cam -->
        <polyline points="16,66 8,74 8,148 16,156" stroke="#ff5e24" stroke-width="1.3"/>
        <circle cx="8" cy="162" r="3.2" fill="#ff5e24"/>
        <circle cx="8" cy="162" r="1.4" fill="#13161d"/>
        <line x1="6" y1="92" x2="6" y2="128" stroke="#ff5e24" stroke-width="1.8" opacity="0.75"/>
        <polyline points="16,184 10,190 10,220 16,226" stroke="#ff5e24" stroke-width="1.2" opacity="0.8"/>

        <!-- Cạnh phải: thanh mạch dọc, chấm cam & đường gãy -->
        <polyline points="404,48 412,56 412,118 404,126" stroke="#ff5e24" stroke-width="1.3"/>
        <circle cx="412" cy="88" r="3.2" fill="#ff5e24"/>
        <circle cx="412" cy="88" r="1.4" fill="#13161d"/>
        <polyline points="404,142 412,150 412,212 404,220" stroke="#ff5e24" stroke-width="1.3"/>
        <circle cx="412" cy="150" r="3" fill="#ff5e24"/>
        <circle cx="412" cy="150" r="1.2" fill="#13161d"/>
        <circle cx="408" cy="238" r="3.4" fill="#13161d" stroke="#ff5e24" stroke-width="1.8"/>

        <!-- Thanh LED nhỏ phía dưới giữa -->
        <polyline points="122,245 138,255 212,255 224,245" stroke="#ff5e24" stroke-width="1.3" opacity="0.9"/>
        <circle cx="176" cy="255" r="3.2" fill="#13161d" stroke="#ff5e24" stroke-width="1.6"/>
        <rect x="206" y="241" width="12" height="5" rx="1" fill="#ff5e24"/>
        <rect x="224" y="241" width="7" height="5" rx="1" fill="#ff5e24" opacity="0.75"/>
        <rect x="236" y="241" width="22" height="5" rx="1" fill="#10d48e"/>
        <rect x="263" y="241" width="10" height="5" rx="1" fill="#10d48e" opacity="0.8"/>
        <polyline points="292,245 304,254 348,254 360,245" stroke="#ff5e24" stroke-width="1.2" opacity="0.85"/>
        <circle cx="294" cy="252" r="2.8" fill="#ff5e24"/>

        <!-- Vạch góc nhỏ trang trí bên trong -->
        <line x1="28" y1="30" x2="48" y2="30" stroke="#ff5e24" stroke-width="1.2" opacity="0.5"/>
        <line x1="372" y1="30" x2="392" y2="30" stroke="#ff5e24" stroke-width="1.2" opacity="0.5"/>
        <line x1="28" y1="235" x2="54" y2="235" stroke="#ff5e24" stroke-width="1.2" opacity="0.45"/>
        <line x1="366" y1="235" x2="392" y2="235" stroke="#ff5e24" stroke-width="1.2" opacity="0.45"/>
      </svg>

      <!-- Logo WINDEFI nổi ở cạnh trên giống ảnh mẫu -->
      <div class="win-logo-badge">
        <svg class="win-logo-icon" viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 7H29L25 14H10L4 7Z" fill="#ff6a2b"/>
          <path d="M12 16H31L26 23H16L12 16Z" fill="#ff8547"/>
          <path d="M16 25H26L20 33L16 25Z" fill="#ff511a"/>
          <path d="M4 7C9 7 12 12 10 18" stroke="#ff9f68" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <div class="win-logo-wordmark">
          <span class="win-logo-win">WIN</span><span class="win-logo-defi">DEFI</span>
        </div>
      </div>

      <!-- Nội dung chữ & số tiền -->
      <div class="win-body">
        <div class="win-title" id="popupTitle">Xin chúc mừng</div>
        <div class="win-amount" id="popupAmount">+0đ</div>
      </div>
    </div>
  </div>

  <!-- AMOUNT KEYPAD SHEET -->
  <div class="amt-sheet-overlay" id="amtSheetOverlay" onclick="closeAmountSheet()">
    <div class="amt-sheet" onclick="event.stopPropagation()">
      <div class="amt-sheet-title">Khối lượng giao dịch</div>
      <div class="amt-sheet-top">
        <button class="amt-sheet-step" onclick="changeBet(-10000)">−</button>
        <div class="amt-sheet-field">
          <span class="amt-sheet-prefix">đ</span>
          <span class="amt-sheet-val" id="sheetAmtVal">10.000</span>
          <button class="amt-sheet-clear" onclick="clearSheetBet()" aria-label="Xóa">✕</button>
        </div>
        <button class="amt-sheet-step" onclick="changeBet(10000)">+</button>
      </div>
      <div class="amt-sheet-profit">
        Lợi nhuận <span class="rate" id="sheetRateText">95%</span>
        <span class="payout" id="sheetPayoutText">+19.500đ</span>
      </div>
      <div class="amt-quick-row">
        <button class="amt-quick-btn" onclick="addSheetBet(10000)">+10k</button>
        <button class="amt-quick-btn" onclick="addSheetBet(50000)">+50k</button>
        <button class="amt-quick-btn" onclick="addSheetBet(100000)">+100k</button>
        <button class="amt-quick-btn" onclick="addSheetBet(500000)">+500k</button>
      </div>
      <div class="amt-keypad-wrap">
        <div class="amt-digits">
          <button class="amt-key" onclick="appendSheetDigit('1')">1</button>
          <button class="amt-key" onclick="appendSheetDigit('2')">2</button>
          <button class="amt-key" onclick="appendSheetDigit('3')">3</button>
          <button class="amt-key" onclick="appendSheetDigit('4')">4</button>
          <button class="amt-key" onclick="appendSheetDigit('5')">5</button>
          <button class="amt-key" onclick="appendSheetDigit('6')">6</button>
          <button class="amt-key" onclick="appendSheetDigit('7')">7</button>
          <button class="amt-key" onclick="appendSheetDigit('8')">8</button>
          <button class="amt-key" onclick="appendSheetDigit('9')">9</button>
          <button class="amt-key" onclick="appendSheetDigit('000')">000</button>
          <button class="amt-key" onclick="appendSheetDigit('0')">0</button>
          <button class="amt-key" onclick="backspaceSheetDigit()">⌫</button>
        </div>
        <div class="amt-side-keys">
          <button class="amt-side-btn" onclick="setAllInBet()">Tất cả</button>
          <button class="amt-side-btn" onclick="closeAmountSheet()">Hoàn tất</button>
        </div>
      </div>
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
    slotId: 0,
    phase: "BET",
    timeLeft: 30,
    currentPrice: 77800,
    flipActive: false,
    flipSide: null,
    candles: [],
    history: [],
    myOrders: [],
    openOrders: [],
    stats: { wins: 0, loses: 0, draws: 0, volume: 0, netProfit: 0, revenue: 0 }
  };
  let histTab = "closed";
  let lastSettledRound = 0;
  let isSyncing = false;
  let isPlacingBet = false;
  let syncSeq = 0;
  let lastAppliedSeq = 0;
  let balanceLockUntil = 0;
  let offlineCount = 0;
  let displayPrice = 77800;
  let targetPrice = 77800;
  let hasInitPrice = false;
  let animRafId = null;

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
    document.getElementById("panelResults").style.display = isRes ? "flex" : "none";
    document.getElementById("panelIndicators").style.display = isRes ? "none" : "flex";
    const pills = document.getElementById("resultsStatsPills");
    if (pills) pills.classList.toggle("show", isRes);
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
  function changeBet(delta) {
    const cur = getBetVal();
    setBet(Math.max(10000, cur + delta));
  }
  function updateEstPayout() {
    const amt = getBetVal();
    const rate = state.payoutRate || 1.95;
    const pct = Math.round((rate - 1) * 100) + "%";
    const payoutStr = "+" + fmt(Math.floor(amt * rate));
    document.getElementById("payoutRateText").textContent = pct;
    document.getElementById("estPayout").textContent = payoutStr;
    const sVal = document.getElementById("sheetAmtVal");
    const sRate = document.getElementById("sheetRateText");
    const sPay = document.getElementById("sheetPayoutText");
    if (sVal) sVal.textContent = Math.round(amt).toLocaleString("vi-VN");
    if (sRate) sRate.textContent = pct;
    if (sPay) sPay.textContent = payoutStr;
  }

  function openAmountSheet() {
    updateEstPayout();
    document.getElementById("amtSheetOverlay").classList.add("show");
  }
  function closeAmountSheet() {
    const cur = getBetVal();
    setBet(Math.max(10000, cur));
    document.getElementById("amtSheetOverlay").classList.remove("show");
  }
  function clearSheetBet() {
    setBet(0);
  }
  function addSheetBet(delta) {
    setBet(Math.min(100000000, getBetVal() + delta));
  }
  function appendSheetDigit(d) {
    const next = Math.min(100000000, parseInt(String(getBetVal()) + d, 10) || 0);
    setBet(next);
  }
  function backspaceSheetDigit() {
    const s = String(getBetVal());
    setBet(s.length <= 1 ? 0 : (parseInt(s.slice(0, -1), 10) || 0));
  }
  function setAllInBet() {
    const bal = Math.floor(Number(state.balance) || 0);
    setBet(Math.max(10000, bal));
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

  function setOnlineStatus(online) {
    const dot = document.getElementById("connDot");
    if (dot) dot.classList.toggle("offline", !online);
  }

  // API SYNC (chống nhảy tiền do response cũ / KV eventual consistency)
  async function syncState() {
    if (isSyncing || isPlacingBet) return;
    isSyncing = true;
    const reqSeq = ++syncSeq;
    try {
      const res = await fetch("/api/bo/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: UID, initData: INIT_DATA })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!data || !data.ok) return;

      // Bỏ qua response cũ nếu đã có request mới hơn hoàn thành
      if (reqSeq < lastAppliedSeq) return;
      lastAppliedSeq = reqSeq;

      offlineCount = 0;
      setOnlineStatus(true);

      // Chống tiền nhảy lung tung: chỉ bỏ qua data.balance nếu vừa đặt lệnh trong 4s và CHƯA có settledEvent mới
      const now = Date.now();
      const settledKeyNow = data.settledEvent ? (data.settledEvent.slotId || data.settledEvent.roundId) : 0;
      const hasNewSettlement = Boolean(data.settledEvent && settledKeyNow !== lastSettledRound);
      if (!isPlacingBet && (now >= balanceLockUntil || hasNewSettlement)) {
        if (typeof data.balance === "number" && !Number.isNaN(data.balance)) {
          state.balance = data.balance;
        }
      }

      state.payoutRate = data.payoutRate || 1.95;
      const prevSlot = state.slotId;
      state.roundId = data.roundId;
      state.slotId = data.slotId || 0;
      if (state.slotId && state.slotId !== lastSlotAnim) {
        if (lastSlotAnim !== 0) {
          slotSlideProgress = 0;
          slotSlideStartMs = performance.now();
        }
        lastSlotAnim = state.slotId;
        erraticTarget = 0;
      }
      state.phase = data.phase;
      state.timeLeft = data.timeLeft;
      state.candles = data.candles || [];
      state.history = data.history || [];
      state.flipActive = Boolean(data.flipActive);
      state.flipSide = data.flipSide || null;
      state.openOrders = data.openOrders || [];
      state.myOrders = data.myOrders || [];
      if (data.stats) state.stats = data.stats;

      // Cập nhật giá mục tiêu để nội suy mượt trên canvas (không giật về giá mở nến mới)
      const incomingPrice = Number(data.currentPrice) || state.currentPrice;
      targetPrice = incomingPrice;
      state.currentPrice = incomingPrice;
      if (!hasInitPrice) {
        displayPrice = incomingPrice;
        hasInitPrice = true;
      }

      const settledKey = data.settledEvent
        ? `${data.settledEvent.slotId || data.settledEvent.roundId}_${data.settledEvent.settledCount || 0}`
        : "";
      if (data.settledEvent && settledKey && settledKey !== lastSettledRound) {
        lastSettledRound = settledKey;
        // Khi có kết quả phiên mới, mở khoá và nhận số dư chuẩn từ server
        balanceLockUntil = 0;
        if (typeof data.balance === "number" && !Number.isNaN(data.balance)) {
          state.balance = data.balance;
        }
        if (data.settledEvent.totalWin > 0) {
          showResultPopup(true, data.settledEvent.totalWin);
        } else if (data.settledEvent.totalLose > 0) {
          showResultPopup(false, data.settledEvent.totalLose);
        }
      }

      updateUI();
    } catch (e) {
      offlineCount++;
      setOnlineStatus(false);
      if (offlineCount === 2) {
        showToast("⚠️ Mất kết nối, đang tự động thử lại...");
      }
    } finally {
      isSyncing = false;
    }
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
    isPlacingBet = true;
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
        // Khoá số dư trong 4s để tránh KV trả lại số cũ trong lúc đang đồng bộ
        balanceLockUntil = Date.now() + 4000;
        syncSeq++;
        lastAppliedSeq = syncSeq;
        showToast((side === "UP" ? "🟢 MUA " : "🔴 BÁN ") + fmt(amount) + " thành công!");
      } else {
        showToast("⚠️ " + (data.error || "Không thể đặt lệnh"));
      }
    } catch (e) {
      showToast("⚠️ Lỗi kết nối máy chủ");
    } finally {
      isPlacingBet = false;
      updateUI();
    }
  }

  function updateUI() {
    document.getElementById("userBalance").textContent = fmt(state.balance);

    const isBet = state.phase === "BET";
    document.getElementById("centerLabel").textContent = isBet ? "Hãy đặt lệnh" : "Chờ kết quả";
    document.getElementById("centerSec").textContent = state.timeLeft + "s";

    document.getElementById("btnBuy").disabled = !isBet;
    document.getElementById("btnSell").disabled = !isBet;

    updateEstPayout();

    // Results grid: 3 cụm 5x4 (60 ô) — là kết quả của các cây nến; khi lấp đầy 60 ô thì reset lại và chỉ giữ 1 ô ở đầu, lặp đi lặp lại
    const grid = document.getElementById("resultsGrid");
    const closedCandles = (state.candles && state.candles.length > 1)
      ? state.candles.slice(0, -1).slice(-60)
      : [];
    const fullHistory = (state.history && state.history.length >= 60)
      ? state.history.slice(-60)
      : [
          ...((state.history || []).slice(0, Math.max(0, 60 - closedCandles.length))),
          ...closedCandles.map(c => (c.c >= c.o ? "UP" : "DOWN"))
        ].slice(-60);
    let seedIdx = (state.slotId || 1);
    while (fullHistory.length < 60) {
      const pseudo = Math.sin((seedIdx - fullHistory.length) * 91.3458 + 17.13) * 47453.5453;
      fullHistory.unshift((pseudo - Math.floor(pseudo)) >= 0.5 ? "UP" : "DOWN");
    }
    // Tính số ô hiển thị trong chu kỳ 60 ô: 1 -> 2 -> ... -> 60 -> reset về 1 (chỉ giữ 1 ô ở đầu)
    const cycleCount = ((Math.max(0, (state.slotId || 1) - 1)) % 60) + 1;
    const rawItems = fullHistory.slice(-cycleCount);
    let ups = 0, downs = 0;
    const items = rawItems.map(h => {
      const side = h === "UP" ? "UP" : "DOWN";
      if (side === "UP") ups++; else downs++;
      return side;
    });
    while (items.length < 60) items.push("");
    let htmlBlocks = "";
    for (let b = 0; b < 3; b++) {
      htmlBlocks += '<div class="results-block">';
      for (let i = 0; i < 20; i++) {
        const cls = items[b * 20 + i];
        htmlBlocks += '<div class="dot' + (cls ? ' ' + cls : '') + '"></div>';
      }
      htmlBlocks += '</div>';
    }
    grid.innerHTML = htmlBlocks;
    document.getElementById("countUp").textContent = ups;
    document.getElementById("countDown").textContent = downs;

    const total = Math.max(1, ups + downs);
    const upPct = Number(((ups / total) * 100).toFixed(1));
    const downPct = Number((100 - upPct).toFixed(1));
    document.getElementById("pctBuy").textContent = upPct.toFixed(1) + "%";
    document.getElementById("pctSell").textContent = downPct.toFixed(1) + "%";
    document.getElementById("sentFillUp").style.height = upPct + "%";

    // Indicator needles (native SVG rotate around center 60,58 - compatible with iOS/Telegram WebView)
    const angle = (upPct - 50) * 1.9;
    const oscAngle = Math.max(-68, Math.min(68, angle * 0.45));
    const sumAngle = Math.max(-76, Math.min(76, angle * 1.35));
    const maAngle = Math.max(-68, Math.min(68, -angle * 0.3));
    const setNeedle = (id, deg) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("transform", "rotate(" + deg.toFixed(1) + " 60 58)");
    };
    setNeedle("needleOsc", oscAngle);
    setNeedle("needleSum", sumAngle);
    setNeedle("needleMa", maAngle);

    const setGaugeLabel = (id, deg) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (deg >= 42) { el.textContent = "STRONG BUY"; el.style.color = "#ffffff"; }
      else if (deg >= 18) { el.textContent = "BUY"; el.style.color = "#ffffff"; }
      else if (deg <= -42) { el.textContent = "STRONG SELL"; el.style.color = "#ffffff"; }
      else if (deg <= -18) { el.textContent = "SELL"; el.style.color = "#ffffff"; }
      else { el.textContent = "NEUTRAL"; el.style.color = "#ffffff"; }
    };
    setGaugeLabel("txtOsc", oscAngle);
    setGaugeLabel("txtSum", sumAngle);
    setGaugeLabel("txtMa", maAngle);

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

  // CANDLESTICK CHART CANVAS WITH MA LINES, VOLUME BARS, & DUAL TEAL BADGES
  const canvas = document.getElementById("candleChart");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(300, rect.width * dpr);
    canvas.height = Math.max(180, rect.height * dpr);
    drawChart();
  }
  window.addEventListener("resize", resizeCanvas);

  function drawChart() {
    const w = canvas.width;
    const h = canvas.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.clearRect(0, 0, w, h);
    const candles = state.candles;
    if (!candles || candles.length === 0) return;

    const padLeft = 24 * dpr;
    const padRight = 72 * dpr;
    const padTop = 26 * dpr;
    const padBottom = 56 * dpr;
    const chartW = w - padLeft - padRight;
    const chartH = h - padTop - padBottom;

    // Ảnh nền bản đồ chấm mờ + ánh sáng chân trời giống video_1.mp4
    ctx.save();
    ctx.fillStyle = "rgba(125, 165, 205, 0.09)";
    const dotStep = 14 * dpr;
    for (let gx = padLeft; gx < w - padRight; gx += dotStep) {
      for (let gy = padTop; gy < h - padBottom; gy += dotStep) {
        const nx = (gx - padLeft) / Math.max(1, chartW);
        const ny = (gy - padTop) / Math.max(1, chartH);
        const continentMask =
          (nx > 0.08 && nx < 0.34 && ny > 0.18 && ny < 0.78) ||
          (nx > 0.42 && nx < 0.62 && ny > 0.16 && ny < 0.68) ||
          (nx > 0.64 && nx < 0.94 && ny > 0.22 && ny < 0.74);
        const wave = Math.sin(nx * 11) * Math.cos(ny * 9);
        if (continentMask && wave > -0.25) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.35 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    // Nối liền điểm cuối (c) của nến trước với điểm mở (o) của nến sau để không bao giờ bị lệch
    const renderCandles = candles.map((c, idx) => ({ ...c }));
    for (let i = 1; i < renderCandles.length; i++) {
      const prev = renderCandles[i - 1];
      const cur = renderCandles[i];
      if (Math.abs(cur.o - prev.c) > 0.001) {
        const shift = prev.c - cur.o;
        cur.o = prev.c;
        cur.c = Number((cur.c + shift).toFixed(2));
        cur.h = Math.max(cur.h + shift, cur.o, cur.c);
        cur.l = Math.min(cur.l + shift, cur.o, cur.c);
      }
    }
    if (renderCandles.length > 0 && hasInitPrice) {
      const last = renderCandles[renderCandles.length - 1];
      const effectiveSide = state.flipActive && state.flipSide ? state.flipSide : last.targetSide;
      let liveC = displayPrice;
      // Không ép giật cứng ở giây cuối: để nến quay xe tự nhiên theo nhịp mượt
      renderCandles[renderCandles.length - 1] = {
        o: last.o,
        c: liveC,
        h: Math.max(last.h, last.o, liveC),
        l: Math.min(last.l, last.o, liveC),
        targetSide: effectiveSide
      };
    }

    // Tính khung giá dựa trên các nến đang hiển thị (có guard tránh lỗi khi đổi slot mới)
    const visibleForScale = renderCandles.slice(-18);
    let visMin = Infinity, visMax = -Infinity;
    visibleForScale.forEach(c => {
      const low = Number(c.l);
      const high = Number(c.h);
      if (Number.isFinite(low) && low < visMin) visMin = low;
      if (Number.isFinite(high) && high > visMax) visMax = high;
    });
    if (hasInitPrice && Number.isFinite(displayPrice)) {
      visMin = Math.min(visMin, displayPrice);
      visMax = Math.max(visMax, displayPrice);
    }
    if (!Number.isFinite(visMin) || !Number.isFinite(visMax)) {
      visMin = 77680;
      visMax = 77820;
    }
    const rawSpan = Math.max(80, (visMax - visMin) * 1.6);
    const targetMid = (visMin + visMax) / 2;
    const targetMin = targetMid - rawSpan / 2;
    const targetMax = targetMid + rawSpan / 2;
    if (typeof window._boScaleMin !== "number" || typeof window._boScaleMax !== "number") {
      window._boScaleMin = targetMin;
      window._boScaleMax = targetMax;
    } else {
      window._boScaleMin += (targetMin - window._boScaleMin) * 0.25;
      window._boScaleMax += (targetMax - window._boScaleMax) * 0.25;
    }
    const minP = window._boScaleMin;
    const maxP = window._boScaleMax;
    const yOf = p => padTop + chartH - ((p - minP) / (maxP - minP)) * chartH;

    // Dashed horizontal grid lines & price axis
    ctx.save();
    ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = Math.max(1, 0.8 * dpr);
    ctx.fillStyle = "#b0b8d1";
    ctx.font = (11 * dpr) + "px -apple-system, sans-serif";
    ctx.textAlign = "right";
    for (let i = 0; i <= 6; i++) {
      const p = minP + (i / 6) * (maxP - minP);
      const y = yOf(p);
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(w - padRight, y);
      ctx.stroke();
      const formattedAxis = Math.round(p).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      ctx.fillText(formattedAxis, w - 10 * dpr, y + 4 * dpr);
    }
    ctx.restore();

    const visibleCandles = renderCandles.slice(-18);
    const step = chartW / Math.max(18, visibleCandles.length);
    const cw = Math.max(4 * dpr, step * 0.56);
    const slideOffsetX = (1 - slotSlideProgress) * step;

    // Volume bars at bottom
    const volTop = h - 46 * dpr;
    const volMaxH = 26 * dpr;
    let maxBody = 1;
    visibleCandles.forEach(c => { maxBody = Math.max(maxBody, Math.abs(c.c - c.o) + 2); });
    visibleCandles.forEach((c, idx) => {
      const x = padLeft + idx * step + step / 2 + slideOffsetX;
      const isUp = c.c >= c.o;
      const vh = Math.max(3 * dpr, ((Math.abs(c.c - c.o) + 2) / maxBody) * volMaxH);
      ctx.fillStyle = isUp ? "rgba(0, 204, 143, 0.85)" : "rgba(255, 71, 94, 0.85)";
      ctx.fillRect(x - cw / 2, volTop + (volMaxH - vh), cw, vh);
    });

    // Candles
    visibleCandles.forEach((c, idx) => {
      const x = padLeft + idx * step + step / 2 + slideOffsetX;
      const isUp = c.c >= c.o;
      ctx.strokeStyle = isUp ? "#00cc8f" : "#ff475e";
      ctx.fillStyle = isUp ? "#00cc8f" : "#ff475e";
      ctx.lineWidth = Math.max(1, 1.2 * dpr);

      // Wick
      ctx.beginPath();
      ctx.moveTo(x, yOf(c.h));
      ctx.lineTo(x, yOf(c.l));
      ctx.stroke();

      // Body
      const top = yOf(Math.max(c.o, c.c));
      const bot = yOf(Math.min(c.o, c.c));
      const bh = Math.max(2 * dpr, bot - top);
      ctx.fillRect(x - cw / 2, top, cw, bh);
    });

    // Moving Average (MA) smooth lines (Cyan & Magenta)
    const drawMA = (period, color) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 * dpr;
      ctx.lineJoin = "round";
      visibleCandles.forEach((c, idx) => {
        const start = Math.max(0, idx - period + 1);
        let sum = 0;
        for (let k = start; k <= idx; k++) sum += visibleCandles[k].c;
        const avg = sum / (idx - start + 1);
        const x = padLeft + idx * step + step / 2 + slideOffsetX;
        const y = yOf(avg);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    };
    drawMA(4, "#d63c77");
    drawMA(9, "#2ab4a1");

    // Time axis labels
    const nowMin = new Date().getMinutes();
    ctx.fillStyle = "#8b93ab";
    ctx.font = (10 * dpr) + "px -apple-system, sans-serif";
    ctx.textAlign = "center";
    for (let i = 0; i < visibleCandles.length; i += 4) {
      const x = padLeft + i * step + step / 2 + slideOffsetX;
      const m = (nowMin - (visibleCandles.length - 1 - i) + 60) % 60;
      const lbl = (m < 10 ? "0" + m : m) + ":00";
      ctx.fillText(lbl, x, h - 6 * dpr);
    }

    // Current price dashed line stopping right at the active candle edge
    const livePrice = hasInitPrice ? displayPrice : state.currentPrice;
    const curY = yOf(livePrice);
    const lastIdx = visibleCandles.length - 1;
    const lineEndX = padLeft + lastIdx * step + step / 2 + slideOffsetX + cw / 2;
    const lastCandle = visibleCandles[lastIdx];
    const settledSide = livePrice >= lastCandle.o ? "UP" : "DOWN";
    ctx.save();
    ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.strokeStyle = settledSide === "UP" ? "rgba(0, 204, 143, 0.85)" : "rgba(255, 71, 94, 0.85)";
    ctx.beginPath();
    ctx.moveTo(padLeft, curY);
    ctx.lineTo(lineEndX, curY);
    ctx.stroke();

    // Đường dọc nét đứt ngay đầu cây nến đang chạy (giống ảnh mẫu)
    const activeX = padLeft + lastIdx * step + step / 2 + slideOffsetX;
    ctx.setLineDash([5 * dpr, 4 * dpr]);
    ctx.strokeStyle = "rgba(210, 222, 245, 0.55)";
    ctx.lineWidth = Math.max(1, 1.0 * dpr);
    ctx.beginPath();
    ctx.moveTo(activeX, padTop);
    ctx.lineTo(activeX, h - padBottom + 32 * dpr);
    ctx.stroke();
    ctx.restore();

    // Right dual teal pills: live price & countdown timer
    const pillX = w - padRight + 4 * dpr;
    const pillW = padRight - 8 * dpr;
    const pillH = 22 * dpr;
    const roundRect = (x, y, rw, rh, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + rw, y, x + rw, y + rh, r);
      ctx.arcTo(x + rw, y + rh, x, y + rh, r);
      ctx.arcTo(x, y + rh, x, y, r);
      ctx.arcTo(x, y, x + rw, y, r);
      ctx.closePath();
    };

    const maxPillY = h - pillH / 2 - 4 * dpr;
    const clampedCurY = Math.max(padTop + pillH / 2, Math.min(maxPillY - pillH - 5 * dpr, curY));
    const tPillY = Math.min(maxPillY, clampedCurY + pillH / 2 + 5 * dpr);

    ctx.fillStyle = "#2ab4a1";
    roundRect(pillX, clampedCurY - pillH / 2, pillW, pillH, 5 * dpr);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold " + (10.5 * dpr) + "px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(Number(livePrice).toFixed(2), pillX + pillW / 2, clampedCurY + 4 * dpr);
    const secStr = state.timeLeft < 10 ? "0" + state.timeLeft : "" + state.timeLeft;
    ctx.fillStyle = state.phase === "BET" ? "#00cc8f" : "#2ab4a1";
    roundRect(pillX, tPillY, pillW, pillH, 5 * dpr);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold " + (11 * dpr) + "px -apple-system, sans-serif";
    ctx.fillText("00:" + secStr, pillX + pillW / 2, tPillY + 15 * dpr);
  }

  let erraticBias = 0;
  let erraticTarget = 0;
  let erraticTimer = 0;
  let lastSlotAnim = 0;
  let slotSlideProgress = 1; // 0 -> 1 khi trượt sang cây nến mới
  let slotSlideStartMs = 0;
  const SLOT_SLIDE_DURATION_MS = 2000; // Trượt chậm & đồng bộ cả bảng nến trong 2.0s

  function animateChart() {
    const tradeView = document.getElementById("view-trade");
    if (hasInitPrice && (!tradeView || tradeView.classList.contains("active"))) {
      const nowMs = performance.now();
      const isBadMarket = Boolean(state.flipActive);

      // Phát hiện chuyển nến (slotId mới): bắt đầu trượt NGAY từ vị trí cũ -> mới cùng lúc với cả bảng nến
      if (state.slotId && state.slotId !== lastSlotAnim) {
        if (lastSlotAnim !== 0) {
          slotSlideProgress = 0;
          slotSlideStartMs = nowMs;
        }
        lastSlotAnim = state.slotId;
        erraticTarget = 0;
      }
      if (slotSlideProgress < 1) {
        // Dùng thời gian thực (ms) để tốc độ trượt chậm đồng nhất trên cả màn hình 60Hz và 120Hz (iPhone)
        slotSlideProgress = Math.min(1, (nowMs - slotSlideStartMs) / SLOT_SLIDE_DURATION_MS);
      }

      // Gần hết giờ (<= 8s): tạo nhịp quay xe nhẹ nhàng, tự nhiên để tăng hồi hộp
      const lateTurnWave = state.timeLeft <= 8
        ? Math.sin((8 - state.timeLeft) * 0.75 + nowMs * 0.0012) * 3.8
        : 0;

      if (isBadMarket) {
        // Thị trường xấu: vẫn nhảy chậm & mượt, chỉ mở biên độ vừa phải
        if (nowMs - erraticTimer > 1800) {
          erraticTimer = nowMs;
          const r = Math.random();
          if (r < 0.35) erraticTarget = -5.5 - Math.random() * 4.5;
          else if (r < 0.75) erraticTarget = +5.0 + Math.random() * 4.5;
          else erraticTarget = (Math.random() - 0.5) * 3.2;
        }
        erraticBias += (erraticTarget - erraticBias) * 0.032;
      } else {
        // Thị trường bình thường: nhảy rất chậm, êm và ổn định
        if (nowMs - erraticTimer > 2800) {
          erraticTimer = nowMs;
          const r = Math.random();
          if (r < 0.12) erraticTarget = -2.2 - Math.random() * 1.8;
          else if (r < 0.24) erraticTarget = +2.2 + Math.random() * 1.8;
          else erraticTarget = (Math.random() - 0.5) * 1.2;
        }
        erraticBias += (erraticTarget - erraticBias) * 0.022;
      }

      const desired = targetPrice + erraticBias * 0.35 + lateTurnWave * 0.35;
      const diff = desired - displayPrice;
      const micro = Math.sin(nowMs * 0.0018) * 0.22;
      const lerpSpeed = slotSlideProgress < 1 ? 0.08 : 0.12;
      displayPrice += diff * lerpSpeed + micro * 0.05;

      drawChart();
    }
    animRafId = requestAnimationFrame(animateChart);
  }

  resizeCanvas();
  syncState();
  setInterval(syncState, 1000);
  animateChart();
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

const BO_MEM_BALANCE = new Map();
const BO_SLOT_CANDLES = new Map(); // slotId -> { slotId, o, c, h, l, targetSide, flipped, finalized }
const BO_SLOT_OUTCOMES = new Map(); // slotId -> { side: "UP" | "DOWN", reason: string }
const BO_SLOT_POOL = new Map();     // slotId -> { upTotal: number, downTotal: number, upOrders: [], downOrders: [] }
// Mỗi chu kỳ 30s (1 slot = 30s) là 1 cây nến riêng biệt.
// Khi hết 30s, nến của chu kỳ đó chốt cứng (close) và kết quả (UP = xanh, DOWN = đỏ)
// luôn khớp tuyệt đối với hướng nến (c > o => UP xanh, c < o => DOWN đỏ).
function seededRand(num) {
  const x = Math.sin(num * 91.3458 + 17.13) * 47453.5453;
  return x - Math.floor(x);
}


function recordSlotPoolOrder(slotId, uid, side, amount) {
  const pool = BO_SLOT_POOL.get(slotId) || { upTotal: 0, downTotal: 0, orders: [] };
  if (side === "UP") pool.upTotal += amount;
  else pool.downTotal += amount;
  pool.orders.push({ uid, side, amount });
  BO_SLOT_POOL.set(slotId, pool);
}

function resolveAutoSlotSide(slotId, payoutRate, config, fallbackSide) {
  if (BO_SLOT_OUTCOMES.has(slotId)) {
    return BO_SLOT_OUTCOMES.get(slotId).side;
  }

  // Gom tất cả lệnh PENDING thuộc slot kết quả này từ BO_MEM_ORDERS (và pool)
  let upAmount = 0;
  let downAmount = 0;
  let orderCount = 0;

  for (const [, userOrders] of BO_MEM_ORDERS.entries()) {
    for (const o of userOrders) {
      if (o.status !== "PENDING") continue;
      const orderSlot = typeof o.slotId === "number" ? o.slotId : o.roundId * 2;
      const resultSlot = orderSlot % 2 === 0 ? orderSlot + 1 : orderSlot;
      if (resultSlot === slotId) {
        orderCount += 1;
        if (o.side === "UP") upAmount += Number(o.amount) || 0;
        else if (o.side === "DOWN") downAmount += Number(o.amount) || 0;
      }
    }
  }

  const pool = BO_SLOT_POOL.get(slotId);
  if (orderCount === 0 && pool) {
    upAmount = pool.upTotal;
    downAmount = pool.downTotal;
    orderCount = pool.orders.length;
  }

  // Ngưỡng tiền thấp mặc định (có thể chỉnh qua config.bo_low_stake_threshold, mặc định 50.000đ)
  const lowStakeThreshold = Number(config && config.bo_low_stake_threshold) || 50000;
  let chosenSide = fallbackSide;
  let reason = "fallback";

  if (upAmount > 0 && downAmount > 0) {
    // Người chơi / thị trường đặt cả 2 bên -> tự động chọn bên có tổng tiền thắng ít hơn
    const upPayout = upAmount * payoutRate;
    const downPayout = downAmount * payoutRate;
    if (upPayout < downPayout) {
      chosenSide = "UP";
      reason = "two_sides_less_payout_up";
    } else if (downPayout < upPayout) {
      chosenSide = "DOWN";
      reason = "two_sides_less_payout_down";
    } else {
      chosenSide = seededRand(slotId * 17.3) >= 0.5 ? "UP" : "DOWN";
      reason = "two_sides_equal_50_50";
    }
  } else if (upAmount > 0 || downAmount > 0) {
    const singleSide = upAmount > 0 ? "UP" : "DOWN";
    const singleStake = Math.max(upAmount, downAmount);
    if (singleStake <= lowStakeThreshold) {
      // Chỉ có 1 bên và số tiền thấp -> tỷ lệ 50/50
      chosenSide = seededRand(slotId * 23.9) >= 0.5 ? "UP" : "DOWN";
      reason = "single_side_low_stake_50_50";
    } else {
      // Chỉ có 1 bên và số tiền cao -> nghiêng về bên ngược lại để giảm chi trả
      chosenSide = singleSide === "UP" ? "DOWN" : "UP";
      reason = "single_side_high_stake_house";
    }
  }

  BO_SLOT_OUTCOMES.set(slotId, { side: chosenSide, reason });
  return chosenSide;
}

function getSlotSide(slotId) {
  const r = seededRand(slotId * 3.17);
  return r >= 0.5 ? "UP" : "DOWN";
}

function buildClosedSlotCandle(slotId, openPrice) {
  const side = getSlotSide(slotId);
  const mag = 6 + seededRand(slotId * 7.91) * 18;
  const o = Number(openPrice.toFixed(2));
  const c = Number((side === "UP" ? o + mag : o - mag).toFixed(2));
  const topWick = 2 + seededRand(slotId * 13.37) * 9;
  const botWick = 2 + seededRand(slotId * 19.73) * 9;
  const h = Number((Math.max(o, c) + topWick).toFixed(2));
  const l = Number((Math.min(o, c) - botWick).toFixed(2));
  return { o, c, h, l, side };
}

function generateCandlesUpToSlot(currentSlotId) {
  const candles = [];
  const baseAnchor = 77750;
  let price = baseAnchor + Math.sin(currentSlotId * 0.19) * 35;
  const startSlot = currentSlotId - 28;
  for (let s = startSlot; s < currentSlotId; s++) {
    const raw = buildClosedSlotCandle(s, price);
    // Kéo nhẹ về vùng cân bằng (mean-reverting) để chuỗi nến không trôi thẳng tuột ra khỏi khung
    const driftBack = (baseAnchor - raw.c) * 0.28;
    const c = Number((raw.c + driftBack).toFixed(2));
    const h = Number(Math.max(raw.h + driftBack * 0.5, raw.o, c).toFixed(2));
    const l = Number(Math.min(raw.l + driftBack * 0.5, raw.o, c).toFixed(2));
    candles.push({ o: raw.o, c, h, l, side: c >= raw.o ? "UP" : "DOWN" });
    price = c;
  }
  return { candles, currentOpenPrice: price };
}

function ensureHistory(currentSlotId) {
  if (BO_MEM_HISTORY.length < 60) {
    BO_MEM_HISTORY.length = 0;
    for (let s = currentSlotId - 60; s < currentSlotId; s++) {
      BO_MEM_HISTORY.push(getSlotSide(s));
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
  const slotId = Math.floor(nowSec / 30);
  const secInSlot = nowSec % 30;
  const roundId = Math.floor(nowSec / 60);
  const phase = slotId % 2 === 0 ? "BET" : "WAIT";
  const timeLeft = 30 - secInSlot;

  ensureHistory(slotId);

  const { candles, currentOpenPrice } = generateCandlesUpToSlot(slotId);
  const startSlot = slotId - 28;

  const { orders, stats } = await getBoUserData(uid, env);

  // Chốt cứng cây nến của slot trước đó theo kết quả auto (tránh lệch giữa nến chốt và tiền thắng/thua)
  const prevSlotId = slotId - 1;
  const prevAutoSide = resolveAutoSlotSide(prevSlotId, payoutRate, config, getSlotSide(prevSlotId));
  if (!BO_SLOT_CANDLES.has(prevSlotId)) {
    const prevOpen = generateCandlesUpToSlot(prevSlotId).currentOpenPrice;
    const built = buildClosedSlotCandle(prevSlotId, prevOpen);
    const mag = Math.max(6, Math.abs(built.c - built.o));
    const c = Number((prevAutoSide === "UP" ? built.o + mag : built.o - mag).toFixed(2));
    const h = Number(Math.max(built.h, built.o, c).toFixed(2));
    const l = Number(Math.min(built.l, built.o, c).toFixed(2));
    BO_SLOT_CANDLES.set(prevSlotId, {
      slotId: prevSlotId,
      o: built.o,
      c,
      h,
      l,
      targetSide: prevAutoSide,
      flipped: false,
      finalized: true,
    });
  } else {
    const prevCandle = BO_SLOT_CANDLES.get(prevSlotId);
    const mag = Math.max(6, Math.abs(prevCandle.c - prevCandle.o));
    prevCandle.c = Number((prevAutoSide === "UP" ? prevCandle.o + mag : prevCandle.o - mag).toFixed(2));
    prevCandle.h = Number(Math.max(prevCandle.h, prevCandle.o, prevCandle.c).toFixed(2));
    prevCandle.l = Number(Math.min(prevCandle.l, prevCandle.o, prevCandle.c).toFixed(2));
    prevCandle.targetSide = prevAutoSide;
    prevCandle.finalized = true;
  }

  let slotSide = getSlotSide(slotId);
  let flipActive = false;
  let flipSide = null;

  // Khi vào phiên WAIT (chờ kết quả), tự động quyết định hướng nến theo luật 2 bên / 1 bên tiền thấp 50-50
  const existingSlotCandle = BO_SLOT_CANDLES.get(slotId);
  if (phase === "WAIT") {
    const autoSide = resolveAutoSlotSide(slotId, payoutRate, config, slotSide);
    if (autoSide !== slotSide) {
      flipActive = true;
      flipSide = autoSide;
    }
    slotSide = autoSide;
  } else if (existingSlotCandle && existingSlotCandle.flipped && existingSlotCandle.targetSide) {
    slotSide = existingSlotCandle.targetSide;
    flipActive = true;
    flipSide = existingSlotCandle.targetSide;
  }

  const dirSign = slotSide === "UP" ? 1 : -1;
  const slotProgress = (secInSlot + 1) / 30;
  const flipBoost = flipActive ? 1.15 : 1;
  const targetMove = (6 + seededRand(slotId * 5.23) * 10) * dirSign * slotProgress * flipBoost;
  // Quay xe tự nhiên ở cuối phiên: nhịp đảo chiều mềm mại, không giật gắt
  const erraticWave = flipActive
    ? (secInSlot >= 18 && secInSlot <= 28 ? -dirSign * 4.5 * Math.sin((secInSlot - 18) * 0.35) : 0) +
      Math.sin(nowSec * 0.45) * 1.2
    : Math.sin(nowSec * 0.25) * 0.8 + Math.cos(nowSec * 0.5) * 0.4;
  const smoothRipple = flipActive
    ? Math.sin(nowSec * 0.4) * 0.8 + Math.cos(nowSec * 0.75) * 0.45
    : Math.sin(nowSec * 0.35) * 0.6 + Math.cos(nowSec * 0.7) * 0.28;
  let currentPrice = Number((currentOpenPrice + targetMove + erraticWave + smoothRipple).toFixed(2));
  if (dirSign > 0 && currentPrice <= currentOpenPrice + 0.8) {
    currentPrice = Number((currentOpenPrice + 1.4 + Math.abs(smoothRipple) * 0.45).toFixed(2));
  } else if (dirSign < 0 && currentPrice >= currentOpenPrice - 0.8) {
    currentPrice = Number((currentOpenPrice - 1.4 - Math.abs(smoothRipple) * 0.45).toFixed(2));
  }

  // Nối chuỗi candles với các cây nến đã chốt trong BO_SLOT_CANDLES và đảm bảo đầu nến sau == cuối nến trước
  const mergedCandles = [];
  for (let idx = 0; idx < candles.length; idx++) {
    const sId = startSlot + idx;
    const saved = BO_SLOT_CANDLES.get(sId);
    const base = saved ? { ...saved } : { ...candles[idx] };
    if (mergedCandles.length > 0) {
      const prevClose = mergedCandles[mergedCandles.length - 1].c;
      const diff = prevClose - base.o;
      base.o = prevClose;
      // Giữ hướng nến (UP/DOWN) nhưng kéo nhẹ về vùng 77750 nếu bị trôi xa
      const anchorPull = (77750 - prevClose) * 0.14;
      const body = base.c - (base.o - diff);
      base.c = Number((prevClose + body + anchorPull).toFixed(2));
      if (base.targetSide === "UP" && base.c <= base.o) base.c = Number((base.o + 4).toFixed(2));
      if (base.targetSide === "DOWN" && base.c >= base.o) base.c = Number((base.o - 4).toFixed(2));
      base.h = Number(Math.max(base.h + diff + anchorPull * 0.5, base.o, base.c).toFixed(2));
      base.l = Number(Math.min(base.l + diff + anchorPull * 0.5, base.o, base.c).toFixed(2));
    }
    mergedCandles.push(base);
  }

  const prevClosedForActive = mergedCandles.length > 0 ? mergedCandles[mergedCandles.length - 1].c : Number(currentOpenPrice.toFixed(2));
  const existingActive = BO_SLOT_CANDLES.get(slotId);
  const activeOpen = prevClosedForActive;
  const activeCandle = {
    slotId,
    o: activeOpen,
    c: currentPrice,
    h: Number(Math.max(existingActive ? existingActive.h : activeOpen, activeOpen, currentPrice, activeOpen + (flipActive ? 6.5 : 2.8)).toFixed(2)),
    l: Number(Math.min(existingActive ? existingActive.l : activeOpen, activeOpen, currentPrice, activeOpen - (flipActive ? 6.5 : 2.8)).toFixed(2)),
    targetSide: slotSide,
    flipped: flipActive || Boolean(existingActive && existingActive.flipped),
    finalized: false,
  };
  BO_SLOT_CANDLES.set(slotId, activeCandle);
  mergedCandles.push(activeCandle);

  // Dọn map cũ cho nhẹ RAM
  for (const key of BO_SLOT_CANDLES.keys()) {
    if (key < slotId - 80) BO_SLOT_CANDLES.delete(key);
  }
  for (const key of BO_SLOT_OUTCOMES.keys()) {
    if (key < slotId - 80) BO_SLOT_OUTCOMES.delete(key);
  }
  for (const key of BO_SLOT_POOL.keys()) {
    if (key < slotId - 80) BO_SLOT_POOL.delete(key);
  }
  let balance = await getUserBalance(uid, config, env);
  const memBal = BO_MEM_BALANCE.get(uid);
  if (memBal && Date.now() - memBal.ts < 15000) {
    balance = memBal.balance;
  }
  let settledEvent = null;

  let totalWin = 0;
  let totalLose = 0;
  let settledCount = 0;
  let lastResultSlot = 0;
  let lastResSide = null;
  let changed = false;
  for (const o of orders) {
    const orderSlot = typeof o.slotId === "number" ? o.slotId : o.roundId * 2;
    const resultSlot = orderSlot % 2 === 0 ? orderSlot + 1 : orderSlot;
    // Chỉ thanh toán khi cây nến "Chờ kết quả" (resultSlot) đã chốt xong.
    // Khi hết thời gian đặt lệnh (slotId === orderSlot + 1) chỉ chốt nến đặt cược, KHÔNG thanh toán tiền.
    if (o.status === "PENDING" && resultSlot < slotId) {
      let closedCandle = BO_SLOT_CANDLES.get(resultSlot);
      if (!closedCandle) {
        const prevOpen = generateCandlesUpToSlot(resultSlot).currentOpenPrice;
        const built = buildClosedSlotCandle(resultSlot, prevOpen);
        closedCandle = { o: built.o, c: built.c, targetSide: built.side };
      }
      const outcome = BO_SLOT_OUTCOMES.get(resultSlot);
      const resSide = outcome ? outcome.side : (closedCandle.c >= closedCandle.o ? "UP" : "DOWN");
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
      settledCount += 1;
      lastResultSlot = Math.max(lastResultSlot, resultSlot);
      lastResSide = resSide;
      changed = true;
    }
  }
  if (changed) {
    settledEvent = {
      roundId: Math.floor(lastResultSlot / 2),
      slotId: lastResultSlot,
      resSide: lastResSide,
      totalWin,
      totalLose,
      settledCount,
    };
  }

  if (BO_LAST_SETTLED_ROUND !== slotId) {
    BO_LAST_SETTLED_ROUND = slotId;
    const prevOpen = generateCandlesUpToSlot(slotId - 1).currentOpenPrice;
    const prevCandle = buildClosedSlotCandle(slotId - 1, prevOpen);
    BO_MEM_HISTORY.push(prevCandle.c >= prevCandle.o ? "UP" : "DOWN");
    if (BO_MEM_HISTORY.length > 60) BO_MEM_HISTORY.shift();
  }

  if (changed) {
    BO_MEM_BALANCE.set(uid, { balance, ts: Date.now() });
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
      slotId,
      phase,
      timeLeft,
      currentPrice,
      flipActive,
      flipSide,
      candles: mergedCandles,
      history: [...BO_MEM_HISTORY.slice(0, Math.max(0, 60 - Math.max(0, mergedCandles.length - 1))), ...mergedCandles.slice(0, -1).map((c) => (c.c >= c.o ? "UP" : "DOWN"))].slice(-60),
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
  const slotId = Math.floor(nowSec / 30);
  const roundId = Math.floor(nowSec / 60);
  if (slotId % 2 !== 0) {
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
  BO_MEM_BALANCE.set(uid, { balance: newBalance, ts: Date.now() });
  await setUserBalance(uid, newBalance, env);

  const { orders, stats } = await getBoUserData(uid, env);
  stats.volume += amount;
  orders.unshift({
    id: "BO" + Date.now().toString().slice(-6),
    roundId,
    slotId,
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
