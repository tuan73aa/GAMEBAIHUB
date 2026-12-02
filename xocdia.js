// =========================================================================
// MODULE GAME XÓC ĐĨA (TÁCH RIÊNG - LIÊN KẾT ĐỒNG BỘ VỚI INDEX.JS)
// =========================================================================

export const XOCDIA_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Xóc Đĩa - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #07090e;
      --panel: #12151e;
      --panel-2: #1a1f2d;
      --gold: #f6c453;
      --gold-bright: #ffe699;
      --gold-dark: #9c6b14;
      --text: #f9fafb;
      --muted: #9ca3af;
      --green: #10b981;
      --red: #ef4444;
    }
    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 50% 18%, rgba(245, 158, 11, 0.16), transparent 46%),
        radial-gradient(circle at 50% 82%, rgba(217, 119, 6, 0.14), transparent 55%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 24px;
      overflow-x: hidden;
    }

    /* TOP BAR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.18);
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-title {
      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.4px;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.2), rgba(156, 107, 20, 0.16));
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 13px;
      font-weight: 800;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .app-wrap {
      max-width: 440px;
      margin: 0 auto;
      padding: 8px 10px 0;
    }

    /* BANNER TIÊU ĐỀ */
    .banner-header {
      position: relative;
      text-align: center;
      margin-bottom: 6px;
      padding-top: 2px;
    }
    .hero-taixiu {
      margin: 2px 0 0;
      font-size: 30px;
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fff6c2 0%, #f7c948 45%, #b4690e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.85));
    }
    .session-meta {
      margin-top: 4px;
      font-size: 11px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .live-pill {
      background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(16, 185, 129, 0.5);
      color: #6ee7b7;
      border-radius: 999px;
      padding: 1px 8px;
      font-size: 10px;
      font-weight: 800;
    }

    /* KHUNG BÀN CƯỢC CHÍNH (CÂN ĐỐI 3 CỘT KHÔNG BỊ LỆCH KHUNG) */
    .table-board {
      position: relative;
      overflow: hidden;
      background-color: #16181f;
      background-image:
        linear-gradient(180deg, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.52) 100%),
        url("__CHIEU_BG_URL__");
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      border: 2px solid rgba(246, 196, 83, 0.72);
      border-radius: 24px;
      padding: 10px 8px 12px;
      box-shadow:
        0 14px 34px rgba(0, 0, 0, 0.78),
        inset 0 0 24px rgba(0, 0, 0, 0.45);
    }

    /* DÒNG TRẠNG THÁI: CHỈ HIỆN "BẮT ĐẦU CƯỢC" KHI ĐẬY NẮP LẠI */
    .status-strip {
      text-align: center;
      font-size: 11.5px;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.68);
      border: 1px solid rgba(246, 196, 83, 0.45);
      border-radius: 999px;
      padding: 3px 12px;
      margin: 0 auto 8px;
      width: fit-content;
      min-height: 22px;
      letter-spacing: 0.4px;
      transition: opacity 0.2s ease;
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }

    /* 3 CỘT CÂN ĐỐI TUYỆT ĐỐI TRONG MỌI MÀN HÌNH IPHONE (KHÔNG TRÀN NGANG) */
    .arena-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 128px minmax(0, 1fr);
      align-items: center;
      gap: 5px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      width: 128px;
    }

    /* KHU VỰC ĐĨA SỨ + XÚC XẮC + BÁT ÚP */
    .plate-arena {
      position: relative;
      width: 126px;
      height: 126px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 5;
      flex-shrink: 0;
    }

    .ceramic-plate {
      position: relative;
      width: 122px;
      height: 122px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 62%, #94a3b8 100%);
      box-shadow:
        0 8px 18px rgba(0, 0, 0, 0.65),
        inset 0 2px 5px rgba(255, 255, 255, 0.95),
        inset 0 -4px 8px rgba(15, 23, 42, 0.28);
      border: 2.5px solid #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ceramic-plate-inner {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      border: 1.5px solid rgba(217, 119, 6, 0.35);
      background: radial-gradient(circle at 40% 35%, #ffffff 0%, #e2e8f0 100%);
      box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.18);
      position: relative;
    }

    /* Ô TRÒN SỐ ĐIỂM GÓC PHẢI TRÊN CỦA ĐĨA */
    .score-badge-circle {
      position: absolute;
      top: 0px;
      right: 0px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ef4444 0%, #b91c1c 80%, #7f1d1d 100%);
      border: 2px solid #fef08a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 15;
      box-shadow:
        0 4px 10px rgba(0, 0, 0, 0.75),
        inset 0 1px 2px rgba(255, 255, 255, 0.45);
      font-variant-numeric: tabular-nums;
    }
    .score-badge-circle.visible {
      display: flex;
      animation: popScore 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes popScore {
      from { transform: scale(0.4); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .xd-coin {
      position: absolute;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid #cbd5e1;
      box-shadow: 0 3px 6px rgba(15, 23, 42, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.7);
    }
    .xd-coin.red {
      background: radial-gradient(circle at 32% 28%, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      border-color: #fecaca;
    }
    .xd-coin.white {
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 68%, #94a3b8 100%);
      border-color: #ffffff;
    }
    .xd-coin-1 { top: 14px; left: 16px; }
    .xd-coin-2 { top: 14px; right: 16px; }
    .xd-coin-3 { bottom: 14px; left: 16px; }
    .xd-coin-4 { bottom: 14px; right: 16px; }

    .die-3d {
      position: absolute;
      width: 27px;
      height: 27px;
      background: linear-gradient(150deg, #ffffff 0%, #f8fafc 48%, #cbd5e1 100%);
      border-radius: 7px;
      border: 1.5px solid #e2e8f0;
      box-shadow:
        0 4px 8px rgba(15, 23, 42, 0.42),
        inset 0 1.5px 2px #ffffff,
        inset 0 -2px 0 #94a3b8;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      padding: 3px;
      gap: 1px;
      transition: transform 0.25s ease;
      overflow: hidden;
    }
    .die-1 { top: 11px; left: 29px; transform: rotate(-12deg); }
    .die-2 { bottom: 13px; left: 11px; transform: rotate(16deg); }
    .die-3 { bottom: 13px; right: 11px; transform: rotate(-18deg); }

    .pip {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #1e293b, #020617 85%);
      box-shadow: inset 0 1px 1.5px rgba(0, 0, 0, 0.8);
    }
    .pip.red {
      background: radial-gradient(circle at 30% 30%, #ef4444, #991b1b 85%);
      box-shadow: inset 0 1px 1.5px rgba(69, 10, 10, 0.75);
    }
    .pip.empty { background: transparent; box-shadow: none; }

    /* BÁT SỨ ÚP TRÊN ĐĨA */
    .ceramic-bowl {
      position: absolute;
      width: 114px;
      height: 114px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 26%, #f8fafc 0%, #e2e8f0 42%, #64748b 86%, #1e293b 100%);
      box-shadow:
        0 10px 20px rgba(0, 0, 0, 0.72),
        inset 0 4px 10px rgba(255, 255, 255, 0.9),
        inset 0 -6px 12px rgba(15, 23, 42, 0.55);
      border: 2px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease;
      transform: translate(0, 0) rotate(0deg) scale(1);
      opacity: 1;
    }
    .bowl-base-ring {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #1e293b 0%, #090d16 90%);
      border: 1.5px solid #f6c453;
      box-shadow:
        inset 0 2px 5px rgba(0, 0, 0, 0.7),
        0 0 8px rgba(246, 196, 83, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.5px;
      font-weight: 950;
      color: #ffe699;
      letter-spacing: 0.3px;
      line-height: 1.15;
      text-align: center;
      padding: 3px;
    }

    /* LẮC BÁT CHỈ 1 LẦN KHI ĐẬY NẮP PHIÊN MỚI */
    .plate-arena.shake-once {
      animation: arenaShakeOnce 0.55s cubic-bezier(0.36, 0.07, 0.19, 0.97) 1;
    }
    @keyframes arenaShakeOnce {
      0%   { transform: translate(0, 0) rotate(0deg) scale(1); }
      15%  { transform: translate(-5px, -3px) rotate(-5deg) scale(1.03); }
      32%  { transform: translate(5px, 3px) rotate(5deg) scale(1.03); }
      48%  { transform: translate(-4px, 3px) rotate(-4deg) scale(1.02); }
      65%  { transform: translate(4px, -3px) rotate(4deg) scale(1.02); }
      82%  { transform: translate(-2px, 2px) rotate(-2deg) scale(1.01); }
      100% { transform: translate(0, 0) rotate(0deg) scale(1); }
    }

    .ceramic-bowl.opened {
      transform: translate(92px, -74px) rotate(26deg) scale(0.8);
      opacity: 0;
      pointer-events: none;
    }

    .side-col {
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 12px 4px;
      border-radius: 15px;
      background: rgba(10, 12, 18, 0.56);
      backdrop-filter: blur(2px);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      background: rgba(246, 196, 83, 0.14);
      border-color: rgba(246, 196, 83, 0.85);
      box-shadow: 0 0 14px rgba(246, 196, 83, 0.25);
    }
    .side-name {
      font-size: 20px;
      font-weight: 950;
      letter-spacing: 0.6px;
      line-height: 1.05;
    }
    .side-col.tai .side-name {
      color: #f9fafb;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
    }
    .side-col.xiu .side-name {
      color: #fde68a;
      text-shadow: 0 2px 8px rgba(245, 158, 11, 0.35);
    }
    .side-pool {
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      font-variant-numeric: tabular-nums;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-my-bet {
      font-size: 9.5px;
      font-weight: 800;
      color: #6ee7b7;
      min-height: 13px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-cuoc-btn {
      margin-top: 2px;
      background: linear-gradient(180deg, #52525b 0%, #27272a 100%);
      border: 1.5px solid #d4d4d8;
      color: #ffffff;
      font-size: 10.5px;
      font-weight: 900;
      letter-spacing: 0.3px;
      padding: 5px 8px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.55);
      transition: transform 0.1s ease, border-color 0.15s ease;
      width: 92%;
      max-width: 104px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-col.selected .side-cuoc-btn {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      border-color: #fef08a;
      color: #111827;
    }
    .side-cuoc-btn.ready-confirm {
      animation: pulseConfirmBtn 1s infinite alternate;
    }
    @keyframes pulseConfirmBtn {
      from { box-shadow: 0 0 6px rgba(250, 204, 21, 0.5); }
      to { box-shadow: 0 0 14px rgba(250, 204, 21, 0.95); }
    }
    .side-cuoc-btn:active {
      transform: scale(0.94);
    }
    .side-players {
      font-size: 10px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    /* HÀNG 5 Ô CƯỢC VỊ THU GÓN: [4T, 4Đ] | [2Đ 2T GIỮA] | [3Đ 1T, 3T 1Đ] */
    .xd-sub-grid {
      margin-top: 6px;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      width: 96%;
      margin-left: auto;
      margin-right: auto;
    }
    .xd-sub-btn {
      min-width: 0;
      min-height: 50px;
      background: rgba(10, 12, 18, 0.84);
      border: 1.5px solid rgba(246, 196, 83, 0.36);
      border-radius: 12px;
      padding: 4px 2px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      transition: all 0.15s ease;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.55);
    }
    .xd-sub-btn.center-mid {
      border-color: rgba(246, 196, 83, 0.72);
      background: rgba(18, 21, 30, 0.9);
    }
    .xd-sub-btn:active {
      transform: scale(0.95);
    }
    .xd-sub-btn.selected {
      background: rgba(246, 196, 83, 0.24);
      border-color: #fde047;
      box-shadow: 0 0 12px rgba(246, 196, 83, 0.38);
    }
    .xd-sub-btn.ready-confirm {
      border-color: #fef08a;
      animation: pulseConfirmBtn 1s infinite alternate;
    }
    .xd-sub-icons {
      font-size: 9.8px;
      line-height: 1.1;
      letter-spacing: -0.6px;
      white-space: nowrap;
    }
    .xd-sub-rate {
      font-size: 9.5px;
      font-weight: 950;
      color: var(--gold-bright);
      line-height: 1.1;
    }
    .xd-sub-mybet {
      font-size: 8px;
      font-weight: 800;
      color: #6ee7b7;
      min-height: 10px;
      line-height: 1.1;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .xd-sub-action {
      font-size: 8.5px;
      font-weight: 900;
      color: #f9fafb;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      padding: 1.5px 5px;
      max-width: 96%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .xd-sub-btn.selected .xd-sub-action {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      color: #111827;
    }

    /* BẢNG SOI CẦU XÓC ĐĨA THU NHỎ NẰM NGOÀI CHIẾU */
    .xd-cau-panel {
      margin: 0 auto 6px;
      background: rgba(8, 9, 13, 0.94);
      border: 1px solid rgba(246, 196, 83, 0.5);
      border-radius: 10px;
      padding: 3px 4px 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
      width: 76%;
      max-width: 290px;
    }
    .xd-cau-grid-wrap {
      position: relative;
      width: 100%;
      overflow-x: auto;
      background: #06070a;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 6px;
      padding: 1.5px;
    }
    .xd-cau-grid {
      display: grid;
      grid-template-rows: repeat(6, 9.5px);
      grid-auto-flow: column;
      grid-auto-columns: 9.5px;
      gap: 1px;
      background: rgba(255, 255, 255, 0.08);
      width: max-content;
      min-width: 100%;
    }
    .xd-cau-cell {
      background: #0a0c10;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .xd-cau-bead {
      width: 8.2px;
      height: 8.2px;
      border-radius: 50%;
      font-size: 6.2px;
      font-weight: 950;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #facc15;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
      z-index: 2;
    }
    .xd-cau-bead.chan {
      background: radial-gradient(circle at 32% 28%, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      color: #ffffff;
      border-color: #fde047;
    }
    .xd-cau-bead.le {
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 72%, #cbd5e1 100%);
      color: #111827;
      border-color: #eab308;
    }
    .xd-cau-bead.latest {
      box-shadow: 0 0 0 1.4px #38bdf8, 0 0 6px rgba(56, 189, 248, 0.9);
    }
    .xd-cau-stats {
      margin-top: 3px;
    }
    .xd-cau-labels {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9.5px;
      font-weight: 950;
      letter-spacing: 0.4px;
      margin-bottom: 2px;
      padding: 0 2px;
    }
    .xd-cau-labels .lbl-chan {
      color: #ef4444;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .xd-cau-labels .lbl-le {
      color: #ffffff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .xd-cau-bar {
      width: 100%;
      height: 12px;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid rgba(246, 196, 83, 0.65);
      overflow: hidden;
      display: flex;
      align-items: center;
      position: relative;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
    }
    .xd-cau-bar-chan {
      height: 100%;
      background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
      color: #ffffff;
      font-size: 8.8px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
      white-space: nowrap;
      overflow: hidden;
    }
    .xd-cau-bar-le {
      height: 100%;
      background: linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%);
      color: #111827;
      font-size: 8.8px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
      white-space: nowrap;
      overflow: hidden;
    }

    /* THANH CHỌN CHIP TIỀN LUÔN HIỂN THỊ NGAY DƯỚI BÀN CƯỢC */
    .controls-card {
      margin-top: 8px;
      background: rgba(18, 21, 30, 0.96);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      border-radius: 16px;
      padding: 8px 8px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      display: block;
    }
    @keyframes slideUpBet {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .bet-panel-head {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 8px;
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      text-align: center;
    }
    .chip-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .chip-btn {
      background: var(--panel-2);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: var(--text);
      padding: 9px 4px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.15s ease;
    }
    .chip-btn:active {
      transform: scale(0.95);
    }
    .chip-btn.active {
      background: linear-gradient(135deg, #fde047 0%, #d97706 100%);
      color: #111827;
      border-color: #fef08a;
    }
    .chip-btn.allin {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.45);
    }
    .chip-btn.allin.active {
      background: linear-gradient(135deg, #ef4444, #b91c1c);
      color: #ffffff;
    }
    .chip-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* NÚT MŨI TÊN THOÁT CHỌN TIỀN NẰM DƯỚI BẢNG NÚT CHỌN TIỀN */
    .exit-arrow-wrap {
      margin-top: 8px;
      display: flex;
      justify-content: center;
    }
    .exit-arrow-btn {
      width: 100%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #d1d5db;
      border-radius: 10px;
      padding: 5px 12px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .exit-arrow-btn:active {
      transform: scale(0.97);
      background: rgba(255, 255, 255, 0.12);
    }

    .toast-banner {
      margin-top: 9px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 800;
      min-height: 18px;
      color: var(--gold-bright);
    }
    .toast-banner.win { color: #34d399; }
    .toast-banner.lose { color: #f87171; }

    /* BỐ CỤC 70% KHUNG CHAT - 30% TOP THẮNG */
    .social-split-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 6px;
      align-items: stretch;
    }
    .chat-card, .top-win-card {
      background: rgba(18, 21, 30, 0.95);
      border: 1px solid rgba(246, 196, 83, 0.35);
      border-radius: 14px;
      padding: 7px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55);
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .section-head-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      margin-bottom: 5px;
      padding-bottom: 4px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .section-head-title {
      font-size: 10.5px;
      font-weight: 900;
      color: var(--gold-bright);
      letter-spacing: 0.2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .section-head-sub {
      font-size: 9.5px;
      font-weight: 700;
      color: #6ee7b7;
      white-space: nowrap;
    }
    .chat-feed {
      height: 158px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 2px;
      scroll-behavior: smooth;
    }
    .chat-feed::-webkit-scrollbar {
      width: 2.5px;
    }
    .chat-feed::-webkit-scrollbar-thumb {
      background: rgba(246, 196, 83, 0.35);
      border-radius: 99px;
    }
    .chat-msg {
      font-size: 11px;
      line-height: 1.32;
      background: rgba(255, 255, 255, 0.035);
      border-radius: 7px;
      padding: 3.5px 6px;
      word-break: break-word;
      user-select: text;
    }
    .chat-msg.me {
      background: rgba(246, 196, 83, 0.14);
      border: 1px solid rgba(246, 196, 83, 0.3);
    }
    .chat-vip {
      display: inline-block;
      font-size: 8.5px;
      font-weight: 900;
      padding: 0 4px;
      border-radius: 4px;
      margin-right: 3px;
      background: linear-gradient(135deg, #fde047, #d97706);
      color: #111827;
      vertical-align: middle;
    }
    .chat-user {
      font-weight: 800;
      color: #fde047;
      margin-right: 4px;
    }
    .chat-msg.me .chat-user {
      color: #6ee7b7;
    }
    .chat-text {
      color: #f3f4f6;
    }
    .chat-input-row {
      margin-top: 6px;
      display: flex;
      gap: 4px;
    }
    .chat-input {
      flex: 1;
      min-width: 0;
      background: #0d1017;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 8px;
      padding: 6px 8px;
      color: #f9fafb;
      font-size: 11px;
      outline: none;
      user-select: text;
    }
    .chat-input:focus {
      border-color: rgba(246, 196, 83, 0.7);
    }
    .chat-send-btn {
      background: linear-gradient(135deg, #fde047 0%, #d97706 100%);
      border: none;
      border-radius: 8px;
      color: #111827;
      font-size: 11px;
      font-weight: 900;
      padding: 0 10px;
      cursor: pointer;
      flex-shrink: 0;
    }
    .chat-send-btn:active {
      transform: scale(0.95);
    }

    /* CỘT TOP THẮNG 30% BÊN PHẢI */
    .top-win-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex: 1;
      justify-content: space-between;
    }
    .top-win-item {
      display: flex;
      flex-direction: column;
      gap: 1px;
      background: rgba(255, 255, 255, 0.04);
      border-radius: 8px;
      padding: 4px 5px;
      font-size: 10px;
    }
    .top-win-item.rank-1 {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(255, 255, 255, 0.04));
      border: 1px solid rgba(246, 196, 83, 0.45);
    }
    .top-win-top {
      display: flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .rank-badge {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5px;
      font-weight: 900;
      flex-shrink: 0;
      background: #27272a;
      color: #e5e7eb;
    }
    .rank-1 .rank-badge {
      background: linear-gradient(135deg, #fde047, #d97706);
      color: #111827;
    }
    .rank-2 .rank-badge {
      background: linear-gradient(135deg, #e5e7eb, #9ca3af);
      color: #111827;
    }
    .rank-3 .rank-badge {
      background: linear-gradient(135deg, #fdba74, #c2410c);
      color: #111827;
    }
    .top-win-name {
      font-weight: 800;
      color: #f3f4f6;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 9.8px;
    }
    .top-win-amount {
      font-weight: 900;
      color: #34d399;
      font-variant-numeric: tabular-nums;
      font-size: 9.5px;
      padding-left: 19px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-title">
      <span>⚪ XÓC ĐĨA HUB</span>
    </div>
    <div class="balance-chip">
      <span>💰</span>
      <span id="balanceDisplay">...</span>
    </div>
  </div>

  <div class="app-wrap">
    <div class="banner-header">
      <div class="hero-taixiu">XÓC ĐĨA</div>
      <div class="session-meta">
        <span id="roundCode">#7000001</span>
        <span class="live-pill">🟢 SERVER CHUNG LIVE</span>
      </div>
    </div>

    <!-- BẢNG CẦU XÓC ĐĨA NHỎ NẰM NGOÀI CHIẾU -->
    <div class="xd-cau-panel">
      <div class="xd-cau-grid-wrap" id="xdCauWrap">
        <div class="xd-cau-grid" id="beadTrack"></div>
      </div>
      <div class="xd-cau-stats">
        <div class="xd-cau-labels">
          <span class="lbl-chan">CHẴN</span>
          <span class="lbl-le">LẺ</span>
        </div>
        <div class="xd-cau-bar">
          <div class="xd-cau-bar-chan" id="xdChanPct" style="width: 50%;">50%</div>
          <div class="xd-cau-bar-le" id="xdLePct" style="width: 50%;">50%</div>
        </div>
      </div>
    </div>

    <div class="table-board">
      <div class="status-strip" id="statusStrip" style="margin-bottom: 4px;">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row" style="align-items: start; margin-top: -2px;">
        <!-- CỘT CHẴN (NÂNG LÊN TRÊN) -->
        <div class="side-col tai" id="colTAI" style="margin-top: -14px; padding: 10px 4px;" onclick="placeDirectBet('TAI')">
          <div class="side-name">CHẴN</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM: ĐĨA + 4 QUÂN VỊ + BÁT ÚP (NÂNG LÊN TRÊN) -->
        <div class="center-col" style="padding-top: 0px; margin-top: -4px;">
          <div class="plate-arena" id="plateArena">
            <div class="ceramic-plate">
              <div class="ceramic-plate-inner">
                <div class="xd-coin xd-coin-1" id="coin1"></div>
                <div class="xd-coin xd-coin-2" id="coin2"></div>
                <div class="xd-coin xd-coin-3" id="coin3"></div>
                <div class="xd-coin xd-coin-4" id="coin4"></div>
              </div>
            </div>

            <div class="score-badge-circle" id="scoreCircleBadge">2Đ</div>

            <div class="ceramic-bowl" id="ceramicBowl">
              <div class="bowl-base-ring">GAME BÀI<br>HUB</div>
            </div>
          </div>
          <div style="font-size:11px;font-weight:900;color:#fde68a;background:#18181b;border:1px solid rgba(246,196,83,0.55);padding:2px 10px;border-radius:999px;" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT LẺ (NÂNG LÊN TRÊN) -->
        <div class="side-col xiu" id="colXIU" style="margin-top: -14px; padding: 10px 4px;" onclick="placeDirectBet('XIU')">
          <div class="side-name">LẺ</div>
          <div class="side-pool" id="poolXIU">0</div>
          <div class="side-my-bet" id="myBetXIU"></div>
          <div class="side-players"><span id="cntXIU">0</span> 👤</div>
        </div>
      </div>

      <!-- HÀNG 5 Ô CƯỢC VỊ VUÔNG GÓC TO RÕ: [4T + 4Đ] | [2Đ 2T GIỮA] | [3Đ 1T + 3T 1Đ] -->
      <div class="xd-sub-grid">
        <button type="button" class="xd-sub-btn" id="colW4" onclick="placeDirectBet('W4')">
          <div class="xd-sub-icons">⚪️⚪️⚪️⚪️</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetW4"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR4" onclick="placeDirectBet('R4')">
          <div class="xd-sub-icons">🔴🔴🔴🔴</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetR4"></div>
        </button>
        <button type="button" class="xd-sub-btn center-mid" id="colR2W2" onclick="placeDirectBet('R2W2')">
          <div class="xd-sub-icons">🔴🔴⚪️⚪️</div>
          <div class="xd-sub-rate">1:2.5</div>
          <div class="xd-sub-mybet" id="myBetR2W2"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR3W1" onclick="placeDirectBet('R3W1')">
          <div class="xd-sub-icons">🔴🔴🔴⚪️</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetR3W1"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colW3R1" onclick="placeDirectBet('W3R1')">
          <div class="xd-sub-icons">⚪️⚪️⚪️🔴</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetW3R1"></div>
        </button>
      </div>
    </div>

    <!-- DÃY CHIP TIỀN NGAY BÊN DƯỚI BÀN CƯỢC (CHỌN CHIP RỒI NHẤP Ô CẦN ĐẶT) -->
    <div class="controls-card" id="betDrawer">
      <div class="chip-row" id="chipRow"></div>
    </div>

    <div class="toast-banner" id="toastBanner"></div>

    <!-- KHU VỰC DƯỚI: 70% KHUNG CHAT LIVE - 30% TOP THẮNG -->
    <div class="social-split-grid">
      <div class="chat-card">
        <div class="section-head-row">
          <div class="section-head-title">💬 CHAT LIVE</div>
          <div class="section-head-sub" id="onlineChatCount">🟢 128</div>
        </div>
        <div class="chat-feed" id="chatFeed"></div>
        <form class="chat-input-row" onsubmit="sendPlayerChat(event)">
          <input type="text" class="chat-input" id="chatInput" maxlength="90" enterkeyhint="done" placeholder="Nhập nội dung chat..." autocomplete="off" />
          <button type="submit" class="chat-send-btn">Gửi</button>
        </form>
      </div>

      <div class="top-win-card">
        <div class="section-head-row">
          <div class="section-head-title">🏆 TOP THẮNG</div>
        </div>
        <div class="top-win-list" id="topWinList"></div>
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
    function resolveTelegramUserId() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        const id = String(tg.initDataUnsafe.user.id);
        try { localStorage.setItem("gbh_tg_uid", id); } catch (e) {}
        return id;
      }
      if (tg && tg.initData) {
        try {
          const p = new URLSearchParams(tg.initData);
          const u = JSON.parse(p.get("user") || "{}");
          if (u && u.id) {
            const id = String(u.id);
            try { localStorage.setItem("gbh_tg_uid", id); } catch (e) {}
            return id;
          }
        } catch (e) {}
      }
      const q = urlParams.get("uid") || "";
      if (q && q !== "undefined" && q !== "null" && q !== "guest_demo") {
        try { localStorage.setItem("gbh_tg_uid", String(q)); } catch (e) {}
        return String(q);
      }
      try {
        const cached = localStorage.getItem("gbh_tg_uid");
        if (cached && cached !== "guest_demo") return cached;
      } catch (e) {}
      return "guest_demo";
    }
    function getInitDataRaw() {
      return (tg && tg.initData) ? tg.initData : "";
    }

    let selectedChip = 10000;  // Mức chip tiền đang chọn (mặc định 10K, nhấp ô nào đặt thẳng ô đó)
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let lockedResultByRound = new Map(); // Khóa cứng kết quả 4 quân vị theo từng roundId, tuyệt đối không bao giờ nhảy đổi khi đã mở nắp
    let serverState = null;
    let isSubmitting = false;

    const CHIPS = [
      { value: 10000, label: "10K", short: "10K" },
      { value: 20000, label: "20K", short: "20K" },
      { value: 50000, label: "50K", short: "50K" },
      { value: 100000, label: "100K", short: "100K" },
      { value: 200000, label: "200K", short: "200K" },
      { value: 500000, label: "500K", short: "500K" },
      { value: 1000000, label: "1M", short: "1M" },
      { value: "ALL", label: "🔥 ALL IN", short: "ALL IN", allin: true }
    ];

    const PIP_PATTERNS = {
      1: [0,0,0, 0,1,0, 0,0,0],
      2: [1,0,0, 0,0,0, 0,0,1],
      3: [1,0,0, 0,1,0, 0,0,1],
      4: [1,0,1, 0,0,0, 1,0,1],
      5: [1,0,1, 0,1,0, 1,0,1],
      6: [1,0,1, 1,0,1, 1,0,1]
    };

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }
    function fmtMoney(n) {
      return fmtNum(n) + "đ";
    }
    function getChipShortLabel(val) {
      const found = CHIPS.find(c => c.value === val);
      return found ? found.short : fmtNum(val);
    }

    function renderDie(id, val) {
      const el = document.getElementById(id);
      if (!el) return;
      const pat = PIP_PATTERNS[val] || PIP_PATTERNS[1];
      const red = val === 1 || val === 4;
      el.innerHTML = pat.map(p =>
        p ? \`<span class="pip \${red ? "red" : ""}"></span>\` : \`<span class="pip empty"></span>\`
      ).join("");
    }

    function getXocDiaSymbolInfo(item) {
      // Ký hiệu theo bảng ảnh 2:
      // 4 đỏ -> chữ 4 nền đỏ (CHẴN) | 4 trắng -> chữ 0 nền đỏ (CHẴN) | 2 đỏ 2 trắng -> chữ 2 nền đỏ (CHẴN)
      // 1 trắng 3 đỏ -> chữ 1 nền trắng (LẺ) | 3 trắng 1 đỏ -> chữ 3 nền trắng (LẺ)
      let redCount = 2;
      if (typeof item === "object" && item !== null && typeof item.redCount === "number") {
        redCount = item.redCount;
      } else if (typeof item === "number") {
        redCount = item;
      }
      if (redCount === 4) return { label: "4", isChan: true };
      if (redCount === 0) return { label: "0", isChan: true };
      if (redCount === 2) return { label: "2", isChan: true };
      if (redCount === 3) return { label: "1", isChan: false };
      return { label: "3", isChan: false };
    }

    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      if (!track) return;
      const fallback = [2,3,3,3,2,2,3,2,3,3,3,1,4,2,1,4,2,1,2,3,3,3,2,2,2,0,2,0,3,1,2,2,2,4,0,2,2,1,3,1,1,1,3,0];
      const rawList = Array.isArray(history) && history.length ? history : fallback;
      const items = rawList.map(getXocDiaSymbolInfo);

      const chanTotal = items.filter(x => x.isChan).length;
      const total = items.length || 1;
      const chanPct = Math.round((chanTotal / total) * 100);
      const lePct = 100 - chanPct;
      const chanEl = document.getElementById("xdChanPct");
      const leEl = document.getElementById("xdLePct");
      if (chanEl) {
        chanEl.style.width = chanPct + "%";
        chanEl.textContent = chanPct + "%";
      }
      if (leEl) {
        leEl.style.width = lePct + "%";
        leEl.textContent = lePct + "%";
      }

      const ROWS = 6;
      const grid = [];
      const ensureCol = (c) => {
        while (grid.length <= c) grid.push(new Array(ROWS).fill(null));
      };

      let curCol = 0;
      let curRow = 0;
      let lastSide = null;
      let streakStartCol = 0;

      items.forEach((info, idx) => {
        const isLast = idx === items.length - 1;
        if (lastSide === null) {
          curCol = 0;
          curRow = 0;
          streakStartCol = 0;
        } else if (info.isChan === lastSide) {
          if (curRow + 1 < ROWS) {
            ensureCol(curCol);
            if (!grid[curCol][curRow + 1]) {
              curRow += 1;
            } else {
              curCol += 1;
            }
          } else {
            curCol += 1;
          }
        } else {
          streakStartCol += 1;
          curCol = streakStartCol;
          curRow = 0;
          ensureCol(curCol);
          while (grid[curCol][0]) {
            streakStartCol += 1;
            curCol = streakStartCol;
            ensureCol(curCol);
          }
        }
        ensureCol(curCol);
        grid[curCol][curRow] = { ...info, isLast };
        lastSide = info.isChan;
      });

      const minCols = 18;
      while (grid.length < minCols) {
        grid.push(new Array(ROWS).fill(null));
      }

      let html = "";
      for (let c = 0; c < grid.length; c++) {
        for (let r = 0; r < ROWS; r++) {
          const cell = grid[c][r];
          if (cell) {
            const cls = cell.isChan ? "chan" : "le";
            const lastCls = cell.isLast ? " latest" : "";
            html += \`<div class="xd-cau-cell"><span class="xd-cau-bead \${cls}\${lastCls}">\${cell.label}</span></div>\`;
          } else {
            html += \`<div class="xd-cau-cell"></div>\`;
          }
        }
      }
      track.innerHTML = html;
      const wrap = document.getElementById("xdCauWrap");
      if (wrap) wrap.scrollLeft = wrap.scrollWidth;
    }

    let pendingBetsCount = 0;

    function renderChips() {
      const row = document.getElementById("chipRow");
      if (!row) return;
      const disabledAttr = (serverState && !serverState.canBet) ? "disabled" : "";
      row.innerHTML = CHIPS.map(c => \`
        <button type="button" class="chip-btn \${c.allin ? "allin" : ""} \${selectedChip === c.value ? "active" : ""}"
          \${disabledAttr}
          onclick="selectChipAmount(\${typeof c.value === "string" ? \`'\${c.value}'\` : c.value})">
          \${c.label}
        </button>
      \`).join("");
    }

    // Chọn mức chip tiền bên dưới
    function selectChipAmount(chipVal) {
      selectedChip = chipVal;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    // Nhấp trực tiếp vào ô cửa cược: cập nhật giao diện tức thì (0ms) + gửi server ngầm
    async function placeDirectBet(side) {
      if (!serverState || !serverState.canBet) {
        setToast("⛔ Đã hết thời gian đặt cược phiên này!", "lose");
        return;
      }
      if (!selectedChip) {
        setToast("⚠️ Vui lòng chọn chip tiền bên dưới trước!", "lose");
        return;
      }

      const chosenChip = selectedChip;
      const curBal = Number(serverState.balance || 0);
      const estAmount = chosenChip === "ALL" ? curBal : Number(chosenChip || 0);
      if (estAmount <= 0 || curBal < estAmount) {
        setToast(\`Số dư không đủ (\${fmtMoney(curBal)})!\`, "lose");
        return;
      }

      const XD_SIDE_NAMES = {
        TAI: "CHẴN",
        XIU: "LẺ",
        W4: "4 TRẮNG ⚪️⚪️⚪️⚪️",
        R4: "4 ĐỎ 🔴🔴🔴🔴",
        R3W1: "3 ĐỎ 1 TRẮNG 🔴🔴🔴⚪️",
        W3R1: "3 TRẮNG 1 ĐỎ ⚪️⚪️⚪️🔴",
        R2W2: "2 ĐỎ 2 TRẮNG 🔴🔴⚪️⚪️"
      };

      const prevSnapshot = {
        balance: curBal,
        myBetTAI: Number(serverState.myBetTAI || 0),
        myBetXIU: Number(serverState.myBetXIU || 0),
        myBetW4: Number(serverState.myBetW4 || 0),
        myBetR4: Number(serverState.myBetR4 || 0),
        myBetR3W1: Number(serverState.myBetR3W1 || 0),
        myBetW3R1: Number(serverState.myBetW3R1 || 0),
        myBetR2W2: Number(serverState.myBetR2W2 || 0),
        poolTAI: Number(serverState.poolTAI || 0),
        poolXIU: Number(serverState.poolXIU || 0),
        cntTAI: Number(serverState.cntTAI || 0),
        cntXIU: Number(serverState.cntXIU || 0),
      };

      serverState.balance = Math.max(0, curBal - estAmount);
      if (side === "TAI") {
        if (serverState.myBetTAI === 0) serverState.cntTAI += 1;
        serverState.myBetTAI += estAmount;
        serverState.poolTAI += estAmount;
      } else if (side === "XIU") {
        if (serverState.myBetXIU === 0) serverState.cntXIU += 1;
        serverState.myBetXIU += estAmount;
        serverState.poolXIU += estAmount;
      } else {
        serverState["myBet" + side] = Number(serverState["myBet" + side] || 0) + estAmount;
        if (side === "W4" || side === "R4" || side === "R2W2") {
          serverState.poolTAI += estAmount;
        } else {
          serverState.poolXIU += estAmount;
        }
      }

      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      setToast(\`✅ Cược \${XD_SIDE_NAMES[side] || side} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      isSubmitting = true;
      try {
        const res = await fetch("/api/xocdia/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
            side,
            bet: chosenChip
          })
        });
        const data = await res.json();
        if (!data.ok) {
          Object.assign(serverState, prevSnapshot);
          setToast(data.error || "Không thể đặt cược!", "lose");
        } else if (pendingBetsCount <= 1) {
          if (data.state && typeof data.state.serverNow === "number") {
            serverTimeOffsetMs = data.state.serverNow - Date.now();
          }
          applyServerStateSafely(data.state);
          if (typeof data.newBalance === "number") {
            serverState.balance = data.newBalance;
          }
        }
      } catch (e) {
        Object.assign(serverState, prevSnapshot);
        setToast("Lỗi kết nối server, thử lại!", "lose");
      } finally {
        pendingBetsCount = Math.max(0, pendingBetsCount - 1);
        isSubmitting = pendingBetsCount > 0;
        updateUI();
      }
    }

    function applyServerStateSafely(nextState) {
      if (!nextState) return;
      const rId = nextState.roundId;
      // Nếu server trả về kết quả hợp lệ của đúng phiên này -> lưu khóa cứng theo roundId
      if (
        nextState.phase === "RESULT" &&
        Array.isArray(nextState.coins) &&
        nextState.coins.length === 4 &&
        (nextState.coinsRoundId === undefined || nextState.coinsRoundId === rId)
      ) {
        if (!lockedResultByRound.has(rId)) {
          lockedResultByRound.set(rId, [...nextState.coins]);
          if (lockedResultByRound.size > 20) {
            const oldestKey = lockedResultByRound.keys().next().value;
            lockedResultByRound.delete(oldestKey);
          }
        }
      }
      serverState = nextState;
      if (lockedResultByRound.has(rId)) {
        serverState.coins = lockedResultByRound.get(rId);
        serverState.coinsRoundId = rId;
      } else if (serverState.phase === "BETTING") {
        serverState.coins = null;
        serverState.coinsRoundId = null;
      }
    }

    function setToast(msg, tone = "") {
      const el = document.getElementById("toastBanner");
      el.className = "toast-banner" + (tone ? " " + tone : "");
      el.textContent = msg;
    }

    function triggerSingleBowlShake() {
      const arena = document.getElementById("plateArena");
      arena.classList.remove("shake-once");
      void arena.offsetWidth;
      arena.classList.add("shake-once");
    }

    function applyLockedCoinsToPlate(coins) {
      if (!Array.isArray(coins) || coins.length !== 4) return;
      coins.forEach((v, i) => {
        const el = document.getElementById("coin" + (i + 1));
        if (el) {
          el.className = "xd-coin xd-coin-" + (i + 1) + (v === 1 ? " red" : " white");
        }
      });
      const redCnt = coins.reduce((s, x) => s + x, 0);
      const scoreCircle = document.getElementById("scoreCircleBadge");
      if (scoreCircle) {
        scoreCircle.textContent = redCnt === 0 ? "4T" : (redCnt + "Đ");
      }
    }

    function updateUI() {
      if (!serverState) return;

      document.getElementById("roundCode").textContent = \`#\${serverState.roundId}\`;
      document.getElementById("poolTAI").textContent = fmtNum(serverState.poolTAI);
      document.getElementById("poolXIU").textContent = fmtNum(serverState.poolXIU);
      document.getElementById("cntTAI").textContent = serverState.cntTAI;
      document.getElementById("cntXIU").textContent = serverState.cntXIU;

      const myTAI = serverState.myBetTAI || 0;
      const myXIU = serverState.myBetXIU || 0;
      document.getElementById("myBetTAI").textContent = myTAI > 0 ? \`Đã cược: \${fmtNum(myTAI)}đ\` : "";
      document.getElementById("myBetXIU").textContent = myXIU > 0 ? \`Đã cược: \${fmtNum(myXIU)}đ\` : "";

      document.getElementById("colTAI").classList.toggle("selected", myTAI > 0);
      document.getElementById("colXIU").classList.toggle("selected", myXIU > 0);

      const subKeys = ["W4", "R4", "R3W1", "W3R1", "R2W2"];
      subKeys.forEach((k) => {
        const betVal = Number(serverState["myBet" + k] || 0);
        const colEl = document.getElementById("col" + k);
        const myEl = document.getElementById("myBet" + k);
        if (myEl) myEl.textContent = betVal > 0 ? fmtNum(betVal) + "đ" : "";
        if (colEl) colEl.classList.toggle("selected", betVal > 0);
      });

      const badge = document.getElementById("hubTimerBadge");
      const statusEl = document.getElementById("statusStrip");
      const bowl = document.getElementById("ceramicBowl");
      const scoreCircle = document.getElementById("scoreCircleBadge");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");
        setToast("");
        if (serverState.phase === "BETTING") {
          triggerSingleBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");

        if (serverState.elapsedInRound < 6) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "BẮT ĐẦU CƯỢC";
        } else if (!serverState.canBet) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "NGỪNG NHẬN CƯỢC";
        } else {
          statusEl.classList.add("hidden");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;
      } else {
        // CHỈ MỞ NẮP KHI ĐÃ CÓ KẾT QUẢ CHÍNH XÁC CỦA ĐÚNG PHIÊN HIỆN TẠI
        // Tuyệt đối không mở bát khi chưa nhận được coins của phiên mới -> không bao giờ bị nhảy đổi kết quả trước mắt người chơi!
        const verifiedCoins = lockedResultByRound.get(serverState.roundId);
        if (verifiedCoins && verifiedCoins.length === 4) {
          applyLockedCoinsToPlate(verifiedCoins);
          statusEl.classList.add("hidden");
          bowl.classList.add("opened");
          scoreCircle.classList.add("visible");
        } else {
          // Chờ đồng bộ kết quả từ server (thường <100ms), giữ bát đậy kín cho đến khi quân vị đã nằm đúng chỗ
          statusEl.classList.remove("hidden");
          statusEl.textContent = "CHUẨN BỊ MỞ BÁT...";
          bowl.classList.remove("opened");
          scoreCircle.classList.remove("visible");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;

        if (verifiedCoins && serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
          }
        }
      }

      renderChips();

      if (typeof serverState.balance === "number") {
        document.getElementById("balanceDisplay").textContent = fmtMoney(serverState.balance);
      }
      if (serverState.history) {
        renderBeads(serverState.history);
      }
    }

    let syncSeq = 0;
    let serverTimeOffsetMs = 0;
    let isSyncingNow = false;
    async function syncServerState(force = false) {
      if (isSubmitting && !force) return;
      if (isSyncingNow && !force) return;
      isSyncingNow = true;
      const mySeq = ++syncSeq;
      const reqStart = Date.now();
      try {
        const res = await fetch("/api/xocdia/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveTelegramUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (mySeq !== syncSeq || (isSubmitting && !force)) return;
        if (data.ok && data.state) {
          if (typeof data.state.serverNow === "number") {
            const rttHalf = Math.floor((Date.now() - reqStart) / 2);
            serverTimeOffsetMs = (data.state.serverNow + rttHalf) - Date.now();
          }
          applyServerStateSafely(data.state);
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState) return;
      const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
      const roundId = 7000000 + Math.floor(estServerSec / 40);
      const elapsed = estServerSec % 40;
      const isBetting = elapsed < 30;
      const timeLeft = isBetting ? (30 - elapsed) : (40 - elapsed);
      const canBet = isBetting && timeLeft > 5;

      if (
        serverState.roundId !== roundId ||
        serverState.phase !== (isBetting ? "BETTING" : "RESULT") ||
        serverState.timeLeft !== timeLeft ||
        serverState.canBet !== canBet
      ) {
        const roundChanged = serverState.roundId !== roundId;
        serverState.roundId = roundId;
        serverState.elapsedInRound = elapsed;
        serverState.phase = isBetting ? "BETTING" : "RESULT";
        serverState.timeLeft = timeLeft;
        serverState.canBet = canBet;
        if (roundChanged) {
          serverState.coins = null;
          serverState.coinsRoundId = null;
          serverState.settlement = null;
        }
        if (lockedResultByRound.has(roundId)) {
          serverState.coins = lockedResultByRound.get(roundId);
          serverState.coinsRoundId = roundId;
        }
        updateUI();
      }
    }

    const BOT_USERNAMES = [
      "Tay666668", "tayphu500k", "lungmat5885", "hoai0171286", "haixin2chuc",
      "Anhminhbao1", "traihn1991", "baolamMamam", "choxincaitetton", "the-ky",
      "linhgl021", "vtdaivip", "Bomalkam", "KhongMinh369", "ggggghhvgvvv",
      "Bulonnghena", "chinecon1234999", "thichconcugicu", "gamelol2024", "cmbohup",
      "6368locss", "minhquan88", "datvip99", "tuanae123", "hungpro79",
      "namtayto", "kietsoicau", "longbep68", "phongallin", "duy9x_hn"
    ];

    const usedRecentChats = new Set();
    let lastChatRoundAnnounced = -1;
    let myTotalWonAmount = 0;
    let debateState = null; // Lưu luồng tranh cãi giữa 2 người chơi

    function pickRandomUser(excludeName = "") {
      const pool = BOT_USERNAMES.filter(u => u !== excludeName);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function pickUniqueLine(candidates) {
      const fresh = candidates.filter(line => !usedRecentChats.has(line));
      const list = fresh.length > 0 ? fresh : candidates;
      const chosen = list[Math.floor(Math.random() * list.length)];
      usedRecentChats.add(chosen);
      if (usedRecentChats.size > 45) {
        const first = usedRecentChats.values().next().value;
        usedRecentChats.delete(first);
      }
      return chosen;
    }

    function analyzeBeadPattern(history) {
      const raw = Array.isArray(history) && history.length ? history : [2,3,2,3,2,3,4,1,4,1,2,3,2,3,2,1];
      const h = raw.map(v => (typeof v === "number" ? (v % 2 === 0 ? 1 : 0) : 1));
      const last = h[h.length - 1];
      let streak = 1;
      for (let i = h.length - 2; i >= 0; i--) {
        if (h[i] === last) streak++;
        else break;
      }
      const tail4 = h.slice(-4).join("");
      const tail6 = h.slice(-6).join("");
      if (streak >= 4) {
        return {
          type: "BET",
          side: last === 1 ? "T" : "X",
          streak,
          desc: \`bệt \${last === 1 ? "tài" : "xỉu"} \${streak} tay\`
        };
      }
      if (tail4 === "1010" || tail4 === "0101") {
        return {
          type: "1-1",
          side: last === 1 ? "X" : "T",
          streak: 1,
          desc: "cầu 1-1"
        };
      }
      if (tail6 === "100111" || tail6 === "011000") {
        return {
          type: "1-2-3",
          side: last === 1 ? "T" : "X",
          streak: 3,
          desc: "cầu 1-2-3"
        };
      }
      if (tail4 === "1100" || tail4 === "0011") {
        return {
          type: "2-2",
          side: last === 1 ? "T" : "X",
          streak: 2,
          desc: "cầu 2-2"
        };
      }
      return {
        type: "MIX",
        side: Math.random() < 0.5 ? "T" : "X",
        streak,
        desc: "cầu 1-2-1"
      };
    }

    const CHAT_HISTORY_QUEUE = [];

    function isTooSimilarToRecent(text) {
      const norm = text.toLowerCase().trim();
      if (CHAT_HISTORY_QUEUE.includes(norm)) return true;
      const prefix = norm.slice(0, 12);
      return CHAT_HISTORY_QUEUE.some(old => old.slice(0, 12) === prefix);
    }

    function recordChatHistory(text) {
      const norm = text.toLowerCase().trim();
      CHAT_HISTORY_QUEUE.push(norm);
      if (CHAT_HISTORY_QUEUE.length > 80) {
        CHAT_HISTORY_QUEUE.shift();
      }
    }

    function pickOne(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function buildDynamicNaturalChat() {
      const h = serverState && serverState.history ? serverState.history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      const pat = analyzeBeadPattern(h);
      const verifiedCoins = serverState ? lockedResultByRound.get(serverState.roundId) : null;
      const isResultPhase = serverState && serverState.phase === "RESULT" && Array.isArray(verifiedCoins);

      const s = Math.random() < 0.56 ? (pat.side === "T" ? "c" : "l") : pickOne(["c", "l"]);
      const opp = s === "c" ? "l" : "c";
      const sWord = s === "c" ? pickOne(["c", "chẵn"]) : pickOne(["l", "lẻ"]);
      const amt = pickOne(["10k", "20k", "50k", "100k", "200k", "300k", "500k", "1m", "allin"]);
      const verbBet = pickOne(["vã", "múc", "theo", "vào", "đập", "chốt", "quất", "nhồi", "lót"]);
      const tailTag = pickOne(["", " ae", " ae ơi", " r", " nhé", " xem sao", " thử vận", " cho ấm", " nhẹ nhàng"]);
      const emotion = pickOne(["vl", "vcl", "kìa", "thật sự", "ngọt", "căng đét", "nét", "phê"]);

      if (isResultPhase) {
        const redCnt = verifiedCoins.reduce((a, b) => a + b, 0);
        const isEven = redCnt % 2 === 0;
        const winS = isEven ? "c" : "l";
        const loseS = isEven ? "l" : "c";
        const winWord = isEven ? pickOne(["c", "chẵn"]) : pickOne(["l", "lẻ"]);
        const desc = redCnt === 4 ? "4 đỏ" : redCnt === 0 ? "4 trắng" : \`\${redCnt} đỏ \${4 - redCnt} trắng\`;

        if (redCnt === 4 || redCnt === 0) {
          return pickOne([
            \`nổ tứ tử \${desc} x3 \${emotion}\`,
            \`húp tứ \${desc} ấm \${amt}\`,
            \`ra \${desc} thật kìa x3 tiền\`
          ]);
        }

        const resultMakers = [
          () => \`húp \${winWord} \${desc} \${emotion}\`,
          () => \`ăn \${winS} \${amt} ngọt nước\`,
          () => \`\${desc} \${winWord} nét\`,
          () => \`ra \${desc} \${winWord} r\`,
          () => \`gãy \${loseS} \${amt} cay vl\`,
          () => \`vừa bẻ sang \${winS} kịp lúc\`,
          () => \`thông \${winS} r ae ơi\`,
          () => \`gỡ dc tay \${winWord} mừng rớt nc mắt\`,
          () => \`đúng nhịp cầu \${winWord} luôn\`
        ];
        return pickOne(resultMakers)();
      }

      const bettingMakers = [
        () => \`\${verbBet} \${s} \${amt}\${tailTag}\`,
        () => \`tay này \${sWord} sáng cửa\${tailTag}\`,
        () => \`đang \${pat.desc} cứ \${s} mà đi\`,
        () => \`cầu 123 rõ thế này \${verbBet} \${s}\`,
        () => \`gãy tay trước r tay này gỡ \${s} \${amt}\`,
        () => \`\${s} \${amt} r chờ mở bát thôi\`,
        () => \`ae thấy cầu này \${sWord} ổn ko\`,
        () => \`bẻ \${opp} sang \${s} phát xem sao\`,
        () => \`xin vía húp tay \${s} này\`,
        () => \`nay ăn non dc \${pickOne(["500k", "1m", "2m"])} r đánh nhỏ thôi\`,
        () => \`cầu đang đẹp ae đừng bẻ vội\`,
        () => \`vừa vào bàn thấy \${pat.desc} luôn\`,
        () => \`tay này đánh thăm dò \${s} \${pickOne(["10k", "20k", "50k"])}\`,
        () => \`chốt \${sWord} r run tay quá ae\`,
        () => \`nãy h toàn về \${sWord} luôn ấy\`,
        () => \`ai đang dây đỏ cho xin 1 cửa chuẩn\`,
        () => \`nhịp \${pat.type} chạy mượt phết\`,
        () => \`thôi tay này ngồi soi cầu đã\`
      ];
      return pickOne(bettingMakers)();
    }

    function generateContextualChat() {
      const userA = pickRandomUser();

      // Tối đa chỉ 12% cơ hội có 1 câu bình luận ngắn nối tiếp, tuyệt đối không cãi nhau triền miên
      if (debateState && debateState.step === 1) {
        const { userA: prevUser, sideA } = debateState;
        debateState = null;
        const userB = pickRandomUser(prevUser);
        const oppS = sideA === "C" ? "l" : "c";
        const reply = pickOne([
          \`@\${prevUser} t lại nghiêng về \${oppS} hơn\`,
          \`thử theo \${prevUser} tay này xem\`,
          \`@\${prevUser} cầu này \${oppS} cũng đẹp mà\`
        ]);
        recordChatHistory(reply);
        return { user: userB, text: reply };
      }
      debateState = null;

      let chosen = "";
      for (let i = 0; i < 15; i++) {
        const cand = buildDynamicNaturalChat();
        if (!isTooSimilarToRecent(cand)) {
          chosen = cand;
          break;
        }
      }
      if (!chosen) {
        chosen = buildDynamicNaturalChat();
      }
      recordChatHistory(chosen);

      if (Math.random() < 0.12 && serverState && serverState.phase === "BETTING") {
        debateState = {
          userA,
          sideA: chosen.includes("l") && !chosen.includes("c") ? "L" : "C",
          step: 1
        };
      }

      return { user: userA, text: chosen };
    }

    function getMyDisplayName() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        const u = tg.initDataUnsafe.user;
        if (u.username) return u.username;
        const full = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
        if (full) return full;
      }
      return "Bạn";
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function appendChatMessage(user, text, vip = "", isMe = false) {
      const feed = document.getElementById("chatFeed");
      if (!feed) return;
      const item = document.createElement("div");
      item.className = "chat-msg" + (isMe ? " me" : "");
      const vipHtml = vip ? \`<span class="chat-vip">\${escapeHtml(vip)}</span>\` : "";
      item.innerHTML = \`\${vipHtml}<span class="chat-user">\${escapeHtml(user)}:</span><span class="chat-text">\${escapeHtml(text)}</span>\`;
      feed.appendChild(item);
      while (feed.children.length > 35) {
        feed.removeChild(feed.firstChild);
      }
      feed.scrollTop = feed.scrollHeight;
    }

    function dismissKeyboard() {
      const input = document.getElementById("chatInput");
      if (input) {
        input.blur();
        input.setAttribute("readonly", "readonly");
        setTimeout(() => {
          input.removeAttribute("readonly");
        }, 60);
      }
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      window.scrollTo(0, 0);
    }

    function sendPlayerChat(e) {
      if (e) e.preventDefault();
      const input = document.getElementById("chatInput");
      const val = (input.value || "").trim();
      if (!val) {
        dismissKeyboard();
        return;
      }
      const myVipBadge = myTotalWonAmount >= 5000000 ? "VIP" : "";
      const myName = getMyDisplayName();
      appendChatMessage(myName, val, myVipBadge, true);
      input.value = "";
      dismissKeyboard();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");

      // Nếu người chơi chat nhắc tới tài/xỉu/cầu -> người chơi khác phản hồi tự nhiên sau 1.2s
      const lower = val.toLowerCase();
      if (lower.includes("chẵn") || lower.includes("lẻ") || lower.startsWith("c") || lower.startsWith("l") || lower.includes("cầu")) {
        setTimeout(() => {
          const responder = pickRandomUser(myName);
          const isMentionTai = lower.includes("chẵn") || /^c(\\s|\\d|$)/.test(lower);
          const replyText = isMentionTai
            ? \`@\${myName} chuẩn luôn, t cũng đang kết tài tay này\`
            : \`@\${myName} ngược máu r, t đang vã ngược lại xem ai húp\`;
          appendChatMessage(responder, replyText, "", false);
        }, 1200);
      }
    }

    function spawnVirtualChat() {
      const msg = generateContextualChat();
      appendChatMessage(msg.user, msg.text, "", false);

      const onlineEl = document.getElementById("onlineChatCount");
      if (onlineEl) {
        const cnt = 115 + Math.floor(Math.random() * 48);
        onlineEl.textContent = \`🟢 \${cnt}\`;
      }
    }

    let topWinners = [
      { name: "tayphu500k", amount: 48650000 },
      { name: "KhongMinh369", amount: 34200000 },
      { name: "Anhminhbao1", amount: 27850000 },
      { name: "Tay666668", amount: 19400000 },
      { name: "chinecon1234999", amount: 14750000 }
    ];

    function fmtCompactWin(n) {
      const num = Number(n || 0);
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(".0", "") + "M";
      }
      return fmtNum(num);
    }

    function renderTopWinners() {
      const listEl = document.getElementById("topWinList");
      if (!listEl) return;
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      listEl.innerHTML = sorted.map((item, idx) => {
        const rank = idx + 1;
        const medal = rank === 1 ? "👑" : rank;
        return \`
          <div class="top-win-item rank-\${rank}">
            <div class="top-win-top">
              <span class="rank-badge">\${medal}</span>
              <span class="top-win-name">\${escapeHtml(item.name)}</span>
            </div>
            <div class="top-win-amount">+\${fmtCompactWin(item.amount)}</div>
          </div>
        \`;
      }).join("");
    }

    function bumpLeaderboardOnRoundResult() {
      if (!serverState || serverState.phase !== "RESULT") return;
      if (!lockedResultByRound.has(serverState.roundId)) return;
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const idx = Math.floor(Math.random() * topWinners.length);
      const gain = (Math.floor(Math.random() * 18) + 5) * 100000;
      topWinners[idx].amount += gain;

      if (serverState.settlement && serverState.settlement.payout > 0) {
        myTotalWonAmount += serverState.settlement.payout;
        const myName = getMyDisplayName();
        const existing = topWinners.find(w => w.name === myName);
        if (existing) {
          existing.amount += serverState.settlement.payout;
        } else {
          topWinners.push({ name: myName, amount: serverState.settlement.payout });
        }
      }
      renderTopWinners();
      spawnVirtualChat();
    }

    function initGame() {
      if (tg) {
        tg.ready();
        tg.expand();
      }
      renderChips();
      renderBeads();
      [1, 0, 1, 0].forEach((v, i) => {
        const el = document.getElementById("coin" + (i + 1));
        if (el) el.className = "xd-coin xd-coin-" + (i + 1) + (v === 1 ? " red" : " white");
      });
      renderTopWinners();
      for (let i = 0; i < 5; i++) {
        const initMsg = generateContextualChat();
        appendChatMessage(initMsg.user, initMsg.text, "", false);
      }
      const chatInputEl = document.getElementById("chatInput");
      if (chatInputEl) {
        chatInputEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.keyCode === 13) {
            ev.preventDefault();
            sendPlayerChat(ev);
          }
        });
      }
      ["touchstart", "pointerdown", "mousedown"].forEach((evtName) => {
        document.addEventListener(evtName, (ev) => {
          const active = document.activeElement;
          const inputEl = document.getElementById("chatInput");
          const isInputFocused = (active && active.id === "chatInput") || (inputEl && document.activeElement === inputEl);
          if (isInputFocused && ev.target !== inputEl && !ev.target.closest(".chat-input-row")) {
            dismissKeyboard();
          }
        }, { capture: true, passive: true });
      });

      syncServerState(true);
      let lastTriggeredBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 40;
        // Chạm đúng giây mở bát (mod === 30) hoặc phiên mới (mod === 0) -> lấy kết quả & cộng tiền thưởng ngay lập tức
        if ((mod === 30 || mod === 0) && lastTriggeredBoundarySec !== estServerSec) {
          lastTriggeredBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            bumpLeaderboardOnRoundResult();
            if (mod === 30 && serverState && !serverState.settlement) {
              setTimeout(() => syncServerState(true).then(() => bumpLeaderboardOnRoundResult()), 300);
            }
          });
        }
      }, 100);
      setInterval(() => {
        syncServerState().then(() => bumpLeaderboardOnRoundResult());
      }, 500);
      setInterval(spawnVirtualChat, 3600);
    }

    initGame();
  </script>
</body>
</html>`;

const SHARED_ROUND_CYCLE = 40;
const SHARED_BET_WINDOW = 30;
const SHARED_LOCK_LAST = 5;

function getSharedRoundClock() {
  const nowSec = Math.floor(Date.now() / 1000);
  const roundId = 7000000 + Math.floor(nowSec / SHARED_ROUND_CYCLE);
  const elapsedInRound = nowSec % SHARED_ROUND_CYCLE;
  const isBetting = elapsedInRound < SHARED_BET_WINDOW;
  const timeLeft = isBetting
    ? SHARED_BET_WINDOW - elapsedInRound
    : SHARED_ROUND_CYCLE - elapsedInRound;
  const canBet = isBetting && timeLeft > SHARED_LOCK_LAST;
  return {
    roundId,
    elapsedInRound,
    phase: isBetting ? "BETTING" : "RESULT",
    timeLeft,
    canBet,
  };
}

const MEMORY_XOCDIA_ROUND_STORE = new Map();

// =========================================================================
// SERVER CHUNG XÓC ĐĨA ĐỒNG BỘ REAL-TIME CHO TOÀN BỘ NGƯỜI CHƠI
// =========================================================================
async function getDeterministicXocDiaCoins(roundId, env) {
  const seedStr = `XOCDIA:${roundId}:${env.ADMIN_SECRET || "GAME_BAI_HUB_2026"}`;
  const data = new TextEncoder().encode(seedStr);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hashBuf);
  return [
    bytes[0] % 2,
    bytes[1] % 2,
    bytes[2] % 2,
    bytes[3] % 2,
  ];
}

async function getSharedXocDiaRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 44; r <= endRound; r++) {
    const coins = await getDeterministicXocDiaCoins(r, env);
    const redCnt = coins.reduce((s, v) => s + v, 0);
    list.push(redCnt); // 0: 4 trắng (0), 1: 3 trắng 1 đỏ (3), 2: 2 đỏ 2 trắng (2), 3: 1 trắng 3 đỏ (1), 4: 4 đỏ (4)
  }
  return list;
}

function getAmbientXocDiaPoolStats(roundId, elapsedInRound) {
  const effectiveSec = Math.min(elapsedInRound, SHARED_BET_WINDOW - SHARED_LOCK_LAST);
  const baseChan = ((roundId * 8317) % 4500000) + 1200000;
  const baseLe = ((roundId * 6947) % 4500000) + 1200000;
  const stepChan = ((roundId * 149) % 220000) + 140000;
  const stepLe = ((roundId * 181) % 220000) + 140000;
  return {
    ambientChan: baseChan + effectiveSec * stepChan,
    ambientLe: baseLe + effectiveSec * stepLe,
    ambientCntChan: 14 + ((roundId * 5) % 25) + Math.floor(effectiveSec * 0.9),
    ambientCntLe: 14 + ((roundId * 13) % 25) + Math.floor(effectiveSec * 0.9),
  };
}

async function getSharedXocDiaLedger(roundId, env) {
  const key = `XD_ROUND_${roundId}`;
  if (MEMORY_XOCDIA_ROUND_STORE.has(key)) {
    return MEMORY_XOCDIA_ROUND_STORE.get(key);
  }
  if (env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(key, { type: "json" });
      if (raw && typeof raw === "object") {
        const parsed = {
          totalTai: Number(raw.totalTai || 0),
          totalXiu: Number(raw.totalXiu || 0),
          cntTai: Number(raw.cntTai || 0),
          cntXiu: Number(raw.cntXiu || 0),
          users: raw.users || {},
        };
        MEMORY_XOCDIA_ROUND_STORE.set(key, parsed);
        return parsed;
      }
    } catch (e) {}
  }
  return { totalTai: 0, totalXiu: 0, cntTai: 0, cntXiu: 0, users: {} };
}

async function saveSharedXocDiaLedger(roundId, ledger, env) {
  const key = `XD_ROUND_${roundId}`;
  MEMORY_XOCDIA_ROUND_STORE.set(key, ledger);
  if (MEMORY_XOCDIA_ROUND_STORE.size > 40) {
    const firstKey = MEMORY_XOCDIA_ROUND_STORE.keys().next().value;
    MEMORY_XOCDIA_ROUND_STORE.delete(firstKey);
  }
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), {
      expirationTtl: 600,
    });
  } catch (e) {}
}

async function settleUserForXocDiaRoundIfNeeded(roundId, userId, ledger, config, env, getUserBalance, setUserBalance) {
  const userEntry = ledger.users[userId];
  if (!userEntry) return null;
  const betChan = Number(userEntry.tai || 0);
  const betLe = Number(userEntry.xiu || 0);
  const betW4 = Number(userEntry.W4 || 0);
  const betR4 = Number(userEntry.R4 || 0);
  const betR3W1 = Number(userEntry.R3W1 || 0);
  const betW3R1 = Number(userEntry.W3R1 || 0);
  const betR2W2 = Number(userEntry.R2W2 || 0);
  const totalBet = betChan + betLe + betW4 + betR4 + betR3W1 + betW3R1 + betR2W2;
  if (totalBet <= 0) return null;

  const coins = await getDeterministicXocDiaCoins(roundId, env);
  const redCnt = coins.reduce((s, v) => s + v, 0);
  const isEven = redCnt % 2 === 0;
  const rate = config.xocdia_payout_rate || 1.95;
  const tuRate = config.xocdia_tu_rate || 14.5;
  const baRate = config.xocdia_ba_rate || 3.95;
  const haiRate = config.xocdia_hai_rate || 2.5;

  let payout = 0;
  if (isEven && betChan > 0) payout += Math.floor(betChan * rate);
  if (!isEven && betLe > 0) payout += Math.floor(betLe * rate);
  if (redCnt === 0 && betW4 > 0) payout += Math.floor(betW4 * tuRate);       // 4 Trắng 1:14.5
  if (redCnt === 4 && betR4 > 0) payout += Math.floor(betR4 * tuRate);       // 4 Đỏ 1:14.5
  if (redCnt === 3 && betR3W1 > 0) payout += Math.floor(betR3W1 * baRate);   // 3 Đỏ 1 Trắng 1:3.95
  if (redCnt === 1 && betW3R1 > 0) payout += Math.floor(betW3R1 * baRate);   // 3 Trắng 1 Đỏ 1:3.95
  if (redCnt === 2 && betR2W2 > 0) payout += Math.floor(betR2W2 * haiRate);  // 2 Đỏ 2 Trắng 1:2.5

  const net = payout - totalBet;

  if (!userEntry.settled) {
    userEntry.settled = true;
    userEntry.payout = payout;
    userEntry.net = net;
    await saveSharedXocDiaLedger(roundId, ledger, env);
    if (payout > 0 && typeof getUserBalance === "function" && typeof setUserBalance === "function") {
      const curBal = await getUserBalance(userId, config, env);
      await setUserBalance(userId, curBal + payout, env);
    }
  }

  return {
    totalBet,
    payout: userEntry.payout ?? payout,
    net: userEntry.net ?? net,
  };
}

async function buildSharedXocDiaClientState(userId, config, env, getUserBalance, setUserBalance, preloaded = {}) {
  const clock = preloaded.clock || getSharedRoundClock();
  const [ledger, history, balance] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getSharedXocDiaLedger(clock.roundId, env),
    getSharedXocDiaRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : getUserBalance(userId, config, env),
  ]);
  const ambient = getAmbientXocDiaPoolStats(clock.roundId, clock.elapsedInRound);
  const userEntry = ledger.users[userId] || {};

  let coins = null;
  let coinsRoundId = null;
  let settlement = null;
  let finalBalance = balance;
  if (clock.phase === "RESULT") {
    coins = await getDeterministicXocDiaCoins(clock.roundId, env);
    coinsRoundId = clock.roundId;
    const wasSettled = Boolean(userEntry.settled);
    settlement = await settleUserForXocDiaRoundIfNeeded(
      clock.roundId,
      userId,
      ledger,
      config,
      env,
      getUserBalance,
      setUserBalance
    );
    if (!wasSettled && settlement && settlement.payout > 0) {
      finalBalance = balance + settlement.payout;
    }
  }

  return {
    serverNow: Date.now(),
    roundId: clock.roundId,
    elapsedInRound: clock.elapsedInRound,
    phase: clock.phase,
    timeLeft: clock.timeLeft,
    canBet: clock.canBet,
    poolTAI: ambient.ambientChan + ledger.totalTai,
    poolXIU: ambient.ambientLe + ledger.totalXiu,
    cntTAI: ambient.ambientCntChan + ledger.cntTai,
    cntXIU: ambient.ambientCntLe + ledger.cntXiu,
    myBetTAI: Number(userEntry.tai || 0),
    myBetXIU: Number(userEntry.xiu || 0),
    myBetW4: Number(userEntry.W4 || 0),
    myBetR4: Number(userEntry.R4 || 0),
    myBetR3W1: Number(userEntry.R3W1 || 0),
    myBetW3R1: Number(userEntry.W3R1 || 0),
    myBetR2W2: Number(userEntry.R2W2 || 0),
    coins,
    coinsRoundId,
    settlement,
    history,
    balance: finalBalance,
  };
}

export async function handleSharedXocDiaState(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const state = await buildSharedXocDiaClientState(userId, config, env, getUserBalance, setUserBalance);
  return new Response(JSON.stringify({ ok: true, state }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleSharedXocDiaBet(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const allowedSides = ["TAI", "XIU", "W4", "R4", "R3W1", "W3R1", "R2W2"];
  const side = allowedSides.includes(body.side) ? body.side : "TAI";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const clock = getSharedRoundClock();
  if (!clock.canBet) {
    return new Response(
      JSON.stringify({ ok: false, error: "⛔ Đã hết thời gian đặt cược cho phiên này!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const [currentBalance, ledger] = await Promise.all([
    getUserBalance(userId, config, env),
    getSharedXocDiaLedger(clock.roundId, env),
  ]);

  let betAmount = 0;
  if (body.bet === "ALL") {
    if (currentBalance <= 0) {
      return new Response(
        JSON.stringify({ ok: false, error: "Số dư bằng 0đ, không thể đặt Tất Tay!" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    betAmount = currentBalance;
  } else {
    betAmount = parseInt(body.bet, 10) || 10000;
    if (betAmount <= 0 || currentBalance < betAmount) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const newBalance = Math.max(0, currentBalance - betAmount);

  if (!ledger.users[userId]) {
    ledger.users[userId] = { tai: 0, xiu: 0, W4: 0, R4: 0, R3W1: 0, W3R1: 0, R2W2: 0, settled: false };
  }
  if (side === "TAI") {
    if (!ledger.users[userId].tai) ledger.cntTai += 1;
    ledger.users[userId].tai = (ledger.users[userId].tai || 0) + betAmount;
    ledger.totalTai += betAmount;
  } else if (side === "XIU") {
    if (!ledger.users[userId].xiu) ledger.cntXiu += 1;
    ledger.users[userId].xiu = (ledger.users[userId].xiu || 0) + betAmount;
    ledger.totalXiu += betAmount;
  } else {
    ledger.users[userId][side] = (ledger.users[userId][side] || 0) + betAmount;
    if (side === "W4" || side === "R4" || side === "R2W2") {
      ledger.totalTai += betAmount;
    } else {
      ledger.totalXiu += betAmount;
    }
  }

  const [, , state] = await Promise.all([
    setUserBalance(userId, newBalance, env),
    saveSharedXocDiaLedger(clock.roundId, ledger, env),
    buildSharedXocDiaClientState(userId, config, env, getUserBalance, setUserBalance, { clock, ledger, balance: newBalance }),
  ]);

  return new Response(
    JSON.stringify({
      ok: true,
      placedAmount: betAmount,
      newBalance,
      state,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}


export async function handleXocDiaCallback(data, chatId, messageId, userId, config, env, botToken, deps) {
  const { getUserBalance, setUserBalance, resolveBetAmount, buildBetAmountKeyboard, callTelegram } = deps;

  // =========================================================================
  // GAME 2: XÓC ĐĨA ⚪ (CHẴN / LẺ + 5 CỬA VỊ - 4 ĐỒNG XU 🔴⚪️)
  // =========================================================================
  if (data === "game_xocdia") {
    const rate = config.xocdia_payout_rate || 1.95;
    const tuRate = config.xocdia_tu_rate || 14.5;
    const baRate = config.xocdia_ba_rate || 3.95;
    const haiRate = config.xocdia_hai_rate || 2.5;
    const guideText = [
      "⚪ <b>GAME XÓC ĐĨA - XÓC 4 ĐỒNG XU 🔴⚪️</b> ⚪",
      "",
      "📖 <b>Tỷ lệ trả thưởng:</b>",
      `• <b>CHẴN / LẺ:</b> <b>1:${rate}</b>`,
      `• <b>⚪️⚪️⚪️⚪️ (4 Trắng) / 🔴🔴🔴🔴 (4 Đỏ):</b> <b>1:${tuRate}</b>`,
      `• <b>🔴🔴🔴⚪️ (3 Đỏ) / ⚪️⚪️⚪️🔴 (3 Trắng):</b> <b>1:${baRate}</b>`,
      `• <b>🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng):</b> <b>1:${haiRate}</b>`,
      "",
      "👇 <b>Mời bạn chọn cửa đặt cược bên dưới:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              { text: "🔴 ĐẶT CHẴN", callback_data: "xd_side_CHAN" },
              { text: "⚪️ ĐẶT LẺ", callback_data: "xd_side_LE" },
            ],
            [
              { text: `⚪️⚪️⚪️⚪️ (1:${tuRate})`, callback_data: "xd_side_W4" },
              { text: `🔴🔴🔴🔴 (1:${tuRate})`, callback_data: "xd_side_R4" },
            ],
            [
              { text: `🔴🔴🔴⚪️ (1:${baRate})`, callback_data: "xd_side_R3W1" },
              { text: `⚪️⚪️⚪️🔴 (1:${baRate})`, callback_data: "xd_side_W3R1" },
            ],
            [
              { text: `🔴🔴⚪️⚪️ (1:${haiRate})`, callback_data: "xd_side_R2W2" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("xd_side_")) {
    const side = data.replace("xd_side_", "");
    const xdLabels = {
      CHAN: "🔴 ĐẶT CHẴN",
      LE: "⚪️ ĐẶT LẺ",
      W4: "⚪️⚪️⚪️⚪️ (4 Trắng)",
      R4: "🔴🔴🔴🔴 (4 Đỏ)",
      R3W1: "🔴🔴🔴⚪️ (3 Đỏ 1 Trắng)",
      W3R1: "⚪️⚪️⚪️🔴 (3 Trắng 1 Đỏ)",
      R2W2: "🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng)",
    };
    const sideLabel = xdLabels[side] || side;
    const balance = await getUserBalance(userId, config, env);

    const betText = [
      "⚪ <b>XÓC ĐĨA - CHỌN MỨC CƯỢC</b> ⚪",
      "",
      `🎯 Cửa bạn chọn: <b>${sideLabel}</b>`,
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 Chọn mệnh giá cược bên dưới để hệ thống xóc đĩa:",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: betText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildBetAmountKeyboard("xd_bet", side, "game_xocdia"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("xd_bet_")) {
    const parts = data.split("_");
    const side = parts[2];
    const amount = await resolveBetAmount(parts[3], userId, chatId, config, env, botToken);
    if (!amount) return;
    await playXocDiaRound(chatId, messageId, userId, side, amount, parts[3] === "ALL", config, env, botToken, getUserBalance, setUserBalance, callTelegram);
    return;
  }

  return false;
}

// =========================================================================
// 2. LOGIC XÓC ĐĨA 🔴⚪️
// =========================================================================
async function playXocDiaRound(chatId, messageId, userId, side, amount, isAllIn, config, env, botToken, getUserBalance, setUserBalance, callTelegram) {
  const xdLabels = {
    CHAN: "🔴 ĐẶT CHẴN",
    LE: "⚪️ ĐẶT LẺ",
    W4: "⚪️⚪️⚪️⚪️ (4 Trắng)",
    R4: "🔴🔴🔴🔴 (4 Đỏ)",
    R3W1: "🔴🔴🔴⚪️ (3 Đỏ 1 Trắng)",
    W3R1: "⚪️⚪️⚪️🔴 (3 Trắng 1 Đỏ)",
    R2W2: "🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng)",
  };
  const sideLabel = xdLabels[side] || side;
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.xocdia_payout_rate || 1.95;
  const tuRate = config.xocdia_tu_rate || 14.5;
  const baRate = config.xocdia_ba_rate || 3.95;
  const haiRate = config.xocdia_hai_rate || 2.5;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "⚪ <b>ĐANG XÓC ĐĨA...</b> ⚪",
        "",
        `• Cửa đặt: <b>${sideLabel}</b>`,
        `• Tiền cược: <b>${betTag}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const animMsg = await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: "🥣 <b>[ 🔴 ⚪️ 🔴 ⚪️ ]</b> — <i>Đang xóc...</i>",
      parse_mode: "HTML",
    },
    botToken
  );

  const animMsgId = animMsg?.result?.message_id;
  const frames = [
    "🥣 <b>[ ⚪️ 🔴 ⚪️ 🔴 ]</b> — <i>Lắc bát...</i>",
    "🥣 <b>[ 🔴 🔴 ⚪️ ⚪️ ]</b> — <i>Chuẩn bị mở bát...</i>",
  ];

  for (const frame of frames) {
    await sleep(350);
    if (animMsgId) {
      await callTelegram(
        "editMessageText",
        {
          chat_id: chatId,
          message_id: animMsgId,
          text: frame,
          parse_mode: "HTML",
        },
        botToken
      );
    }
  }

  await sleep(350);

  const coins = [
    Math.random() < 0.5 ? 1 : 0,
    Math.random() < 0.5 ? 1 : 0,
    Math.random() < 0.5 ? 1 : 0,
    Math.random() < 0.5 ? 1 : 0,
  ];
  const redCount = coins.reduce((sum, c) => sum + c, 0);
  const whiteCount = 4 - redCount;
  const coinIcons = coins.map((c) => (c === 1 ? "🔴" : "⚪️")).join(" ");

  if (animMsgId) {
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: animMsgId,
        text: `🍽️ <b>MỞ BÁT: [ ${coinIcons} ]</b>`,
        parse_mode: "HTML",
      },
      botToken
    );
  }

  const isEven = redCount % 2 === 0;
  let resultText = isEven
    ? `🔴 CHẴN (${redCount} Đỏ - ${whiteCount} Trắng)`
    : `⚪️ LẺ (${redCount} Đỏ - ${whiteCount} Trắng)`;
  let isWin = false;
  let winAmount = 0;

  if (side === "CHAN" && isEven) {
    isWin = true;
    winAmount = Math.floor(amount * rate);
  } else if (side === "LE" && !isEven) {
    isWin = true;
    winAmount = Math.floor(amount * rate);
  } else if (side === "W4" && redCount === 0) {
    isWin = true;
    winAmount = Math.floor(amount * tuRate);
  } else if (side === "R4" && redCount === 4) {
    isWin = true;
    winAmount = Math.floor(amount * tuRate);
  } else if (side === "R3W1" && redCount === 3) {
    isWin = true;
    winAmount = Math.floor(amount * baRate);
  } else if (side === "W3R1" && redCount === 1) {
    isWin = true;
    winAmount = Math.floor(amount * baRate);
  } else if (side === "R2W2" && redCount === 2) {
    isWin = true;
    winAmount = Math.floor(amount * haiRate);
  }

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "⚪ <b>KẾT QUẢ PHIÊN XÓC ĐĨA</b> ⚪",
    "━━━━━━━━━━━━━━━━━━",
    `🪙 Kết quả xu: <b>[ ${coinIcons} ]</b>`,
    `📊 Chi tiết: <b>${resultText}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `🎯 Bạn chọn: <b>${sideLabel}</b> (${betTag})`,
    isWin
      ? (side === "W4" || side === "R4")
        ? `💥 <b>NỔ TỨ TỬ! CHÚC MỪNG BẠN THẮNG X${tuRate}!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
        : `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CHƯA MAY MẮN RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
    `💰 Số dư mới: <b>${newBalance.toLocaleString("vi-VN")}đ</b>`,
  ];

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: summaryLines.join("\n"),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "🔴 ĐẶT CHẴN", callback_data: "xd_side_CHAN" },
            { text: "⚪️ ĐẶT LẺ", callback_data: "xd_side_LE" },
          ],
          [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}


function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
