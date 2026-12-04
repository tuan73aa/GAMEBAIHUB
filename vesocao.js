// =========================================================================
// MODULE GAME VÉ SỐ CÀO 3D (WEBAPP CANVAS SCRATCH CARD + HIỆU ỨNG 3D + API)
// =========================================================================

export const VESOCAO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Vé Số Cào 3D - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg-deep: #06181f;
      --gold: #fde047;
      --gold-dark: #b45309;
      --text: #ffffff;
    }
    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
      touch-action: none;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 50% 18%, rgba(34, 211, 238, 0.25), transparent 52%),
        radial-gradient(circle at 50% 85%, rgba(250, 204, 21, 0.16), transparent 55%),
        var(--bg-deep);
      color: var(--text);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    /* KHUNG MÁY VÉ SỐ CÀO 3D */
    .cabinet-shell {
      position: relative;
      width: calc(100% - 10px);
      max-width: 350px;
      max-height: calc(100dvh - 8px);
      margin: 0 auto;
      padding: 6px 7px 8px;
      border-radius: 26px;
      background: linear-gradient(180deg, #38bdf8 0%, #0ea5e9 22%, #0284c7 68%, #0369a1 100%);
      border: 3px solid #bae6fd;
      box-shadow:
        0 18px 38px rgba(0, 0, 0, 0.78),
        inset 0 2px 8px rgba(255, 255, 255, 0.85),
        inset 0 -8px 18px rgba(7, 89, 133, 0.85);
      overflow: hidden;
    }
    .cabinet-shell::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px);
      background-size: 14px 14px;
      pointer-events: none;
    }

    #fxCanvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 60;
    }

    /* TOP BAR VÍ TIỀN & NÚT CHỨC NĂNG */
    .top-hud {
      position: relative;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin-bottom: 6px;
    }
    .wallet-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      background: linear-gradient(180deg, rgba(12, 74, 110, 0.85), rgba(7, 45, 70, 0.95));
      border: 2px solid #7dd3fc;
      border-radius: 999px;
      padding: 4px 14px 4px 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.4);
      min-width: 148px;
    }
    .wallet-icon {
      font-size: 20px;
      filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
    }
    .wallet-val {
      font-size: 15px;
      font-weight: 950;
      color: #ffffff;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
    }

    .hud-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .hud-btn {
      width: 34px;
      height: 34px;
      border-radius: 11px;
      border: 2px solid #ffffff;
      font-size: 16px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35), 0 6px 12px rgba(0, 0, 0, 0.35);
      transition: transform 0.1s ease;
    }
    .hud-btn:active {
      transform: translateY(2px) scale(0.95);
    }
    .hud-btn.help {
      background: linear-gradient(180deg, #fbbf24 0%, #d97706 100%);
      color: #ffffff;
    }
    .hud-btn.hist {
      background: linear-gradient(180deg, #fde047 0%, #eab308 100%);
      color: #78350f;
    }
    .hud-btn.sound {
      background: linear-gradient(180deg, #34d399 0%, #059669 100%);
      color: #ffffff;
    }
    .hud-btn.close {
      border-radius: 50%;
      background: linear-gradient(180deg, #f87171 0%, #dc2626 100%);
      color: #ffffff;
    }

    /* =====================================================================
       TẤM VÉ SỐ CÀO 3D CHÍNH (HỖ TRỢ TILT 3D + LẬT VÉ MỚI + LỚP PHỦ CÀO CANVAS)
       ===================================================================== */
    .ticket-stage {
      position: relative;
      z-index: 10;
      perspective: 1100px;
      margin: 0 auto;
      width: 100%;
    }
    .scratch-ticket {
      position: relative;
      width: 100%;
      border-radius: 22px;
      padding: 7px 8px 8px;
      border: 2.5px solid #fef08a;
      box-shadow:
        0 14px 28px rgba(0, 0, 0, 0.55),
        inset 0 2px 6px rgba(255, 255, 255, 0.75);
      transform-style: preserve-3d;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease;
    }
    /* Theme 3 loại vé theo mệnh giá 10K - 20K - 30K */
    .scratch-ticket.tier-10000 {
      background: linear-gradient(180deg, #10b981 0%, #059669 52%, #065f46 100%);
      border-color: #a7f3d0;
    }
    .scratch-ticket.tier-20000 {
      background: linear-gradient(180deg, #3b82f6 0%, #1d4ed8 52%, #1e3a8a 100%);
      border-color: #fde047;
    }
    .scratch-ticket.tier-30000 {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 52%, #92400e 100%);
      border-color: #fef08a;
    }

    .scratch-ticket.deal-flip {
      animation: ticketFlipIn 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes ticketFlipIn {
      0%   { transform: rotateY(-75deg) scale(0.86) translateY(-16px); opacity: 0.2; }
      65%  { transform: rotateY(8deg) scale(1.02) translateY(0); opacity: 1; }
      100% { transform: rotateY(0deg) scale(1) translateY(0); opacity: 1; }
    }

    /* Header tấm vé: Tag mệnh giá + 4 ngôi sao / vương miện 3D */
    .ticket-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    .ticket-serial {
      font-size: 10.5px;
      font-weight: 850;
      color: rgba(255, 255, 255, 0.85);
      background: rgba(0, 0, 0, 0.28);
      padding: 2px 8px;
      border-radius: 999px;
    }
    .ticket-price-pill {
      background: #ffffff;
      color: #1e3a8a;
      font-size: 14px;
      font-weight: 950;
      padding: 3px 14px;
      border-radius: 999px;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.25);
      letter-spacing: 0.4px;
    }

    .stars-banner {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      margin: 3px 2px 6px;
    }
    .lucky-star-card {
      position: relative;
      background: linear-gradient(180deg, rgba(254, 240, 138, 0.28) 0%, rgba(180, 83, 9, 0.35) 100%);
      border: 1.5px solid rgba(254, 240, 138, 0.75);
      border-radius: 12px;
      padding: 3px 2px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);
      animation: starFloat 2.2s ease-in-out infinite alternate;
    }
    .lucky-star-card:nth-child(2) { animation-delay: 0.2s; }
    .lucky-star-card:nth-child(3) { animation-delay: 0.4s; }
    .lucky-star-card:nth-child(4) { animation-delay: 0.6s; }
    .lucky-star-card.star-matched {
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 100%);
      border-color: #ffffff;
      box-shadow: 0 0 14px rgba(253, 224, 71, 0.95);
    }
    .star-badge-wrap {
      position: relative;
      width: 31px;
      height: 31px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .star-3d {
      font-size: 29px;
      line-height: 1;
      filter: drop-shadow(0 2px 0 #b45309) drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45));
    }
    .star-num-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding-top: 2px;
      font-size: 12px;
      font-weight: 950;
      color: #78350f;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
      font-variant-numeric: tabular-nums;
    }
    .star-prize-overlay {
      margin-top: 1px;
      background: rgba(15, 23, 42, 0.55);
      color: #fef08a;
      font-size: 8.5px;
      font-weight: 950;
      padding: 1px 5px;
      border-radius: 5px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .lucky-star-card.star-matched .star-prize-overlay {
      background: #dc2626;
      color: #ffffff;
    }
    @keyframes starFloat {
      from { transform: translateY(0px) scale(1); }
      to   { transform: translateY(-2px) scale(1.03); }
    }

    /* =====================================================================
       KHU VỰC CÀO CHÍNH 3 HÀNG x 5 CỘT + LỚP BẠC CÀO TƯƠNG TÁC CANVAS
       ===================================================================== */
    .main-scratch-box {
      position: relative;
      z-index: 1;
      isolation: isolate;
      background: rgba(255, 255, 255, 0.22);
      border: 2px solid rgba(255, 255, 255, 0.55);
      border-radius: 14px;
      padding: 5px;
      box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.25);
      overflow: hidden;
    }
    .symbols-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 4px;
    }
    .sym-cell {
      position: relative;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.12) 100%);
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      border-radius: 12px;
      padding: 3px 2px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
    }
    .sym-cell.win-hit {
      background: linear-gradient(180deg, rgba(254, 240, 138, 0.52) 0%, rgba(245, 158, 11, 0.38) 100%);
      border-color: #fde047;
      box-shadow: 0 0 14px rgba(253, 224, 71, 0.9);
      animation: winCellBounce 0.6s ease infinite alternate;
    }
    @keyframes winCellBounce {
      from { transform: scale(1); }
      to   { transform: scale(1.06); }
    }
    .sym-disc {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ffffff 0%, #e0e7ff 62%, #a5b4fc 100%);
      border: 2px solid #ffffff;
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.32), inset 0 2px 4px rgba(255, 255, 255, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14.5px;
      font-weight: 950;
      color: #1e3a8a;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.3px;
    }
    .sym-cell.win-hit .sym-disc {
      background: radial-gradient(circle at 30% 25%, #fef9c3 0%, #fde047 65%, #f59e0b 100%);
      color: #991b1b;
    }
    .sym-prize-tag {
      width: 94%;
      background: rgba(15, 23, 42, 0.42);
      border-radius: 5px;
      padding: 1.5px 2px;
      text-align: center;
      font-size: 8.5px;
      font-weight: 950;
      color: #fef08a;
      letter-spacing: 0.2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .sym-cell.win-hit .sym-prize-tag {
      background: #dc2626;
      color: #ffffff;
    }

    /* Canvas lớp bạc phủ lên 15 ô chính */
    #mainScratchCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 30;
      cursor: crosshair;
      touch-action: none;
      border-radius: 12px;
      transition: opacity 0.3s ease;
    }
    #mainScratchCanvas.cleared {
      opacity: 0;
      pointer-events: none;
    }

    /* Đường răng cưa tách phần thưởng phụ Bonus */
    .perforation-divider {
      position: relative;
      height: 12px;
      margin: 5px -8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .perforation-divider::before {
      content: "";
      width: 82%;
      border-top: 4px dotted rgba(255, 255, 255, 0.85);
    }
    .notch-left, .notch-right {
      position: absolute;
      top: 50%;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #0284c7;
      transform: translateY(-50%);
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.45);
    }
    .notch-left { left: -9px; }
    .notch-right { right: -9px; }

    /* =====================================================================
       KHU VỰC Ô CÀO THƯỞNG PHỤ BONUS (TRÙNG BIỂU TƯỢNG HEO ĐẤT +50.000Đ)
       ===================================================================== */
    .bonus-section {
      display: grid;
      grid-template-columns: 82px 1fr;
      gap: 8px;
      align-items: stretch;
    }
    .bonus-scratch-wrap {
      position: relative;
      height: 62px;
      border-radius: 12px;
      background: linear-gradient(180deg, #fef08a 0%, #f59e0b 100%);
      border: 2.5px solid #ffffff;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .bonus-reveal-icon {
      font-size: 28px;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
    }
    .bonus-reveal-lbl {
      font-size: 8.5px;
      font-weight: 950;
      color: #78350f;
      text-transform: uppercase;
    }
    #bonusScratchCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 15;
      cursor: crosshair;
      touch-action: none;
      transition: opacity 0.35s ease;
    }
    #bonusScratchCanvas.cleared {
      opacity: 0;
      pointer-events: none;
    }

    .bonus-info-card {
      background: linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%);
      border: 2px solid #ffffff;
      border-radius: 14px;
      padding: 6px 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }
    .bonus-info-card.bonus-won {
      background: linear-gradient(180deg, #fef08a 0%, #fde047 100%);
      border-color: #ef4444;
      box-shadow: 0 0 16px rgba(253, 224, 71, 0.95);
    }
    .bonus-desc {
      font-size: 10.5px;
      font-weight: 800;
      color: #0c4a6e;
      line-height: 1.28;
    }
    .bonus-desc strong {
      display: block;
      margin-top: 2px;
      font-size: 12px;
      font-weight: 950;
      color: #dc2626;
    }
    .bonus-target-icon {
      font-size: 30px;
      flex-shrink: 0;
      filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.25));
      animation: pigWiggle 1.8s ease-in-out infinite;
    }
    @keyframes pigWiggle {
      0%, 100% { transform: rotate(-5deg); }
      50%      { transform: rotate(6deg) scale(1.06); }
    }

    /* THANH HÀNH ĐỘNG NHANH: MUA VÉ MỚI / CÀO NHANH TẤT CẢ */
    .action-bar {
      position: relative;
      z-index: 10;
      margin-top: 7px;
      display: grid;
      grid-template-columns: 1fr 1.25fr;
      gap: 8px;
    }
    .act-btn {
      border: 2px solid #ffffff;
      border-radius: 14px;
      padding: 7px 6px;
      font-size: 12px;
      font-weight: 950;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35), 0 6px 14px rgba(0, 0, 0, 0.3);
      transition: transform 0.1s ease, opacity 0.2s ease;
    }
    .act-btn:active {
      transform: translateY(3px) scale(0.97);
    }
    .act-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }
    .act-btn.scratch-all {
      background: linear-gradient(180deg, #34d399 0%, #059669 100%);
      color: #ffffff;
    }
    .act-btn.buy-new {
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 65%, #d97706 100%);
      color: #111827;
    }

    /* DÃY CHỌN 3 LOẠI VÉ CÀO MINI Ở DƯỚI CÙNG (10.000 - 20.000 - 30.000) */
    .ticket-selector-row {
      position: relative;
      z-index: 10;
      margin-top: 7px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .mini-ticket-card {
      border-radius: 14px;
      padding: 4px 5px 5px;
      border: 2.5px solid rgba(255, 255, 255, 0.65);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.4);
      transition: transform 0.15s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
      opacity: 0.85;
    }
    .mini-ticket-card:active {
      transform: scale(0.95);
    }
    .mini-ticket-card.active {
      opacity: 1;
      transform: translateY(-3px) scale(1.03);
      border-color: #fde047;
      box-shadow: 0 0 18px rgba(253, 224, 71, 0.85), 0 6px 14px rgba(0, 0, 0, 0.5);
    }
    .mini-ticket-card.t10 {
      background: linear-gradient(180deg, #34d399 0%, #059669 100%);
    }
    .mini-ticket-card.t20 {
      background: linear-gradient(180deg, #60a5fa 0%, #2563eb 100%);
    }
    .mini-ticket-card.t30 {
      background: linear-gradient(180deg, #fbbf24 0%, #d97706 100%);
    }
    .mini-preview-box {
      width: 100%;
      background: rgba(255, 255, 255, 0.24);
      border-radius: 8px;
      padding: 3px;
      text-align: center;
    }
    .mini-stars {
      font-size: 9px;
      letter-spacing: 1px;
      margin-bottom: 2px;
    }
    .mini-dots {
      font-size: 7px;
      line-height: 1.25;
      color: rgba(255, 255, 255, 0.92);
      letter-spacing: 1px;
    }
    .mini-price {
      font-size: 12px;
      font-weight: 950;
      color: #ffffff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
    }

    /* BANNER THÔNG BÁO KẾT QUẢ TRÚNG THƯỞNG */
    .result-toast {
      position: relative;
      z-index: 12;
      margin-top: 8px;
      min-height: 24px;
      text-align: center;
      font-size: 13px;
      font-weight: 950;
      color: #fef08a;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.75);
    }
    .result-toast.win {
      color: #fde047;
      animation: pulseWinText 0.6s infinite alternate;
    }
    @keyframes pulseWinText {
      from { transform: scale(0.98); }
      to   { transform: scale(1.05); }
    }

    /* POPUP HƯỚNG DẪN & LỊCH SỬ */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(4px);
      z-index: 80;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open {
      display: flex;
    }
    .modal-card {
      width: 100%;
      max-width: 360px;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
      border: 2px solid #fde047;
      border-radius: 20px;
      padding: 14px;
      color: #f8fafc;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.85);
    }
    .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15);
      padding-bottom: 8px;
      margin-bottom: 10px;
      font-size: 14px;
      font-weight: 950;
      color: #fde047;
    }
    .modal-close {
      background: #ef4444;
      border: none;
      color: #fff;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-weight: 900;
      cursor: pointer;
    }
    .modal-body {
      font-size: 12px;
      line-height: 1.48;
      max-height: 280px;
      overflow-y: auto;
    }
    .hist-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 8px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.06);
      margin-bottom: 6px;
      font-size: 11.5px;
    }
    .hist-win { color: #34d399; font-weight: 900; }
    .hist-lose { color: #94a3b8; font-weight: 700; }
  </style>
</head>
<body>
  <canvas id="fxCanvas"></canvas>

  <div class="cabinet-shell">
    <!-- TOP HUD -->
    <div class="top-hud">
      <div class="wallet-pill">
        <span class="wallet-icon">👛</span>
        <span class="wallet-val" id="balanceDisplay">...</span>
      </div>
      <div class="hud-actions">
        <button type="button" class="hud-btn sound" id="soundBtn" onclick="toggleSound()" title="Âm thanh">🔊</button>
        <button type="button" class="hud-btn help" onclick="openModal('helpModal')" title="Thể lệ">?</button>
        <button type="button" class="hud-btn hist" onclick="openModal('histModal')" title="Lịch sử cào">🕒</button>
        <button type="button" class="hud-btn close" onclick="closeWebApp()" title="Thoát">✕</button>
      </div>
    </div>

    <!-- TẤM VÉ SỐ CÀO 3D -->
    <div class="ticket-stage">
      <div class="scratch-ticket tier-20000" id="scratchTicket">
        <div class="ticket-top-row">
          <span class="ticket-serial" id="ticketSerial">#VSC-0001</span>
          <span class="ticket-price-pill" id="ticketPriceBadge">20.000</span>
        </div>

        <div class="stars-banner" id="starsBanner"></div>

        <!-- KHU VỰC CÀO CHÍNH 3x5 -->
        <div class="main-scratch-box" id="mainScratchBox">
          <div class="symbols-grid" id="symbolsGrid"></div>
          <canvas id="mainScratchCanvas"></canvas>
        </div>

        <!-- ĐƯỜNG RĂNG CƯA -->
        <div class="perforation-divider">
          <span class="notch-left"></span>
          <span class="notch-right"></span>
        </div>

        <!-- Ô THƯỞNG PHỤ BONUS -->
        <div class="bonus-section">
          <div class="bonus-scratch-wrap" id="bonusScratchWrap">
            <span class="bonus-reveal-icon" id="bonusRevealIcon">💎</span>
            <span class="bonus-reveal-lbl" id="bonusRevealLbl">KIM CƯƠNG</span>
            <canvas id="bonusScratchCanvas"></canvas>
          </div>
          <div class="bonus-info-card" id="bonusInfoCard">
            <div class="bonus-desc">
              Nếu hình trong ô cào ra trùng với ô kế bên thì bạn trúng
              <strong id="bonusPrizeLabel">50.000 Đ</strong>
            </div>
            <div class="bonus-target-icon" id="bonusTargetIcon">💎</div>
          </div>
        </div>
      </div>
    </div>

    <div class="result-toast" id="resultToast" style="display:none"></div>

    <!-- NÚT HÀNH ĐỘNG -->
    <div class="action-bar">
      <button type="button" class="act-btn scratch-all" id="btnScratchAll" onclick="scratchAllInstant()">
        ⚡ CÀO NHANH
      </button>
      <button type="button" class="act-btn buy-new" id="btnBuyTicket" onclick="buyAndDealNewTicket()">
        🎟️ MUA VÉ 20.000Đ
      </button>
    </div>

    <!-- CHỌN 3 LOẠI VÉ CÀO (10.000 - 20.000 - 30.000) -->
    <div class="ticket-selector-row">
      <div class="mini-ticket-card t10" id="cardTier10000" onclick="selectTicketPrice(10000)">
        <div class="mini-preview-box">
          <div class="mini-stars">🪙🪙🪙🪙</div>
          <div class="mini-dots">⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪</div>
        </div>
        <div class="mini-price">10.000</div>
      </div>

      <div class="mini-ticket-card t20 active" id="cardTier20000" onclick="selectTicketPrice(20000)">
        <div class="mini-preview-box">
          <div class="mini-stars">⭐⭐⭐⭐</div>
          <div class="mini-dots">⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪</div>
        </div>
        <div class="mini-price">20.000</div>
      </div>

      <div class="mini-ticket-card t30" id="cardTier30000" onclick="selectTicketPrice(30000)">
        <div class="mini-preview-box">
          <div class="mini-stars">💎💎💎💎</div>
          <div class="mini-dots">⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪<br>⚪⚪⚪⚪⚪</div>
        </div>
        <div class="mini-price">30.000</div>
      </div>
    </div>
  </div>

  <!-- MODAL HƯỚNG DẪN -->
  <div class="modal-backdrop" id="helpModal" onclick="closeModalOnBg(event, 'helpModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>📖 THỂ LỆ VÉ SỐ CÀO 3D</span>
        <button type="button" class="modal-close" onclick="closeModal('helpModal')">✕</button>
      </div>
      <div class="modal-body">
        <p>• <b>Bước 1:</b> Chọn mệnh giá vé bên dưới (<b>10.000đ</b>, <b>20.000đ</b> hoặc <b>30.000đ</b>) và bấm <b>MUA VÉ</b>.</p>
        <p>• <b>Bước 2:</b> Quan sát <b>4 số may mắn (00–99)</b> và số tiền thưởng tương ứng trên <b>4 ngôi sao</b> phía trên.</p>
        <p>• <b>Bước 3:</b> Dùng ngón tay cào sạch lớp bạc ở <b>15 ô số (00–99)</b> bên dưới và <b>ô Bonus</b>. Nếu ô cào ở dưới có số <b>trùng với bất kỳ số nào trên 4 ngôi sao</b>, bạn thắng ngay số tiền thưởng tương ứng!</p>
        <p>• <b>Ô Bonus Biểu Tượng:</b> Cào ô góc dưới bên trái, nếu ra đúng biểu tượng trùng với ô kế bên sẽ trúng thêm giải phụ.</p>
      </div>
    </div>
  </div>

  <!-- MODAL LỊCH SỬ -->
  <div class="modal-backdrop" id="histModal" onclick="closeModalOnBg(event, 'histModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>🕒 LỊCH SỬ CÀO VÉ GẦN ĐÂY</span>
        <button type="button" class="modal-close" onclick="closeModal('histModal')">✕</button>
      </div>
      <div class="modal-body" id="historyListBody">
        <div style="text-align:center;color:#94a3b8;">Chưa có vé nào được cào trong phiên này.</div>
      </div>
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
    }
    document.addEventListener("touchmove", (e) => {
      if (!e.target.closest(".modal-body")) {
        e.preventDefault();
      }
    }, { passive: false });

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

    // =====================================================================
    // ÂM THANH 3D WEB AUDIO (TIẾNG CÀO BẠC, MUA VÉ, NỔ THƯỞNG)
    // =====================================================================
    let soundOn = true;
    let audioCtx = null;
    let lastScratchSoundAt = 0;

    function getAudioCtx() {
      if (!soundOn) return null;
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function toggleSound() {
      soundOn = !soundOn;
      document.getElementById("soundBtn").textContent = soundOn ? "🔊" : "🔇";
      if (soundOn) playClickTone();
    }

    function playClickTone() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.06);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    function playScratchNoise() {
      const nowMs = Date.now();
      if (nowMs - lastScratchSoundAt < 75) return;
      lastScratchSoundAt = nowMs;
      const ctx = getAudioCtx();
      if (!ctx) return;
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 2800;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    }

    function playWinFanfare() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, idx) => {
        const t = ctx.currentTime + idx * 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    }

    // =====================================================================
    // PHÁO HOA & HẠT BỤI BẠC RƠI KHI CÀO VÉ (CANVAS FX)
    // =====================================================================
    const particles = [];
    let fxRunning = false;

    function resizeFxCanvas() {
      const c = document.getElementById("fxCanvas");
      if (!c) return;
      c.width = window.innerWidth * (window.devicePixelRatio || 1);
      c.height = window.innerHeight * (window.devicePixelRatio || 1);
    }

    function spawnParticles(clientX, clientY, count = 10, colors = ["#e2e8f0", "#cbd5e1", "#94a3b8"], bigBurst = false) {
      const c = document.getElementById("fxCanvas");
      if (!c) return;
      const dpr = window.devicePixelRatio || 1;
      const x = clientX * dpr;
      const y = clientY * dpr;
      for (let i = 0; i < count; i++) {
        const angle = bigBurst ? (Math.PI * 2 * i) / count + Math.random() * 0.3 : (Math.random() * Math.PI * 2);
        const speed = (bigBurst ? (2.5 + Math.random() * 5.2) : (0.8 + Math.random() * 2.2)) * dpr;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (bigBurst ? 1.5 * dpr : 0),
          g: (bigBurst ? 0.14 : 0.09) * dpr,
          size: (bigBurst ? 3.5 + Math.random() * 3.5 : 2 + Math.random() * 2) * dpr,
          color: colors[i % colors.length],
          alpha: 1,
          decay: bigBurst ? 0.016 : 0.035
        });
      }
      if (!fxRunning) {
        fxRunning = true;
        requestAnimationFrame(loopFx);
      }
    }

    function loopFx() {
      const c = document.getElementById("fxCanvas");
      if (!c) { fxRunning = false; return; }
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, c.width, c.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (particles.length > 0) {
        requestAnimationFrame(loopFx);
      } else {
        fxRunning = false;
      }
    }

    // =====================================================================
    // TRẠNG THÁI GAME VÉ SỐ CÀO
    // =====================================================================
    let currentBalance = 0;
    let selectedPrice = 20000;
    let activeTicket = null;
    let mainRevealed = false;
    let bonusRevealed = false;
    let rewardClaimed = false;
    let isBuying = false;
    const sessionHistory = [];

    const BONUS_PRIZE_BY_TIER = {
      10000: 25000,
      20000: 50000,
      30000: 100000
    };

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }

    function updateBalanceUI(val) {
      currentBalance = Number(val || 0);
      document.getElementById("balanceDisplay").textContent = fmtNum(currentBalance);
    }

    function selectTicketPrice(price) {
      if (isBuying) return;
      selectedPrice = price;
      playClickTone();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();

      [10000, 20000, 30000].forEach((p) => {
        const card = document.getElementById("cardTier" + p);
        if (card) card.classList.toggle("active", p === price);
      });

      document.getElementById("btnBuyTicket").textContent = \`🎟️ MUA VÉ \${fmtNum(price)}Đ\`;

      // Nếu vé hiện tại đã cào xong hoặc đang ở vé mẫu ban đầu thì đổi giao diện vé theo mệnh giá chọn
      if (!activeTicket || rewardClaimed) {
        applyTicketTheme(price);
        renderSampleTicketPreview(price);
      }
    }

    function renderLuckyStars(luckyStars, highlightMatched = false) {
      const banner = document.getElementById("starsBanner");
      if (!banner) return;
      const list = Array.isArray(luckyStars) && luckyStars.length === 4
        ? luckyStars
        : [
            { num: "18", prize: selectedPrice, matched: false },
            { num: "36", prize: selectedPrice, matched: false },
            { num: "68", prize: selectedPrice * 2, matched: false },
            { num: "88", prize: selectedPrice * 3, matched: false }
          ];
      banner.innerHTML = list
        .map((st) => {
          const mCls = highlightMatched && st.matched ? " star-matched" : "";
          return \`
            <div class="lucky-star-card\${mCls}">
              <div class="star-badge-wrap">
                <span class="star-3d">⭐</span>
                <span class="star-num-overlay">\${st.num}</span>
              </div>
              <div class="star-prize-overlay">\${fmtNum(st.prize)}</div>
            </div>
          \`;
        })
        .join("");
    }

    function applyTicketTheme(price, luckyStars = null) {
      const ticketEl = document.getElementById("scratchTicket");
      ticketEl.classList.remove("tier-10000", "tier-20000", "tier-30000");
      ticketEl.classList.add("tier-" + price);
      document.getElementById("ticketPriceBadge").textContent = fmtNum(price);
      document.getElementById("bonusPrizeLabel").textContent = fmtNum(BONUS_PRIZE_BY_TIER[price] || 50000) + " Đ";
      renderLuckyStars(luckyStars, false);
    }

    function renderTicketCells(cells, highlightWin = false) {
      const grid = document.getElementById("symbolsGrid");
      grid.innerHTML = cells
        .map((cell) => {
          const hitCls = highlightWin && cell.isWin ? " win-hit" : "";
          const label = cell.num !== undefined ? cell.num : (cell.icon || "00");
          return \`
            <div class="sym-cell\${hitCls}">
              <div class="sym-disc">\${label}</div>
              <div class="sym-prize-tag">\${fmtNum(cell.prize)}</div>
            </div>
          \`;
        })
        .join("");
    }

    function renderSampleTicketPreview(price) {
      const sampleStars = [
        { num: "09", prize: price, matched: false },
        { num: "27", prize: price, matched: false },
        { num: "54", prize: price * 2, matched: false },
        { num: "79", prize: price * 3, matched: false }
      ];
      renderLuckyStars(sampleStars, false);
      const sampleNums = ["12", "45", "03", "61", "84", "22", "70", "38", "91", "16", "50", "64", "07", "82", "95"];
      const sampleCells = sampleNums.map((num) => ({
        num,
        prize: price,
        isWin: false
      }));
      renderTicketCells(sampleCells, false);
      document.getElementById("bonusRevealIcon").textContent = "💎";
      document.getElementById("bonusRevealLbl").textContent = "KIM CƯƠNG";
      const tgtEl = document.getElementById("bonusTargetIcon");
      if (tgtEl) tgtEl.textContent = "💎";
      document.getElementById("bonusInfoCard").classList.remove("bonus-won");

      // Phủ lớp bạc sẵn sàng để người chơi bấm Mua Vé
      paintSilverCover("mainScratchCanvas", "VUỐT CÀO VÉ SỐ 3D", "Bấm MUA VÉ bên dưới để bắt đầu");
      paintSilverCover("bonusScratchCanvas", "CÀO", "BONUS");
      mainRevealed = true;
      bonusRevealed = true;
      rewardClaimed = true;
    }

    // =====================================================================
    // VẼ LỚP PHỦ BẠC 3D & XỬ LÝ VUỐT CÀO TRỰC TIẾP TRÊN CANVAS
    // =====================================================================
    function paintSilverCover(canvasId, titleText, subText) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      canvas.classList.remove("cleared");
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(60, Math.floor(rect.width));
      const h = Math.max(50, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext("2d");
      ctx.globalCompositeOperation = "source-over";

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#f8fafc");
      grad.addColorStop(0.28, "#cbd5e1");
      grad.addColorStop(0.55, "#e2e8f0");
      grad.addColorStop(0.82, "#94a3b8");
      grad.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Vân ánh kim chéo trên lớp bạc cào
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 2;
      for (let x = -h; x < w + h; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
      }

      ctx.fillStyle = "#334155";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (w > 140) {
        ctx.font = "900 14px sans-serif";
        ctx.fillText(titleText, w / 2, h / 2 - 9);
        ctx.font = "700 10.5px sans-serif";
        ctx.fillStyle = "#475569";
        ctx.fillText(subText, w / 2, h / 2 + 10);
      } else {
        ctx.font = "900 11px sans-serif";
        ctx.fillText(titleText, w / 2, h / 2 - 7);
        ctx.font = "800 9.5px sans-serif";
        ctx.fillText(subText, w / 2, h / 2 + 7);
      }
    }

    function bindScratchCanvas(canvasId, brushRadius, onProgressDone) {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      let drawing = false;
      let lastPt = null;
      let strokeCounter = 0;

      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - rect.left) / rect.width) * canvas.width,
          y: ((e.clientY - rect.top) / rect.height) * canvas.height
        };
      };

      const scratchLine = (p1, p2, clientX, clientY) => {
        if (!activeTicket || rewardClaimed) return;
        const ctx = canvas.getContext("2d");
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = brushRadius * 2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        playScratchNoise();
        spawnParticles(clientX, clientY, 4, ["#f8fafc", "#cbd5e1", "#fde047"], false);

        strokeCounter++;
        if (strokeCounter % 4 === 0) {
          const status = evaluateScratchCompletion(canvas);
          if (status.done) {
            drawing = false;
            lastPt = null;
            canvas.classList.add("cleared");
            onProgressDone();
            return;
          }

        }
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (!activeTicket || rewardClaimed) {
          document.getElementById("resultToast").textContent = "🎟️ Bấm nút MUA VÉ bên dưới để nhận vé mới!";
          return;
        }
        e.preventDefault();
        canvas.setPointerCapture(e.pointerId);
        drawing = true;
        lastPt = getPos(e);
        scratchLine(lastPt, lastPt, e.clientX, e.clientY);
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!drawing) return;
        const curPt = getPos(e);
        scratchLine(lastPt, curPt, e.clientX, e.clientY);
        lastPt = curPt;
      });

      const endDraw = () => {
        if (!drawing) return;
        drawing = false;
        lastPt = null;
        checkCanvasClearedRatio(canvas, onProgressDone);
      };
      canvas.addEventListener("pointerup", endDraw);
      canvas.addEventListener("pointercancel", endDraw);
    }

    function highlightRevealedMatches(revealedIndices) {
      if (!activeTicket || !Array.isArray(activeTicket.cells)) return;
      const cellEls = document.querySelectorAll("#symbolsGrid .sym-cell");
      const starEls = document.querySelectorAll("#starsBanner .lucky-star-card");
      const matchedNums = new Set();

      revealedIndices.forEach((idx) => {
        const cell = activeTicket.cells[idx];
        if (cell && cell.isWin) {
          if (cellEls[idx] && !cellEls[idx].classList.contains("win-hit")) {
            cellEls[idx].classList.add("win-hit");
            playWinFanfare();
          }
          matchedNums.add(cell.num);
        }
      });

      if (matchedNums.size > 0 && Array.isArray(activeTicket.luckyStars)) {
        activeTicket.luckyStars.forEach((st, sIdx) => {
          if (matchedNums.has(st.num) && starEls[sIdx]) {
            starEls[sIdx].classList.add("star-matched");
          }
        });
      }
    }

    function evaluateScratchCompletion(canvas) {
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const imgData = ctx.getImageData(0, 0, w, h).data;

      if (canvas.id === "mainScratchCanvas") {
        // Chỉ cần cào thấy rõ vùng trung tâm (số & tag tiền) ở mỗi ô (~52% lõi ô) là tính đã cào xong ô đó, không cần cào sạch mép!
        const rows = 3;
        const cols = 5;
        let totalTransparent = 0;
        let totalPixels = 0;
        let unrevealedCells = 0;
        const revealedIndices = [];

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cellIndex = r * cols + c;
            const cellW = w / cols;
            const cellH = h / rows;
            // Lấy vùng lõi bên trong ô (bỏ 18% viền ngoài mỗi cạnh để người chơi chỉ cần vuốt qua thấy số & tiền là được)
            const x0 = Math.floor(c * cellW + cellW * 0.18);
            const x1 = Math.floor((c + 1) * cellW - cellW * 0.18);
            const y0 = Math.floor(r * cellH + cellH * 0.15);
            const y1 = Math.floor((r + 1) * cellH - cellH * 0.12);

            let coreTrans = 0;
            let coreTotal = 0;

            for (let y = y0; y < y1; y += 2) {
              for (let x = x0; x < x1; x += 2) {
                const idx = (y * w + x) * 4 + 3;
                const isClear = imgData[idx] < 60;
                totalPixels++;
                coreTotal++;
                if (isClear) {
                  totalTransparent++;
                  coreTrans++;
                }
              }
            }
            const coreRatio = coreTotal > 0 ? coreTrans / coreTotal : 0;
            if (coreRatio >= 0.48) {
              revealedIndices.push(cellIndex);
            }
            if (coreRatio < 0.52) {
              unrevealedCells++;
            }
          }
        }

        // Hiện vàng ngay lập tức các ô & ngôi sao trùng số khi vừa cào lộ tới
        highlightRevealedMatches(revealedIndices);

        const overallRatio = totalPixels > 0 ? totalTransparent / totalPixels : 0;
        return {
          done: unrevealedCells === 0 && overallRatio >= 0.56,
          unrevealedCells,
          overallRatio
        };
      } else {
        // Ô Bonus: chỉ cần cào thấy hình ở vùng giữa (~52%) là xong, không cần cào sạch góc
        const x0 = Math.floor(w * 0.18);
        const x1 = Math.floor(w * 0.82);
        const y0 = Math.floor(h * 0.18);
        const y1 = Math.floor(h * 0.82);
        let transparentPixels = 0;
        let totalSampled = 0;
        for (let y = y0; y < y1; y += 2) {
          for (let x = x0; x < x1; x += 2) {
            const idx = (y * w + x) * 4 + 3;
            totalSampled++;
            if (imgData[idx] < 60) transparentPixels++;
          }
        }
        const overallRatio = totalSampled > 0 ? transparentPixels / totalSampled : 0;
        return {
          done: overallRatio >= 0.52,
          unrevealedCells: overallRatio >= 0.52 ? 0 : 1,
          overallRatio
        };
      }
    }

    function checkCanvasClearedRatio(canvas, onProgressDone) {
      if (canvas.classList.contains("cleared")) return;
      const status = evaluateScratchCompletion(canvas);
      if (status.done) {
        canvas.classList.add("cleared");
        onProgressDone();
      }
    }

    // Hiệu ứng nghiêng thẻ 3D nhẹ khi di chuyển tay trên vé
    function init3DTicketTilt() {
      const ticket = document.getElementById("scratchTicket");
      if (!ticket) return;
      ticket.addEventListener("pointermove", (e) => {
        const rect = ticket.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        ticket.style.transform = \`rotateY(\${(nx * 7).toFixed(2)}deg) rotateX(\${(-ny * 7).toFixed(2)}deg)\`;
      });
      ticket.addEventListener("pointerleave", () => {
        ticket.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    // =====================================================================
    // MUA VÉ MỚI TỪ SERVER & NHẬN KẾT QUẢ VÉ CÀO
    // =====================================================================
    async function buyAndDealNewTicket() {
      if (isBuying) return;
      if (activeTicket && !rewardClaimed) {
        scratchAllInstant();
        return;
      }

      isBuying = true;
      const btnBuy = document.getElementById("btnBuyTicket");
      btnBuy.disabled = true;
      playClickTone();

      try {
        const res = await fetch("/api/vesocao/buy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
            price: selectedPrice
          })
        });
        const data = await res.json();
        if (!data.ok) {
          document.getElementById("resultToast").textContent = "⚠️ " + (data.error || "Không thể mua vé!");
          btnBuy.disabled = false;
          isBuying = false;
          return;
        }

        // Cập nhật số dư sau khi trừ tiền mua vé
        updateBalanceUI(data.balanceAfterPurchase);
        activeTicket = data.ticket;
        mainRevealed = false;
        bonusRevealed = false;
        rewardClaimed = false;

        applyTicketTheme(activeTicket.price, activeTicket.luckyStars);
        document.getElementById("ticketSerial").textContent = "#" + activeTicket.ticketId;
        renderTicketCells(activeTicket.cells, false);

        const targetIcon = activeTicket.bonusTargetIcon || "💎";
        const tgtEl = document.getElementById("bonusTargetIcon");
        if (tgtEl) tgtEl.textContent = targetIcon;
        document.getElementById("bonusRevealIcon").textContent = activeTicket.bonusIcon;
        document.getElementById("bonusRevealLbl").textContent = activeTicket.bonusLabel || "MAY MẮN";
        document.getElementById("bonusInfoCard").classList.remove("bonus-won");

        // Hiệu ứng lật thẻ vé 3D mới
        const ticketEl = document.getElementById("scratchTicket");
        ticketEl.classList.remove("deal-flip");
        void ticketEl.offsetWidth;
        ticketEl.classList.add("deal-flip");

        paintSilverCover("mainScratchCanvas", "CÀO 15 Ô SỐ", "Trùng số với 4 ngôi sao trên là thắng");
        paintSilverCover("bonusScratchCanvas", "CÀO", "BONUS");

        const toast = document.getElementById("resultToast");
        toast.className = "result-toast";
        toast.textContent = "👆 Dùng tay vuốt cào lớp bạc trên vé hoặc bấm Cào Nhanh!";
        if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      } catch (e) {
        document.getElementById("resultToast").textContent = "⚠️ Lỗi kết nối máy chủ, thử lại!";
      } finally {
        btnBuy.disabled = false;
        isBuying = false;
      }
    }

    function scratchAllInstant() {
      if (!activeTicket || rewardClaimed) {
        buyAndDealNewTicket();
        return;
      }
      playClickTone();
      document.getElementById("mainScratchCanvas").classList.add("cleared");
      document.getElementById("bonusScratchCanvas").classList.add("cleared");
      mainRevealed = true;
      bonusRevealed = true;
      finalizeTicketSettlement();
    }

    function finalizeTicketSettlement() {
      if (!activeTicket || rewardClaimed) return;
      if (!mainRevealed || !bonusRevealed) return;
      rewardClaimed = true;

      // Highlight các ô trúng thưởng và ngôi sao trùng số
      renderLuckyStars(activeTicket.luckyStars, true);
      renderTicketCells(activeTicket.cells, true);
      if (activeTicket.bonusWin) {
        document.getElementById("bonusInfoCard").classList.add("bonus-won");
      }

      // Cập nhật số dư cuối cùng (đã cộng tiền thưởng từ server)
      updateBalanceUI(activeTicket.finalBalance);

      const totalWon = Number(activeTicket.totalWin || 0);
      const toast = document.getElementById("resultToast");
      if (totalWon > 0 && totalWon < activeTicket.price) {
        toast.className = "result-toast";
        toast.textContent = \`😅 Hoàn lại nửa tiền +\${fmtNum(totalWon)}đ (lỗ \${fmtNum(activeTicket.price - totalWon)}đ)!\`;
      } else if (totalWon > 0) {
        toast.className = "result-toast win";
        toast.textContent = \`🎉 CHÚC MỪNG! BẠN TRÚNG THƯỞNG +\${fmtNum(totalWon)}Đ!\`;
        playWinFanfare();
        spawnParticles(window.innerWidth * 0.5, window.innerHeight * 0.42, 46, ["#fde047", "#f59e0b", "#34d399", "#38bdf8", "#ffffff"], true);
        if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
      } else {
        toast.className = "result-toast";
        toast.textContent = "😢 Vé này chưa trúng thưởng! Mua vé mới thử vận may nhé!";
      }

      sessionHistory.unshift({
        id: activeTicket.ticketId,
        price: activeTicket.price,
        win: totalWon
      });
      if (sessionHistory.length > 20) sessionHistory.pop();
      renderHistoryModal();
    }

    function renderHistoryModal() {
      const body = document.getElementById("historyListBody");
      if (!body) return;
      if (!sessionHistory.length) {
        body.innerHTML = '<div style="text-align:center;color:#94a3b8;">Chưa có vé nào được cào trong phiên này.</div>';
        return;
      }
      body.innerHTML = sessionHistory
        .map(
          (item) => \`
          <div class="hist-item">
            <span>🎟️ <b>#\${item.id}</b> (Vé \${fmtNum(item.price)}đ)</span>
            <span class="\${item.win > 0 ? "hist-win" : "hist-lose"}">
              \${item.win > 0 ? "+" + fmtNum(item.win) + "đ" : "0đ"}
            </span>
          </div>
        \`
        )
        .join("");
    }

    function openModal(id) {
      playClickTone();
      document.getElementById(id).classList.add("open");
    }
    function closeModal(id) {
      document.getElementById(id).classList.remove("open");
    }
    function closeModalOnBg(e, id) {
      if (e.target && e.target.id === id) closeModal(id);
    }
    function closeWebApp() {
      if (tg) tg.close();
    }

    async function loadInitialBalance() {
      try {
        const res = await fetch("/api/balance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw()
          })
        });
        const data = await res.json();
        if (data.ok) {
          updateBalanceUI(data.balance);
        }
      } catch (e) {}
    }

    function initGame() {
      resizeFxCanvas();
      window.addEventListener("resize", resizeFxCanvas);
      init3DTicketTilt();

      bindScratchCanvas("mainScratchCanvas", 10, () => {
        mainRevealed = true;

        finalizeTicketSettlement();
      });

      bindScratchCanvas("bonusScratchCanvas", 9, () => {
        bonusRevealed = true;

        finalizeTicketSettlement();
      });

      selectTicketPrice(20000);
      loadInitialBalance();
    }

    initGame();
  </script>
</body>
</html>`;

// =========================================================================
// API SERVER XỬ LÝ MUA VÉ SỐ CÀO & TÍNH THƯỞNG BẢO MẬT TRÊN CLOUDFLARE
// =========================================================================
const VALID_TICKET_PRICES = [10000, 20000, 30000];
const BONUS_REWARD_MAP = {
  10000: 25000,
  20000: 50000,
  30000: 100000,
};

export async function handleVeSoCaoBuy(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(
      JSON.stringify({ ok: false, error: config.maintenance_msg }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const price = parseInt(body.price, 10);
  if (!VALID_TICKET_PRICES.includes(price)) {
    return new Response(
      JSON.stringify({ ok: false, error: "Mệnh giá vé không hợp lệ!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const currentBalance = await getUserBalance(userId, config, env);
  if (currentBalance < price) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ) để mua vé ${price.toLocaleString("vi-VN")}đ!`,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const balanceAfterPurchase = currentBalance - price;

  // Chu kỳ 8 vé (lưu KV theo userId):
  // - 4 vé thua (0đ)
  // - 3 vé thua nửa tiền (hoàn lại 50% giá vé => mất nửa tiền vé)
  // - 1 vé thắng (trúng x3 giá vé)
  // Mã loại vé trong bộ 8 vé: "LOSE" (4 vé), "HALF" (3 vé), "WIN" (1 vé)
  let ticketOutcome = "LOSE";
  const kvStore = env && (env.BOT_KV || env.GAME_KV || env.KV || env.NINJA_KV);
  const cycleKey = `vsc_cycle8_${userId}`;

  if (kvStore && typeof kvStore.get === "function" && typeof kvStore.put === "function") {
    try {
      let state = await kvStore.get(cycleKey, { type: "json" });
      if (!state || !Array.isArray(state.deck) || state.idx >= state.deck.length) {
        const deck = ["LOSE", "LOSE", "LOSE", "LOSE", "HALF", "HALF", "HALF", "WIN"];
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        state = { deck, idx: 0 };
      }
      ticketOutcome = state.deck[state.idx] || "LOSE";
      state.idx += 1;
      await kvStore.put(cycleKey, JSON.stringify(state));
    } catch (e) {
      const r = Math.random();
      ticketOutcome = r < 0.125 ? "WIN" : r < 0.5 ? "HALF" : "LOSE";
    }
  } else {
    const r = Math.random();
    ticketOutcome = r < 0.125 ? "WIN" : r < 0.5 ? "HALF" : "LOSE";
  }

  // Tạo pool 100 số từ "00" đến "99" và xáo ngẫu nhiên
  const allTwoDigitNums = Array.from({ length: 100 }, (_, n) => String(n).padStart(2, "0"));
  for (let i = allTwoDigitNums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allTwoDigitNums[i], allTwoDigitNums[j]] = [allTwoDigitNums[j], allTwoDigitNums[i]];
  }

  // 4 số may mắn trên 4 ngôi sao phía trên (không trùng nhau)
  const starNums = allTwoDigitNums.slice(0, 4);
  // Các số dùng cho ô không trùng (từ index 4 trở đi nên chắc chắn KHÔNG trùng với 4 số ngôi sao)
  const nonMatchPool = allTwoDigitNums.slice(4);

  const displayPrizes = [
    Math.floor(price * 0.5),
    price,
    Math.floor(price * 1.5),
    price * 2,
    price * 3,
    price * 5,
  ];

  // Khởi tạo giá trị thưởng gắn với 4 ngôi sao phía trên
  const starPrizes = [
    price,
    price,
    price * 2,
    price * 3,
  ];

  let mainWinTotal = 0;
  const matchedStarIndices = new Set();
  const winPositions = new Map(); // pos -> { num, prize }

  if (ticketOutcome === "WIN") {
    // 1 vé thắng trong 8 vé: trùng 1 số trên ngôi sao có thưởng x3 giá vé (hoặc 2 số cộng lại = x3)
    const winStarIdx = 3; // ngôi sao x3 giá vé
    starPrizes[winStarIdx] = price * 3;
    matchedStarIndices.add(winStarIdx);
    const pos = Math.floor(Math.random() * 15);
    winPositions.set(pos, { num: starNums[winStarIdx], prize: price * 3 });
    mainWinTotal = price * 3;
  } else if (ticketOutcome === "HALF") {
    // 3 vé thua nửa tiền trong 8 vé: trùng 1 số trên ngôi sao có thưởng = 50% giá vé (hoàn nửa tiền)
    const halfTotal = Math.floor(price * 0.5);
    const halfStarIdx = Math.floor(Math.random() * 2);
    starPrizes[halfStarIdx] = halfTotal;
    matchedStarIndices.add(halfStarIdx);
    const pos = Math.floor(Math.random() * 15);
    winPositions.set(pos, { num: starNums[halfStarIdx], prize: halfTotal });
    mainWinTotal = halfTotal;
  }

  const luckyStars = starNums.map((num, idx) => ({
    num,
    prize: starPrizes[idx],
    matched: matchedStarIndices.has(idx),
  }));

  const cells = [];
  for (let i = 0; i < 15; i++) {
    if (winPositions.has(i)) {
      const hit = winPositions.get(i);
      cells.push({
        num: hit.num,
        prize: hit.prize,
        isWin: true,
      });
    } else {
      const num = nonMatchPool[i % nonMatchPool.length];
      cells.push({
        num,
        prize: displayPrizes[Math.floor(Math.random() * displayPrizes.length)],
        isWin: false,
      });
    }
  }

    // Ô Bonus: chọn ngẫu nhiên 1 biểu tượng mục tiêu; nếu ô cào trùng biểu tượng mục tiêu thì trúng
  const bonusSymbols = [
    { icon: "💎", label: "KIM CƯƠNG" },
    { icon: "🍀", label: "CỎ 4 LÁ" },
    { icon: "👑", label: "VƯƠNG MIỆN" },
    { icon: "🔔", label: "CHUÔNG VÀNG" },
    { icon: "🍒", label: "CHERRY" },
    { icon: "🪙", label: "ĐỒNG XU" },
    { icon: "💰", label: "TÚI TIỀN" },
  ];
  const targetIdx = Math.floor(Math.random() * bonusSymbols.length);
  const bonusTarget = bonusSymbols[targetIdx];
  const bonusWin = false;
  const bonusPrize = 0;
  const nonTargetSymbols = bonusSymbols.filter((_, idx) => idx !== targetIdx);
  const bonusPicked = bonusWin
    ? bonusTarget
    : nonTargetSymbols[Math.floor(Math.random() * nonTargetSymbols.length)];

  const totalWin = mainWinTotal + bonusPrize;
  const finalBalance = Math.max(0, balanceAfterPurchase + totalWin);
  await setUserBalance(userId, finalBalance, env);

  const ticketId = "VSC" + Date.now().toString().slice(-6);

  return new Response(
    JSON.stringify({
      ok: true,
      balanceAfterPurchase,
      ticket: {
        ticketId,
        price,
        luckyStars,
        cells,
        mainWinTotal,
        bonusWin,
        bonusTargetIcon: bonusTarget.icon,
        bonusTargetLabel: bonusTarget.label,
        bonusIcon: bonusPicked.icon,
        bonusLabel: bonusPicked.label,
        bonusPrize,
        totalWin,
        finalBalance,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
