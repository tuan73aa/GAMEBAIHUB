// =========================================================================
// MODULE MINI APP LÔ ĐỀ 3 MIỀN BẮC - TRUNG - NAM (lode.js)
// Giao diện sáng phong cách 3 Miền & đồng bộ số dư trực tiếp (USER_BAL_<uid>)
// =========================================================================

export const LODE_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Lô Đề 3 Miền - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #f4f5f7;
      --white: #ffffff;
      --primary: #e62e2d;
      --primary-grad: linear-gradient(90deg, #ff3b30 0%, #d91b24 100%);
      --text: #222222;
      --muted: #8c8c8c;
      --border: #e5e7eb;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    body {
      margin: 0;
      padding: 0 0 76px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overscroll-behavior: none;
      overscroll-behavior-y: none;
    }

    /* HEADER TRÊN CÙNG */
    .top-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: var(--white);
      border-bottom: 1px solid var(--border);
      padding: 8px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .balls-cluster {
      position: relative;
      width: 46px;
      height: 30px;
    }
    .ball {
      position: absolute;
      width: 19px;
      height: 19px;
      border-radius: 50%;
      font-size: 9px;
      font-weight: 900;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.18);
    }
    .ball.b1 { background: radial-gradient(circle at 30% 30%, #ff7675, #d63031); top: 0; left: 2px; }
    .ball.b2 { background: radial-gradient(circle at 30% 30%, #74b9ff, #0984e3); top: 0; left: 19px; }
    .ball.b3 { background: radial-gradient(circle at 30% 30%, #fdcb6e, #e17055); bottom: 0; left: 8px; }
    .ball.b4 { background: radial-gradient(circle at 30% 30%, #a29bfe, #6c5ce7); bottom: 0; left: 25px; }
    .brand-text-wrap {
      display: flex;
      flex-direction: column;
      line-height: 1.05;
    }
    .brand-sub-dots {
      font-size: 8px;
      letter-spacing: 1px;
      color: var(--primary);
      font-weight: 900;
    }
    .brand-name {
      font-size: 16px;
      font-weight: 900;
      color: #2c3e50;
      letter-spacing: -0.3px;
    }
    .user-box {
      display: flex;
      align-items: center;
      gap: 7px;
      text-align: right;
    }
    .user-avatar {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff7675, #e62e2d);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      box-shadow: 0 2px 6px rgba(230,46,45,0.25);
    }
    .user-info {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }
    .user-name {
      font-size: 11.5px;
      font-weight: 700;
      color: #d63031;
      max-width: 110px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .user-bal {
      font-size: 12.5px;
      font-weight: 800;
      color: #e67e22;
    }

    .app-container {
      max-width: 460px;
      margin: 0 auto;
    }

    /* KHỐI CHỌN NGÀY & ĐÀI MIỀN */
    .selector-bar {
      background: var(--white);
      padding: 8px 10px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      border-bottom: 1px solid var(--border);
    }
    .sel-card {
      position: relative;
      background: #fafafa;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 7px 26px 7px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .sel-card::after {
      content: "⌄";
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-55%);
      font-size: 15px;
      color: var(--primary);
      font-weight: 700;
    }
    .sel-date-row {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12.5px;
      font-weight: 700;
      color: #333;
    }
    .sel-sub {
      font-size: 11px;
      color: var(--muted);
      margin-top: 2px;
    }
    .sel-region-main {
      font-size: 13px;
      font-weight: 800;
      color: var(--primary);
    }
    .hidden-select {
      position: absolute;
      inset: 0;
      opacity: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }

    /* CHỌN LOẠI CƯỢC (LÔ 2 SỐ / LÔ 3 SỐ / XIÊN 2 / XIÊN 3 / TẤT CẢ) */
    .mode-strip {
      background: var(--white);
      padding: 8px 10px;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6px;
      border-bottom: 1px solid var(--border);
    }
    .mode-pill {
      background: var(--white);
      border: 1.5px solid #e5e7eb;
      border-radius: 10px;
      padding: 6px 2px;
      text-align: center;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .mode-pill.active {
      border-color: var(--primary);
      box-shadow: 0 2px 8px rgba(230, 46, 45, 0.16);
    }
    .mode-pill-title {
      font-size: 12px;
      font-weight: 800;
      color: #222;
      margin-bottom: 3px;
    }
    .mode-pill-rate {
      display: inline-block;
      font-size: 10.5px;
      font-weight: 700;
      color: #666;
      background: #f3f4f6;
      border-radius: 5px;
      padding: 1px 6px;
    }
    .mode-pill.active .mode-pill-rate {
      background: #ff7675;
      color: #fff;
    }
    .mode-all-count {
      font-size: 11px;
      font-weight: 800;
      color: var(--primary);
      line-height: 1.1;
    }
    .mode-all-arrow {
      font-size: 9px;
      color: var(--primary);
      line-height: 1;
    }

    /* NGĂN CHỌN TẤT CẢ 10 LOẠI CƯỢC */
    .all-modes-drawer {
      display: none;
      background: var(--white);
      padding: 10px;
      border-bottom: 1px solid var(--border);
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
    }
    .all-modes-drawer.open {
      display: grid;
    }
    .drawer-mode-btn {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 7px 4px;
      text-align: center;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .drawer-mode-btn.active {
      border-color: var(--primary);
      background: #fff1f0;
      color: var(--primary);
    }

    /* THANH TỈ LỆ & CÁCH CHƠI */
    .rate-bar {
      background: var(--white);
      padding: 9px 12px;
      margin-top: 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      font-size: 13px;
      font-weight: 700;
      color: #333;
    }
    .how-to-btn {
      color: #555;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .how-to-box {
      display: none;
      background: #fffbeb;
      border-bottom: 1px solid #fde68a;
      padding: 8px 12px;
      font-size: 12px;
      color: #78350f;
      line-height: 1.45;
    }
    .how-to-box.open { display: block; }

    /* PHẦN THÂN CHÍNH */
    .main-card {
      background: var(--white);
      padding: 12px;
    }

    /* SEGMENTED CONTROL: NHẬP SỐ | CHỌN NHANH | CHỌN SỐ */
    .seg-tabs {
      background: #f1f2f4;
      border-radius: 999px;
      padding: 3px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      margin-bottom: 12px;
    }
    .seg-btn {
      border: none;
      background: transparent;
      border-radius: 999px;
      padding: 7px 4px;
      font-size: 12.5px;
      font-weight: 700;
      color: #555;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .seg-btn.active {
      background: var(--primary-grad);
      color: #fff;
      box-shadow: 0 2px 6px rgba(230, 46, 45, 0.3);
    }

    /* TAB 1: NHẬP SỐ */
    .input-label {
      font-size: 13.5px;
      font-weight: 600;
      color: #222;
      margin-bottom: 7px;
    }
    .num-textarea {
      width: 100%;
      background: #f5f6f8;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 13px;
      color: #222;
      outline: none;
      user-select: text;
      font-family: inherit;
    }
    .num-textarea:focus {
      border-color: var(--primary);
      background: #fff;
    }

    /* TAB 2: CHỌN NHANH */
    .quick-panel {
      display: none;
      margin-bottom: 8px;
    }
    .quick-group-title {
      font-size: 11.5px;
      font-weight: 700;
      color: #666;
      margin: 6px 0 5px;
    }
    .quick-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .q-tag {
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 12px;
      font-weight: 700;
      color: #333;
      cursor: pointer;
    }
    .q-tag:active, .q-tag.active {
      background: #fee2e2;
      border-color: var(--primary);
      color: var(--primary);
    }

    /* TAB 3: CHỌN SỐ (LƯỚI 00 - 99) */
    .grid-panel {
      display: none;
      margin-bottom: 8px;
    }
    .hundreds-bar {
      display: flex;
      gap: 5px;
      overflow-x: auto;
      padding-bottom: 6px;
      margin-bottom: 6px;
    }
    .h-tab {
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 7px;
      padding: 4px 9px;
      font-size: 11.5px;
      font-weight: 700;
      color: #444;
      cursor: pointer;
      flex-shrink: 0;
    }
    .h-tab.active {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }
    .num-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 4px;
    }
    .num-cell {
      aspect-ratio: 1 / 1;
      background: #f8f9fa;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 700;
      color: #333;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .num-cell.picked {
      background: var(--primary);
      color: #fff;
      border-color: var(--primary);
    }

    /* THÔNG TIN ĐÀI & SỐ ĐÃ CHỌN */
    .ticket-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 12px;
      font-size: 13.5px;
      font-weight: 700;
      color: #222;
    }
    .ticket-mode-line {
      margin-top: 4px;
      font-size: 13.5px;
      font-weight: 800;
      color: #222;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .rate-highlight {
      color: var(--primary);
      font-weight: 800;
    }
    .picked-display-box {
      margin: 10px 0 8px;
      min-height: 28px;
      text-align: center;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }
    .empty-hint {
      color: var(--primary);
      font-size: 13px;
      font-weight: 600;
    }
    .picked-chip {
      background: #fff1f0;
      border: 1px solid #ffa39e;
      color: var(--primary);
      border-radius: 6px;
      padding: 2px 8px;
      font-size: 12px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .picked-chip span {
      cursor: pointer;
      font-weight: 900;
      opacity: 0.75;
    }

    /* TIỀN ĐÁNH 1 CON (K) & TỔNG TIỀN (K) */
    .money-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 6px;
    }
    .money-col label {
      display: block;
      font-size: 12px;
      color: #777;
      margin-bottom: 5px;
    }
    .money-input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }
    .money-input {
      width: 100%;
      height: 38px;
      border: 1px solid #d9d9d9;
      border-radius: 8px;
      padding: 0 28px 0 10px;
      font-size: 14px;
      font-weight: 700;
      color: #222;
      background: #fff;
      outline: none;
      user-select: text;
    }
    .money-input:focus {
      border-color: var(--primary);
    }
    .money-input[readonly] {
      background: #f5f6f8;
      color: #999;
      padding-right: 10px;
    }
    .clear-x {
      position: absolute;
      right: 8px;
      color: var(--primary);
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      padding: 2px 4px;
    }
    .max-bet-note {
      text-align: right;
      font-size: 11px;
      color: #888;
      margin-top: 4px;
    }

    /* BẢNG TÓM TẮT CHI TIẾT */
    .summary-box {
      background: #f3f4f6;
      border-radius: 10px;
      padding: 10px 12px;
      margin-top: 10px;
    }
    .sum-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px dashed #dcdfe6;
      font-size: 12.5px;
      color: #444;
    }
    .sum-row:last-child {
      border-bottom: none;
    }
    .sum-val {
      font-weight: 800;
      color: #222;
      text-align: right;
      line-height: 1.25;
    }
    .sum-val.red {
      color: var(--primary);
    }

    /* 2 NÚT AUTO BET & ĐẶT CƯỢC */
    .action-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 14px;
    }
    .btn-autobet {
      position: relative;
      height: 44px;
      border: none;
      border-radius: 999px;
      background: linear-gradient(180deg, #ff6b6b 0%, #e62e2d 100%);
      color: #fff;
      font-size: 14px;
      font-weight: 800;
      letter-spacing: 0.4px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(230, 46, 45, 0.32);
    }
    .btn-autobet:active { transform: scale(0.98); }
    .new-badge {
      position: absolute;
      top: -8px;
      left: 16px;
      background: #f59e0b;
      color: #fff;
      font-size: 9.5px;
      font-weight: 900;
      padding: 2px 7px;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.15);
    }
    .btn-submit {
      height: 44px;
      border: none;
      border-radius: 999px;
      background: #595959;
      color: #fff;
      font-size: 14px;
      font-weight: 800;
      letter-spacing: 0.4px;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .btn-submit.ready {
      background: linear-gradient(180deg, #ff4d4f 0%, #cf1322 100%);
      box-shadow: 0 4px 12px rgba(207, 19, 34, 0.35);
    }
    .btn-submit:active { transform: scale(0.98); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

    .toast-msg {
      margin-top: 9px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 700;
      min-height: 18px;
    }
    .toast-msg.ok { color: #16a34a; }
    .toast-msg.err { color: #dc2626; }

    /* CÁC TAB PHỤ (VÉ ĐÃ MUA / KẾT QUẢ / THỐNG KÊ / BÀN ĐỀ) */
    .sub-view {
      display: none;
      background: var(--white);
      padding: 12px;
      min-height: calc(100vh - 115px);
    }
    .sub-view.active {
      display: block;
    }
    .sub-title {
      font-size: 14px;
      font-weight: 800;
      color: #222;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .ticket-card {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      padding: 9px 11px;
      margin-bottom: 8px;
      font-size: 12px;
      line-height: 1.45;
    }
    .kq-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    .kq-table td {
      border: 1px solid #e5e7eb;
      padding: 7px 8px;
    }
    .kq-prize {
      width: 72px;
      font-weight: 700;
      color: #666;
      background: #f9fafb;
    }
    .kq-nums {
      font-weight: 800;
      color: #222;
      text-align: center;
      letter-spacing: 0.5px;
    }
    .kq-db {
      color: var(--primary);
      font-size: 15px;
      font-weight: 900;
    }

    /* BOTTOM NAVIGATION BAR */
    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 50;
      background: var(--white);
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      padding: 6px 0 8px;
    }
    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-size: 11px;
      font-weight: 600;
      color: #8c8c8c;
      cursor: pointer;
    }
    .nav-item.active {
      color: var(--primary);
      font-weight: 800;
    }
    .nav-icon {
      font-size: 18px;
      line-height: 1;
    }
  </style>
</head>
<body>
  <!-- HEADER -->
  <div class="top-header">
    <div class="brand-logo">
      <div class="balls-cluster">
        <div class="ball b1">L</div>
        <div class="ball b2">Ô</div>
        <div class="ball b3">Đ</div>
        <div class="ball b4">Ề</div>
      </div>
      <div class="brand-text-wrap">
        <span class="brand-sub-dots">••••</span>
        <span class="brand-name">Miền</span>
      </div>
    </div>

    <div class="user-box">
      <div class="user-avatar">👤</div>
      <div class="user-info">
        <span class="user-name" id="userNameDisplay">Người chơi</span>
        <span class="user-bal" id="balanceDisplay">...</span>
      </div>
    </div>
  </div>

  <div class="app-container">
    <!-- THANH CHỌN NGÀY & MIỀN -->
    <div class="selector-bar">
      <div class="sel-card">
        <div class="sel-date-row">
          <span>📅</span>
          <span id="dateMainLabel">T5, 03-12-2026</span>
        </div>
        <div class="sel-sub" id="dateSubLabel">hôm nay</div>
        <select class="hidden-select" id="dateSelect" onchange="onDateChange()"></select>
      </div>

      <div class="sel-card">
        <div class="sel-region-main" id="regionMainLabel">Miền Bắc</div>
        <div class="sel-sub" id="regionSubLabel">Xổ số Miền Bắc</div>
        <select class="hidden-select" id="regionSelect" onchange="onRegionChange()">
          <option value="MB">Miền Bắc - Xổ số Miền Bắc</option>
          <option value="MT">Miền Trung - Xổ số Miền Trung</option>
          <option value="MN">Miền Nam - Xổ số Miền Nam</option>
        </select>
      </div>
    </div>

    <!-- VIEW 1: ĐÁNH ĐỀ -->
    <div id="viewBetting">
      <!-- CHỌN LOẠI CƯỢC -->
      <div class="mode-strip">
        <div class="mode-pill active" data-mode="LO2" onclick="selectMode('LO2')">
          <div class="mode-pill-title">Lô 2 số</div>
          <div class="mode-pill-rate">1:99</div>
        </div>
        <div class="mode-pill" data-mode="LO3" onclick="selectMode('LO3')">
          <div class="mode-pill-title">Lô 3 số</div>
          <div class="mode-pill-rate">1:900</div>
        </div>
        <div class="mode-pill" data-mode="XIEN2" onclick="selectMode('XIEN2')">
          <div class="mode-pill-title">Xiên 2</div>
          <div class="mode-pill-rate">1:17</div>
        </div>
        <div class="mode-pill" data-mode="XIEN3" onclick="selectMode('XIEN3')">
          <div class="mode-pill-title">Xiên 3</div>
          <div class="mode-pill-rate">1:65</div>
        </div>
        <div class="mode-pill" onclick="toggleAllModes()">
          <div class="mode-pill-title">Tất cả</div>
          <div class="mode-all-count">10</div>
          <div class="mode-all-arrow">▼</div>
        </div>
      </div>

      <!-- NGĂN MỞ RỘNG 10 LOẠI CƯỢC -->
      <div class="all-modes-drawer" id="allModesDrawer">
        <div class="drawer-mode-btn active" data-mode="LO2" onclick="selectMode('LO2')">Lô 2 số (1:99)</div>
        <div class="drawer-mode-btn" data-mode="LO3" onclick="selectMode('LO3')">Lô 3 số (1:900)</div>
        <div class="drawer-mode-btn" data-mode="XIEN2" onclick="selectMode('XIEN2')">Xiên 2 (1:17)</div>
        <div class="drawer-mode-btn" data-mode="XIEN3" onclick="selectMode('XIEN3')">Xiên 3 (1:65)</div>
        <div class="drawer-mode-btn" data-mode="XIEN4" onclick="selectMode('XIEN4')">Xiên 4 (1:250)</div>
        <div class="drawer-mode-btn" data-mode="DE_DB" onclick="selectMode('DE_DB')">Đề đặc biệt (1:99)</div>
        <div class="drawer-mode-btn" data-mode="DE_DAU" onclick="selectMode('DE_DAU')">Đề đầu (1:99)</div>
        <div class="drawer-mode-btn" data-mode="DAU" onclick="selectMode('DAU')">Đầu (1:9.9)</div>
        <div class="drawer-mode-btn" data-mode="DUOI" onclick="selectMode('DUOI')">Đuôi (1:9.9)</div>
        <div class="drawer-mode-btn" data-mode="3CANG_DB" onclick="selectMode('3CANG_DB')">3 Càng ĐB (1:900)</div>
      </div>

      <!-- THANH TỈ LỆ & CÁCH CHƠI -->
      <div class="rate-bar">
        <span id="rateBarText">Tỉ lệ 1 : 99</span>
        <span class="how-to-btn" onclick="toggleHowTo()">Cách chơi ⌄</span>
      </div>
      <div class="how-to-box" id="howToBox">
        Nhập các con số cách nhau bằng dấu cách hoặc dấu phẩy (VD: 68 86 99), hoặc chuyển sang tab <b>Chọn nhanh</b> / <b>Chọn số</b> để tích trực tiếp trên bảng.
      </div>

      <!-- CARD NHẬP SỐ & ĐẶT CƯỢC -->
      <div class="main-card">
        <div class="seg-tabs">
          <button type="button" class="seg-btn active" id="segInput" onclick="switchInputTab('input')">Nhập số</button>
          <button type="button" class="seg-btn" id="segQuick" onclick="switchInputTab('quick')">Chọn nhanh</button>
          <button type="button" class="seg-btn" id="segGrid" onclick="switchInputTab('grid')">Chọn số</button>
        </div>

        <!-- TAB 1: NHẬP SỐ -->
        <div id="tabInputPanel">
          <div class="input-label">Nhập số của bạn:</div>
          <input
            type="text"
            class="num-textarea"
            id="manualInput"
            placeholder="Nhập số có 2 chữ số và nhỏ hơn 100"
            oninput="syncFromManualInput()"
          />
        </div>

        <!-- TAB 2: CHỌN NHANH -->
        <div class="quick-panel" id="tabQuickPanel">
          <div class="quick-group-title">Chọn nhanh theo bộ:</div>
          <div class="quick-tags">
            <div class="q-tag" onclick="pickQuickSet('CHAN_CHAN')">Chẵn - Chẵn</div>
            <div class="q-tag" onclick="pickQuickSet('LE_LE')">Lẻ - Lẻ</div>
            <div class="q-tag" onclick="pickQuickSet('CHAN_LE')">Chẵn - Lẻ</div>
            <div class="q-tag" onclick="pickQuickSet('LE_CHAN')">Lẻ - Chẵn</div>
            <div class="q-tag" onclick="pickQuickSet('KEP')">Kép bằng (00-99)</div>
            <div class="q-tag" onclick="pickQuickSet('TAI')">Tài (50-99)</div>
            <div class="q-tag" onclick="pickQuickSet('XIU')">Xỉu (00-49)</div>
          </div>
          <div class="quick-group-title">Chọn theo Đầu (0 - 9):</div>
          <div class="quick-tags" id="headQuickTags"></div>
        </div>

        <!-- TAB 3: CHỌN SỐ -->
        <div class="grid-panel" id="tabGridPanel">
          <div class="hundreds-bar" id="hundredsBar"></div>
          <div class="num-grid" id="numGrid"></div>
        </div>

        <!-- THÔNG TIN VÉ ĐANG CHỌN -->
        <div class="ticket-meta-row">
          <span id="metaRegionName">Miền Bắc</span>
          <span id="metaDateText">03-12-2026</span>
        </div>
        <div class="ticket-mode-line">
          <span>★</span>
          <span id="metaModeName">Lô 2 số</span>
          <span class="rate-highlight" id="metaRateAt">@99</span>
        </div>

        <div class="picked-display-box" id="pickedDisplayBox">
          <span class="empty-hint">Vui lòng chọn số</span>
        </div>

        <!-- TIỀN ĐÁNH 1 CON (K) & TỔNG TIỀN (K) -->
        <div class="money-grid">
          <div class="money-col">
            <label>Tiền đánh 1 con (K)</label>
            <div class="money-input-wrap">
              <input
                type="number"
                inputmode="numeric"
                class="money-input"
                id="betPerNumInput"
                value="1"
                min="1"
                max="10000000"
                oninput="updateCalculations()"
              />
              <span class="clear-x" onclick="clearBetInput()">✕</span>
            </div>
          </div>
          <div class="money-col">
            <label>Tổng tiền (K)</label>
            <div class="money-input-wrap">
              <input type="text" class="money-input" id="totalBetInput" value="0" readonly />
            </div>
          </div>
        </div>
        <div class="max-bet-note">Tối đa: 10.000.000 K</div>

        <!-- BẢNG CHI TIẾT CƯỢC -->
        <div class="summary-box">
          <div class="sum-row">
            <span>Tỉ lệ</span>
            <span class="sum-val red" id="sumRate">@99</span>
          </div>
          <div class="sum-row">
            <span>Tiền đánh/1 con</span>
            <span class="sum-val" id="sumPerNum">1<br>K</span>
          </div>
          <div class="sum-row">
            <span>Tổng tiền đánh</span>
            <span class="sum-val" id="sumTotalBet">0<br>K</span>
          </div>
          <div class="sum-row">
            <span>Tiền thắng/1 con</span>
            <span class="sum-val red" id="sumWinPerNum">99<br>K</span>
          </div>
        </div>

        <!-- 2 NÚT AUTO BET & ĐẶT CƯỢC -->
        <div class="action-row">
          <button type="button" class="btn-autobet" onclick="autoPickRandom()">
            <span class="new-badge">NEW</span>
            AUTO BET
          </button>
          <button type="button" class="btn-submit" id="submitBtn" onclick="submitTicket()">
            ĐẶT CƯỢC
          </button>
        </div>

        <div class="toast-msg" id="toastMsg"></div>
      </div>
    </div>

    <!-- VIEW 2: VÉ ĐÃ MUA -->
    <div class="sub-view" id="viewTickets">
      <div class="sub-title">
        <span>🎫 VÉ ĐÃ MUA</span>
        <span style="font-size:11.5px;color:#888;" id="ticketCountBadge">0 vé</span>
      </div>
      <div id="ticketListContainer">
        <div style="text-align:center;color:#999;font-size:12.5px;padding:24px 0;">Chưa có vé nào được ghi.</div>
      </div>
    </div>

    <!-- VIEW 3: KẾT QUẢ -->
    <div class="sub-view" id="viewResults">
      <div class="sub-title">
        <span>📅 KẾT QUẢ XỔ SỐ</span>
        <span style="font-size:11.5px;color:#e62e2d;" id="kqRegionTag">Miền Bắc</span>
      </div>
      <table class="kq-table">
        <tr><td class="kq-prize">Đặc Biệt</td><td class="kq-nums kq-db">84968</td></tr>
        <tr><td class="kq-prize">Giải Nhất</td><td class="kq-nums">51204</td></tr>
        <tr><td class="kq-prize">Giải Nhì</td><td class="kq-nums">39412 - 70855</td></tr>
        <tr><td class="kq-prize">Giải Ba</td><td class="kq-nums">12098 - 64321 - 88710<br>45902 - 73166 - 29044</td></tr>
        <tr><td class="kq-prize">Giải Tư</td><td class="kq-nums">4182 - 9037 - 5521 - 6890</td></tr>
        <tr><td class="kq-prize">Giải Năm</td><td class="kq-nums">7319 - 2840 - 6153<br>9402 - 1788 - 3654</td></tr>
        <tr><td class="kq-prize">Giải Sáu</td><td class="kq-nums">819 - 405 - 672</td></tr>
        <tr><td class="kq-prize">Giải Bảy</td><td class="kq-nums">68 - 19 - 44 - 86</td></tr>
      </table>
    </div>

    <!-- VIEW 4: THỐNG KÊ -->
    <div class="sub-view" id="viewStats">
      <div class="sub-title"><span>📊 THỐNG KÊ LÔ GAN & VỀ NHIỀU</span></div>
      <div class="ticket-card">
        <b>🔥 Lô về nhiều nhất 30 ngày qua:</b><br>
        Số <b>68</b> (14 lần) • Số <b>86</b> (12 lần) • Số <b>29</b> (11 lần) • Số <b>79</b> (11 lần)
      </div>
      <div class="ticket-card">
        <b>❄️ Lô gan lâu chưa về:</b><br>
        Số <b>14</b> (19 ngày) • Số <b>53</b> (16 ngày) • Số <b>07</b> (15 ngày) • Số <b>91</b> (14 ngày)
      </div>
    </div>

    <!-- VIEW 5: BÀN ĐỀ -->
    <div class="sub-view" id="viewChat">
      <div class="sub-title"><span>💬 PHÒNG BÀN ĐỀ & SOI CẦU</span></div>
      <div class="ticket-card">
        <b style="color:#e62e2d;">Cao thủ Thần Tài:</b> Hôm nay cầu chạm 6 - 8 đẹp cực kỳ anh em tham khảo bạch thủ <b>68</b> nhé!
      </div>
      <div class="ticket-card">
        <b style="color:#0984e3;">Hoàng Tử Số:</b> Xiên 2 cặp <b>68 - 86</b> và <b>39 - 79</b> khung 2 ngày tự tin nổ.
      </div>
    </div>
  </div>

  <!-- BOTTOM NAVIGATION -->
  <div class="bottom-nav">
    <div class="nav-item active" data-nav="bet" onclick="switchBottomNav('bet')">
      <span class="nav-icon">🎱</span>
      <span>Đánh đề</span>
    </div>
    <div class="nav-item" data-nav="tickets" onclick="switchBottomNav('tickets')">
      <span class="nav-icon">🎫</span>
      <span>Vé đã mua</span>
    </div>
    <div class="nav-item" data-nav="results" onclick="switchBottomNav('results')">
      <span class="nav-icon">📅</span>
      <span>Kết quả</span>
    </div>
    <div class="nav-item" data-nav="stats" onclick="switchBottomNav('stats')">
      <span class="nav-icon">📊</span>
      <span>Thống kê</span>
    </div>
    <div class="nav-item" data-nav="chat" onclick="switchBottomNav('chat')">
      <span class="nav-icon">💬</span>
      <span>Bàn đề</span>
    </div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) {
      tg.ready();
      tg.expand();
      if (typeof tg.disableVerticalSwipes === "function") {
        tg.disableVerticalSwipes();
      }
      if (typeof tg.disableClosingConfirmation === "function") {
        tg.disableClosingConfirmation();
      } else if (typeof tg.enableClosingConfirmation === "function") {
        tg.enableClosingConfirmation(false);
      }
      tg.isClosingConfirmationEnabled = false;
      if (typeof tg.onEvent === "function") {
        tg.onEvent("viewportChanged", (e) => {
          if (e && e.isStateStable && !tg.isExpanded) {
            tg.expand();
          }
        });
      }
    }
    // Chặn thao tác vuốt xuống ở mép trên làm đóng/thu nhỏ Telegram Mini App
    (function preventSwipeClose() {
      let startY = 0;
      document.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches.length === 1) {
          startY = e.touches[0].clientY;
        }
      }, { passive: true });
      document.addEventListener("touchmove", (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        const currentY = e.touches[0].clientY;
        const deltaY = currentY - startY;
        const scrollable = e.target && e.target.closest ? e.target.closest(".chat-feed, .xd-cau-grid-wrap, .tx-cau-grid-wrap, .hundreds-bar, .sub-view") : null;
        if (scrollable) {
          if (scrollable.scrollTop <= 0 && deltaY > 0 && window.scrollY <= 0) {
            e.preventDefault();
          }
          return;
        }
        if (window.scrollY <= 0 && deltaY > 0) {
          e.preventDefault();
        }
      }, { passive: false });
    })();


    const urlParams = new URLSearchParams(window.location.search);
    function resolveUserId() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        return String(tg.initDataUnsafe.user.id);
      }
      const q = urlParams.get("uid");
      if (q && q !== "undefined" && q !== "null") return String(q);
      return "guest_demo";
    }
    function resolveUserName() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        const u = tg.initDataUnsafe.user;
        return u.username || [u.first_name, u.last_name].filter(Boolean).join(" ") || ("ID " + u.id);
      }
      const uid = resolveUserId();
      return uid.startsWith("guest") ? "Khách chơi" : ("ID " + uid);
    }
    function getInitDataRaw() {
      return (tg && tg.initData) ? tg.initData : "";
    }

    const MODES = {
      LO2: { name: "Lô 2 số", rate: 99, digits: 2, unitCost: 1 },
      LO3: { name: "Lô 3 số", rate: 900, digits: 3, unitCost: 1 },
      XIEN2: { name: "Xiên 2", rate: 17, digits: 2, unitCost: 1 },
      XIEN3: { name: "Xiên 3", rate: 65, digits: 2, unitCost: 1 },
      XIEN4: { name: "Xiên 4", rate: 250, digits: 2, unitCost: 1 },
      DE_DB: { name: "Đề đặc biệt", rate: 99, digits: 2, unitCost: 1 },
      DE_DAU: { name: "Đề đầu", rate: 99, digits: 2, unitCost: 1 },
      DAU: { name: "Đầu", rate: 9.9, digits: 1, unitCost: 1 },
      DUOI: { name: "Đuôi", rate: 9.9, digits: 1, unitCost: 1 },
      "3CANG_DB": { name: "3 Càng ĐB", rate: 900, digits: 3, unitCost: 1 }
    };

    const REGIONS = {
      MB: { name: "Miền Bắc", sub: "Xổ số Miền Bắc" },
      MT: { name: "Miền Trung", sub: "Xổ số Miền Trung" },
      MN: { name: "Miền Nam", sub: "Xổ số Miền Nam" }
    };

    let currentRegion = "MB";
    let currentMode = "LO2";
    let currentInputTab = "input";
    let currentHundred = 0;
    let pickedNumbers = [];
    let userBalance = 0;
    let selectedDateStr = "";

    function fmtKBalance(vnd) {
      const k = Number(vnd || 0) / 1000;
      if (k >= 1000) {
        return (k / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " M";
      }
      return k.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " K";
    }

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }

    function initDates() {
      const sel = document.getElementById("dateSelect");
      const days = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
      const subLabels = ["hôm nay", "ngày mai", "ngày kia"];
      const now = new Date();
      let opts = "";
      for (let i = 0; i < 3; i++) {
        const d = new Date(now.getTime() + i * 86400000);
        const dd = String(d.getDate()).padStart(2, "0");
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const yyyy = d.getFullYear();
        const dow = days[d.getDay()];
        const dateOnly = \`\${dd}-\${mm}-\${yyyy}\`;
        const fullLabel = \`\${dow}, \${dateOnly}\`;
        opts += \`<option value="\${dateOnly}|\${fullLabel}|\${subLabels[i]}">\${fullLabel} (\${subLabels[i]})</option>\`;
        if (i === 0) {
          selectedDateStr = dateOnly;
          document.getElementById("dateMainLabel").textContent = fullLabel;
          document.getElementById("dateSubLabel").textContent = subLabels[i];
          document.getElementById("metaDateText").textContent = dateOnly;
        }
      }
      sel.innerHTML = opts;
    }

    function onDateChange() {
      const val = document.getElementById("dateSelect").value;
      const [dateOnly, fullLabel, sub] = val.split("|");
      selectedDateStr = dateOnly;
      document.getElementById("dateMainLabel").textContent = fullLabel;
      document.getElementById("dateSubLabel").textContent = sub;
      document.getElementById("metaDateText").textContent = dateOnly;
    }

    function onRegionChange() {
      const r = document.getElementById("regionSelect").value;
      currentRegion = r;
      document.getElementById("regionMainLabel").textContent = REGIONS[r].name;
      document.getElementById("regionSubLabel").textContent = REGIONS[r].sub;
      document.getElementById("metaRegionName").textContent = REGIONS[r].name;
      document.getElementById("kqRegionTag").textContent = REGIONS[r].name;
    }

    function selectMode(modeKey) {
      currentMode = modeKey;
      const m = MODES[modeKey];
      document.querySelectorAll(".mode-pill[data-mode]").forEach(el => {
        el.classList.toggle("active", el.dataset.mode === modeKey);
      });
      document.querySelectorAll(".drawer-mode-btn").forEach(el => {
        el.classList.toggle("active", el.dataset.mode === modeKey);
      });
      document.getElementById("allModesDrawer").classList.remove("open");

      document.getElementById("rateBarText").textContent = \`Tỉ lệ 1 : \${m.rate}\`;
      document.getElementById("metaModeName").textContent = m.name;
      document.getElementById("metaRateAt").textContent = \`@\${m.rate}\`;
      document.getElementById("sumRate").textContent = \`@\${m.rate}\`;

      const inp = document.getElementById("manualInput");
      if (m.digits === 3) {
        inp.placeholder = "Nhập số có 3 chữ số (VD: 168, 779)";
      } else if (m.digits === 1) {
        inp.placeholder = "Nhập số có 1 chữ số (0 - 9)";
      } else {
        inp.placeholder = "Nhập số có 2 chữ số và nhỏ hơn 100";
      }

      pickedNumbers = [];
      inp.value = "";
      currentHundred = 0;
      renderGrid();
      renderPickedDisplay();
      updateCalculations();
    }

    function toggleAllModes() {
      document.getElementById("allModesDrawer").classList.toggle("open");
    }

    function toggleHowTo() {
      document.getElementById("howToBox").classList.toggle("open");
    }

    function switchInputTab(tab) {
      currentInputTab = tab;
      document.getElementById("segInput").classList.toggle("active", tab === "input");
      document.getElementById("segQuick").classList.toggle("active", tab === "quick");
      document.getElementById("segGrid").classList.toggle("active", tab === "grid");

      document.getElementById("tabInputPanel").style.display = tab === "input" ? "block" : "none";
      document.getElementById("tabQuickPanel").style.display = tab === "quick" ? "block" : "none";
      document.getElementById("tabGridPanel").style.display = tab === "grid" ? "block" : "none";

      if (tab === "grid") renderGrid();
    }

    function normalizeNumber(rawStr) {
      const digits = MODES[currentMode].digits;
      const clean = rawStr.replace(/\\D/g, "");
      if (!clean) return null;
      if (digits === 1) return clean.slice(-1);
      if (digits === 3) return clean.slice(-3).padStart(3, "0");
      return clean.slice(-2).padStart(2, "0");
    }

    function syncFromManualInput() {
      const raw = document.getElementById("manualInput").value || "";
      const parts = raw.split(/[^0-9]+/).filter(Boolean);
      const unique = [];
      parts.forEach(p => {
        const n = normalizeNumber(p);
        if (n && !unique.includes(n)) unique.push(n);
      });
      pickedNumbers = unique;
      renderPickedDisplay();
      updateCalculations();
    }

    function renderQuickHeads() {
      const box = document.getElementById("headQuickTags");
      let html = "";
      for (let h = 0; h <= 9; h++) {
        html += \`<div class="q-tag" onclick="pickHead(\${h})">Đầu \${h}</div>\`;
      }
      box.innerHTML = html;
    }

    function pickHead(h) {
      const digits = MODES[currentMode].digits;
      if (digits !== 2) {
        setToast("Chọn nhanh chỉ áp dụng cho số 2 chữ số!", "err");
        return;
      }
      for (let i = 0; i <= 9; i++) {
        const s = \`\${h}\${i}\`;
        if (!pickedNumbers.includes(s)) pickedNumbers.push(s);
      }
      syncManualTextFromPicked();
      renderPickedDisplay();
      updateCalculations();
    }

    function pickQuickSet(type) {
      const digits = MODES[currentMode].digits;
      if (digits !== 2) {
        setToast("Chọn nhanh chỉ áp dụng cho số 2 chữ số!", "err");
        return;
      }
      const res = [];
      for (let i = 0; i < 100; i++) {
        const a = Math.floor(i / 10);
        const b = i % 10;
        const s = String(i).padStart(2, "0");
        if (type === "CHAN_CHAN" && a % 2 === 0 && b % 2 === 0) res.push(s);
        if (type === "LE_LE" && a % 2 === 1 && b % 2 === 1) res.push(s);
        if (type === "CHAN_LE" && a % 2 === 0 && b % 2 === 1) res.push(s);
        if (type === "LE_CHAN" && a % 2 === 1 && b % 2 === 0) res.push(s);
        if (type === "KEP" && a === b) res.push(s);
        if (type === "TAI" && i >= 50) res.push(s);
        if (type === "XIU" && i < 50) res.push(s);
      }
      pickedNumbers = res;
      syncManualTextFromPicked();
      renderPickedDisplay();
      updateCalculations();
    }

    function renderGrid() {
      const digits = MODES[currentMode].digits;
      const hBar = document.getElementById("hundredsBar");
      const grid = document.getElementById("numGrid");

      if (digits === 3) {
        hBar.style.display = "flex";
        let hHtml = "";
        for (let h = 0; h <= 9; h++) {
          hHtml += \`<div class="h-tab \${currentHundred === h ? "active" : ""}" onclick="setHundred(\${h})">\${h}00-\${h}99</div>\`;
        }
        hBar.innerHTML = hHtml;
      } else {
        hBar.style.display = "none";
      }

      const maxCount = digits === 1 ? 10 : 100;
      let html = "";
      for (let i = 0; i < maxCount; i++) {
        let s = "";
        if (digits === 1) s = String(i);
        else if (digits === 3) s = String(currentHundred * 100 + i).padStart(3, "0");
        else s = String(i).padStart(2, "0");

        const picked = pickedNumbers.includes(s) ? "picked" : "";
        html += \`<div class="num-cell \${picked}" onclick="toggleGridNum('\${s}')">\${s}</div>\`;
      }
      grid.innerHTML = html;
    }

    function setHundred(h) {
      currentHundred = h;
      renderGrid();
    }

    function toggleGridNum(s) {
      const idx = pickedNumbers.indexOf(s);
      if (idx >= 0) pickedNumbers.splice(idx, 1);
      else pickedNumbers.push(s);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      syncManualTextFromPicked();
      renderGrid();
      renderPickedDisplay();
      updateCalculations();
    }

    function removePickedNum(s) {
      pickedNumbers = pickedNumbers.filter(x => x !== s);
      syncManualTextFromPicked();
      renderGrid();
      renderPickedDisplay();
      updateCalculations();
    }

    function syncManualTextFromPicked() {
      document.getElementById("manualInput").value = pickedNumbers.join(" ");
    }

    function renderPickedDisplay() {
      const box = document.getElementById("pickedDisplayBox");
      if (!pickedNumbers.length) {
        box.innerHTML = '<span class="empty-hint">Vui lòng chọn số</span>';
        return;
      }
      box.innerHTML = pickedNumbers.map(n => \`
        <span class="picked-chip">\${n} <span onclick="removePickedNum('\${n}')">×</span></span>
      \`).join("");
    }

    function clearBetInput() {
      const inp = document.getElementById("betPerNumInput");
      inp.value = "";
      inp.focus();
      updateCalculations();
    }

    function updateCalculations() {
      const m = MODES[currentMode];
      const betK = Math.max(0, parseInt(document.getElementById("betPerNumInput").value, 10) || 0);
      const count = pickedNumbers.length;
      const totalK = count * betK * m.unitCost;
      const winPerNumK = Math.round(betK * m.rate * 10) / 10;

      document.getElementById("totalBetInput").value = fmtNum(totalK);
      document.getElementById("sumPerNum").innerHTML = \`\${fmtNum(betK)}<br>K\`;
      document.getElementById("sumTotalBet").innerHTML = \`\${fmtNum(totalK)}<br>K\`;
      document.getElementById("sumWinPerNum").innerHTML = \`\${fmtNum(winPerNumK)}<br>K\`;

      const submitBtn = document.getElementById("submitBtn");
      submitBtn.classList.toggle("ready", count > 0 && betK > 0);
    }

    function autoPickRandom() {
      const digits = MODES[currentMode].digits;
      const need = currentMode === "XIEN2" ? 2 : currentMode === "XIEN3" ? 3 : currentMode === "XIEN4" ? 4 : 1;
      const maxVal = digits === 1 ? 10 : digits === 3 ? 1000 : 100;
      const res = [];
      while (res.length < need) {
        const r = Math.floor(Math.random() * maxVal);
        const s = digits === 1 ? String(r) : digits === 3 ? String(r).padStart(3, "0") : String(r).padStart(2, "0");
        if (!res.includes(s)) res.push(s);
      }
      pickedNumbers = res;
      syncManualTextFromPicked();
      renderGrid();
      renderPickedDisplay();
      updateCalculations();
      setToast(\`🎲 Auto Bet đã chọn ngẫu nhiên: \${res.join(", ")}\`, "ok");
    }

    function setToast(msg, type = "") {
      const el = document.getElementById("toastMsg");
      el.className = "toast-msg" + (type ? " " + type : "");
      el.textContent = msg;
    }

    function renderTickets(tickets) {
      const box = document.getElementById("ticketListContainer");
      const badge = document.getElementById("ticketCountBadge");
      const list = Array.isArray(tickets) ? tickets : [];
      badge.textContent = \`\${list.length} vé\`;
      if (!list.length) {
        box.innerHTML = '<div style="text-align:center;color:#999;font-size:12.5px;padding:24px 0;">Chưa có vé nào được ghi.</div>';
        return;
      }
      box.innerHTML = list.map(t => \`
        <div class="ticket-card">
          <div style="display:flex;justify-content:space-between;">
            <b>\${t.regionName} • \${t.modeName}</b>
            <span style="color:#e62e2d;font-weight:800;">#\${t.id}</span>
          </div>
          <div>Số đánh: <b style="color:#d63031;">\${(t.numbers || []).join(", ")}</b></div>
          <div style="display:flex;justify-content:space-between;margin-top:3px;">
            <span>Tổng cược: <b>\${fmtNum(Math.round((t.totalCost || 0) / 1000))} K</b></span>
            <span style="color:#16a34a;font-weight:700;">\${t.status || "Đang chờ"}</span>
          </div>
        </div>
      \`).join("");
    }

    async function loadState() {
      document.getElementById("userNameDisplay").textContent = resolveUserName();
      try {
        const res = await fetch("/api/lode/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (data.ok) {
          userBalance = Number(data.balance || 0);
          document.getElementById("balanceDisplay").textContent = fmtKBalance(userBalance);
          renderTickets(data.tickets || []);
        }
      } catch (e) {}
    }

    async function submitTicket() {
      if (!pickedNumbers.length) {
        setToast("⚠️ Vui lòng chọn ít nhất 1 con số!", "err");
        return;
      }
      const betK = parseInt(document.getElementById("betPerNumInput").value, 10) || 0;
      if (betK < 1) {
        setToast("⚠️ Tiền đánh 1 con tối thiểu 1 K!", "err");
        return;
      }
      if (currentMode === "XIEN2" && pickedNumbers.length < 2) {
        setToast("⚠️ Xiên 2 cần chọn tối thiểu 2 số!", "err");
        return;
      }
      if (currentMode === "XIEN3" && pickedNumbers.length < 3) {
        setToast("⚠️ Xiên 3 cần chọn tối thiểu 3 số!", "err");
        return;
      }
      if (currentMode === "XIEN4" && pickedNumbers.length < 4) {
        setToast("⚠️ Xiên 4 cần chọn tối thiểu 4 số!", "err");
        return;
      }

      const btn = document.getElementById("submitBtn");
      btn.disabled = true;
      try {
        const res = await fetch("/api/lode/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveUserId(),
            initData: getInitDataRaw(),
            region: currentRegion,
            mode: currentMode,
            numbers: pickedNumbers,
            chip: betK * 1000,
            betDate: selectedDateStr
          })
        });
        const data = await res.json();
        if (!data.ok) {
          setToast(data.error || "Không thể đặt cược!", "err");
        } else {
          userBalance = Number(data.balance || 0);
          document.getElementById("balanceDisplay").textContent = fmtKBalance(userBalance);
          renderTickets(data.tickets || []);
          pickedNumbers = [];
          document.getElementById("manualInput").value = "";
          renderGrid();
          renderPickedDisplay();
          updateCalculations();
          const spentK = Math.round(Number(data.totalCost || 0) / 1000);
          setToast(\`✅ Đặt cược thành công (-\${fmtNum(spentK)} K)!\`, "ok");
          if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        }
      } catch (e) {
        setToast("Lỗi kết nối máy chủ!", "err");
      } finally {
        btn.disabled = false;
      }
    }

    function switchBottomNav(tab) {
      document.querySelectorAll(".nav-item").forEach(el => {
        el.classList.toggle("active", el.dataset.nav === tab);
      });
      document.getElementById("viewBetting").style.display = tab === "bet" ? "block" : "none";
      document.getElementById("viewTickets").classList.toggle("active", tab === "tickets");
      document.getElementById("viewResults").classList.toggle("active", tab === "results");
      document.getElementById("viewStats").classList.toggle("active", tab === "stats");
      document.getElementById("viewChat").classList.toggle("active", tab === "chat");
    }

    initDates();
    renderQuickHeads();
    renderGrid();
    updateCalculations();
    loadState();
  </script>
</body>
</html>`;

const MEMORY_LODE_TICKETS = new Map();

async function getUserLodeTickets(uid, env) {
  const key = `LODE_TICKETS_${uid}`;
  if (env.BOT_KV) {
    try {
      const saved = await env.BOT_KV.get(key, { type: "json" });
      if (Array.isArray(saved)) return saved;
    } catch (e) {}
  }
  return MEMORY_LODE_TICKETS.get(key) || [];
}

async function saveUserLodeTickets(uid, tickets, env) {
  const key = `LODE_TICKETS_${uid}`;
  const trimmed = tickets.slice(0, 30);
  MEMORY_LODE_TICKETS.set(key, trimmed);
  if (env.BOT_KV) {
    try {
      await env.BOT_KV.put(key, JSON.stringify(trimmed), { expirationTtl: 86400 * 3 });
    } catch (e) {}
  }
}

export async function handleLodeApi(pathname, request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);

  if (pathname === "/api/lode/state") {
    const [balance, tickets] = await Promise.all([
      getUserBalance(userId, config, env),
      getUserLodeTickets(userId, env),
    ]);
    return new Response(JSON.stringify({ ok: true, balance, tickets }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (pathname === "/api/lode/bet") {
    if (config.maintenance_mode && !isAdmin(userId, env)) {
      return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const modeMap = {
      LO2: { name: "Lô 2 số", minNums: 1 },
      LO3: { name: "Lô 3 số", minNums: 1 },
      XIEN2: { name: "Xiên 2", minNums: 2 },
      XIEN3: { name: "Xiên 3", minNums: 3 },
      XIEN4: { name: "Xiên 4", minNums: 4 },
      DE_DB: { name: "Đề đặc biệt", minNums: 1 },
      DE_DAU: { name: "Đề đầu", minNums: 1 },
      DAU: { name: "Đầu", minNums: 1 },
      DUOI: { name: "Đuôi", minNums: 1 },
      "3CANG_DB": { name: "3 Càng ĐB", minNums: 1 },
    };

    const region = ["MB", "MT", "MN"].includes(body.region) ? body.region : "MB";
    const mode = modeMap[body.mode] ? body.mode : "LO2";
    const numbers = Array.isArray(body.numbers) ? body.numbers.map(String).slice(0, 100) : [];
    const chip = Math.max(1000, parseInt(body.chip, 10) || 1000);

    if (!numbers.length) {
      return new Response(JSON.stringify({ ok: false, error: "Vui lòng chọn số!" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (numbers.length < modeMap[mode].minNums) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: `${modeMap[mode].name} cần chọn tối thiểu ${modeMap[mode].minNums} số!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const totalCost = numbers.length * chip;
    const currentBalance = await getUserBalance(userId, config, env);

    if (currentBalance < totalCost) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${Math.floor(currentBalance / 1000).toLocaleString("vi-VN")} K)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const newBalance = Math.max(0, currentBalance - totalCost);
    await setUserBalance(userId, newBalance, env);

    const regionNames = { MB: "Miền Bắc", MT: "Miền Trung", MN: "Miền Nam" };

    const tickets = await getUserLodeTickets(userId, env);
    tickets.unshift({
      id: "LD" + Date.now().toString().slice(-7),
      region,
      regionName: regionNames[region],
      mode,
      modeName: modeMap[mode].name,
      numbers,
      chip,
      totalCost,
      status: "⏳ Chờ quay thưởng 18h30",
      createdAt: Date.now(),
    });
    await saveUserLodeTickets(userId, tickets, env);

    return new Response(
      JSON.stringify({
        ok: true,
        totalCost,
        balance: newBalance,
        tickets,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(JSON.stringify({ ok: false, error: "Not found" }), {
    status: 404,
    headers: { "Content-Type": "application/json" },
  });
}
