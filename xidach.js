// =========================================================================
// MODULE GAME XÌ DÁCH (XÌ BÀN / BLACKJACK VN) - WEBAPP HTML + API CLOUDFLARE
// Phong cách đồ họa: Bàn nỉ xanh ngọc, viền da đen, sảnh chờ Xì Dách Xì Bàn,
// 5 ghế đối thủ + Nhà Cái, hiệu ứng bài 3D, tiền tệ VNĐ & âm thanh Web Audio
// =========================================================================

export const XIDACH_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Xì Dách - Xì Bàn | Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg-purple: #1e1831;
      --bg-purple-dark: #120d21;
      --felt-light: #359d5e;
      --felt-mid: #237c47;
      --felt-dark: #15532f;
      --leather: #1a1820;
      --gold: #fde047;
      --gold-dark: #b45309;
      --slate-pill: #453f64;
      --slate-border: #8b82b5;
      --text: #ffffff;
    }

    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }

    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background:
        radial-gradient(circle at 50% 25%, #372c5c 0%, #1d1631 55%, #0f0b1c 100%);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      overflow: hidden;
    }

    .app-shell {
      position: relative;
      width: 100%;
      max-width: 430px;
      height: 100vh;
      max-height: 900px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background:
        repeating-linear-gradient(45deg, rgba(255,255,255,0.015) 0 2px, transparent 2px 10px),
        radial-gradient(circle at 50% 18%, rgba(88, 72, 145, 0.35), transparent 60%),
        linear-gradient(180deg, #27203f 0%, #181329 100%);
      box-shadow: 0 0 40px rgba(0, 0, 0, 0.85);
    }

    /* =====================================================================
       1. MÀN HÌNH SẢNH CHỜ (LOBBY - XÌ DÁCH XÌ BÀN)
       ===================================================================== */
    .lobby-screen {
      position: absolute;
      inset: 0;
      z-index: 50;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px 24px 36px;
      background:
        radial-gradient(circle at 50% 24%, rgba(79, 64, 130, 0.65) 0%, rgba(25, 19, 43, 0.94) 55%, rgba(12, 9, 22, 0.98) 100%);
      backdrop-filter: blur(8px);
      transition: opacity 0.28s ease, transform 0.28s ease;
    }
    .lobby-screen.hidden {
      opacity: 0;
      pointer-events: none;
      transform: scale(1.04);
    }

    .lobby-help-btn {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 3px solid #cbd5e1;
      background: radial-gradient(circle at 32% 28%, #fb7185 0%, #dc2626 58%, #7f1d1d 100%);
      color: #fff;
      font-size: 24px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.55), inset 0 2px 4px rgba(255, 255, 255, 0.55);
    }
    .lobby-help-btn:active { transform: scale(0.94); }

    .logo-emblem {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 34px;
      margin-top: -20px;
    }
    .logo-aces {
      position: relative;
      width: 150px;
      height: 112px;
      margin-bottom: -44px;
      z-index: 1;
    }
    .ace-card {
      position: absolute;
      width: 78px;
      height: 108px;
      border-radius: 10px;
      background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
      border: 2px solid #cbd5e1;
      box-shadow: 0 8px 18px rgba(0,0,0,0.55);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-weight: 900;
    }
    .ace-card.spade {
      left: 14px;
      top: 6px;
      transform: rotate(-16deg);
      color: #0f172a;
    }
    .ace-card.heart {
      right: 14px;
      top: 0;
      transform: rotate(14deg);
      color: #dc2626;
    }
    .ace-corner {
      position: absolute;
      top: 4px;
      left: 6px;
      font-size: 16px;
      line-height: 1;
      text-align: center;
    }
    .ace-big-suit {
      font-size: 46px;
      line-height: 1;
      margin-top: 8px;
    }

    .diamond-plaque {
      position: relative;
      z-index: 2;
      width: 224px;
      height: 108px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .diamond-plaque::before {
      content: "";
      position: absolute;
      inset: -14px 20px;
      background: radial-gradient(circle at 50% 40%, #b91c1c 0%, #7f1d1d 70%, #450a0a 100%);
      border: 5px solid #fde047;
      border-radius: 18px;
      transform: rotate(45deg) scaleX(1.32) scaleY(0.76);
      box-shadow:
        0 12px 26px rgba(0,0,0,0.7),
        0 0 28px rgba(250, 204, 21, 0.55),
        inset 0 2px 10px rgba(255,255,255,0.28);
      z-index: -1;
    }
    .logo-title-main {
      font-size: 38px;
      font-weight: 950;
      letter-spacing: 0.5px;
      line-height: 1;
      background: linear-gradient(180deg, #fff7ad 0%, #fde047 45%, #d97706 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 0 #451a03) drop-shadow(0 5px 8px rgba(0,0,0,0.7));
      text-transform: uppercase;
    }
    .logo-title-sub {
      font-size: 24px;
      font-weight: 900;
      letter-spacing: 1px;
      margin-top: 2px;
      color: #f8fafc;
      text-shadow: 0 3px 0 #3f3f46, 0 5px 10px rgba(0,0,0,0.75);
      text-transform: uppercase;
    }

    .lobby-buttons {
      width: 100%;
      max-width: 268px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .lobby-btn {
      position: relative;
      width: 100%;
      border: 3px solid rgba(255, 255, 255, 0.72);
      border-radius: 999px;
      padding: 13px 20px;
      font-size: 22px;
      font-weight: 950;
      color: #ffffff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-shadow: 0 2px 3px rgba(0,0,0,0.55);
      box-shadow: 0 8px 18px rgba(0,0,0,0.55), inset 0 3px 6px rgba(255,255,255,0.55), inset 0 -5px 8px rgba(0,0,0,0.28);
      transition: transform 0.12s ease, filter 0.12s ease;
    }
    .lobby-btn:active { transform: translateY(2px) scale(0.97); }
    .lobby-btn.start {
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 58%, #b45309 100%);
      border-color: #cbd5e1;
    }
    .lobby-btn.top {
      background: linear-gradient(180deg, #fb7185 0%, #ef4444 55%, #991b1b 100%);
      border-color: #cbd5e1;
    }
    .lobby-btn-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .lobby-btn.sub {
      border-radius: 18px;
      padding: 10px 8px;
      font-size: 16px;
      line-height: 1.15;
      background: linear-gradient(180deg, #a5b4fc 0%, #6366f1 45%, #4338ca 100%);
      border-color: #c7d2fe;
    }
    .lobby-btn-badge {
      position: absolute;
      top: -8px;
      right: -6px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #ef4444;
      color: #fff;
      font-size: 12px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #fff;
      box-shadow: 0 2px 6px rgba(0,0,0,0.5);
    }

    /* =====================================================================
       2. BÀN CHƠI XÌ DÁCH (5 ĐỐI THỦ + NGƯỜI CHƠI + BỘ BÀI + TIỀN CƯỢC)
       ===================================================================== */
    .table-stage {
      position: relative;
      flex: 1;
      padding: 14px 10px 8px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      overflow: hidden;
    }

    .table-outer {
      position: relative;
      width: 100%;
      height: 100%;
      max-height: 700px;
      border-radius: 118px;
      background: linear-gradient(180deg, #27232f 0%, #141218 100%);
      border: 4px solid #3f3b4a;
      padding: 14px;
      box-shadow:
        0 14px 36px rgba(0, 0, 0, 0.85),
        inset 0 2px 8px rgba(255, 255, 255, 0.16),
        inset 0 -8px 22px rgba(0, 0, 0, 0.85);
    }

    /* Chi tiết vàng nhẹ ở mép trên bàn */
    .table-outer::before {
      content: "";
      position: absolute;
      top: -2px;
      left: 50%;
      transform: translateX(-50%);
      width: 132px;
      height: 22px;
      border-radius: 0 0 26px 26px;
      border: 3px solid #a16207;
      border-top: none;
      background: #1c1924;
      z-index: 2;
    }

    .table-felt {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 102px;
      background:
        radial-gradient(circle at 50% 44%, var(--felt-light) 0%, var(--felt-mid) 52%, var(--felt-dark) 100%);
      border: 2px solid rgba(255, 255, 255, 0.12);
      box-shadow: inset 0 0 42px rgba(0, 0, 0, 0.55);
      overflow: hidden;
    }

    /* Đường kẻ vòng cung mờ bên trong mặt nỉ */
    .table-felt::before {
      content: "";
      position: absolute;
      inset: 34px 26px;
      border-radius: 82px;
      border: 1.5px solid rgba(255, 255, 255, 0.11);
      pointer-events: none;
    }

    .felt-watermark {
      position: absolute;
      top: 42%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 38px;
      font-weight: 950;
      color: rgba(11, 48, 26, 0.45);
      letter-spacing: 0.5px;
      white-space: nowrap;
      pointer-events: none;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
    }

    /* GHẾ NGƯỜI CHƠI (PLAYER SEATS) */
    .seat {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      z-index: 10;
      width: 132px;
    }
    .seat-top { top: 8px; left: 50%; transform: translateX(-50%); }
    .seat-left-top { top: 30%; left: 4px; }
    .seat-right-top { top: 30%; right: 4px; }
    .seat-left-bot { top: 55%; left: 4px; }
    .seat-right-bot { top: 55%; right: 4px; }
    .seat-hero { bottom: 6px; left: 50%; transform: translateX(-50%); width: 220px; z-index: 14; }

    .avatar-pill {
      position: relative;
      display: flex;
      align-items: center;
      gap: 6px;
      background: linear-gradient(180deg, rgba(69, 63, 100, 0.96), rgba(45, 40, 68, 0.98));
      border: 2px solid var(--slate-border);
      border-radius: 999px;
      padding: 2px 10px 2px 3px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.55);
      min-width: 112px;
    }
    .avatar-pill.active-turn {
      border-color: #fde047;
      box-shadow: 0 0 14px rgba(253, 224, 71, 0.95), 0 4px 10px rgba(0, 0, 0, 0.55);
    }
    .avatar-circle {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2px solid #facc15;
      background: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
      overflow: hidden;
    }
    .dealer-ribbon {
      position: absolute;
      bottom: -8px;
      left: 0;
      background: linear-gradient(180deg, #ef4444, #991b1b);
      border: 1px solid #fecaca;
      color: #fff;
      font-size: 7.5px;
      font-weight: 950;
      padding: 1px 5px;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.6);
    }
    .avatar-info {
      display: flex;
      flex-direction: column;
      line-height: 1.15;
      overflow: hidden;
    }
    .avatar-name {
      font-size: 11px;
      font-weight: 800;
      color: #f8fafc;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      max-width: 68px;
    }
    .avatar-money {
      font-size: 11.5px;
      font-weight: 950;
      color: #fde047;
      font-variant-numeric: tabular-nums;
    }

    /* LÁ BÀI TRÊN BÀN */
    .cards-row {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 6px;
      min-height: 50px;
    }
    .hero-cards-row {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 4px;
      min-height: 78px;
    }

    .playing-card {
      position: relative;
      width: 36px;
      height: 50px;
      border-radius: 5px;
      background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
      border: 1px solid #94a3b8;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.48);
      margin-left: -13px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 2px 3px;
      font-weight: 900;
      transition: transform 0.2s ease;
    }
    .playing-card:first-child { margin-left: 0; }
    .playing-card.hero-card {
      width: 56px;
      height: 76px;
      border-radius: 7px;
      margin-left: -16px;
      padding: 4px 5px;
      box-shadow: 0 5px 12px rgba(0, 0, 0, 0.55);
    }
    .playing-card.hero-card:first-child { margin-left: 0; }
    .playing-card.red { color: #dc2626; }
    .playing-card.black { color: #0f172a; }

    .card-corner {
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 0.92;
      font-size: 11px;
      width: 14px;
    }
    .hero-card .card-corner {
      font-size: 16px;
      width: 20px;
    }
    .card-suit-center {
      position: absolute;
      right: 3px;
      bottom: 2px;
      font-size: 18px;
      line-height: 1;
    }
    .hero-card .card-suit-center {
      right: 5px;
      bottom: 4px;
      font-size: 28px;
    }

    /* MẶT LƯNG BÀI XANH CARO */
    .playing-card.face-down {
      background:
        repeating-linear-gradient(45deg, #2563eb 0 2px, #e2e8f0 2px 4px),
        repeating-linear-gradient(-45deg, #1d4ed8 0 2px, #f8fafc 2px 4px);
      background-blend-mode: multiply;
      border: 2px solid #f8fafc;
      align-items: center;
      justify-content: center;
      margin-left: 0;
    }
    .card-back-count {
      font-size: 20px;
      font-weight: 950;
      color: #ffffff;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.85), 0 0 8px rgba(30, 64, 175, 0.9);
    }

    /* TRẠNG THÁI ĐIỂM (QUẮC / 19 ĐIỂM / XÌ DÁCH / XÌ BÀN / NGŨ LINH) */
    .score-label {
      margin-top: 2px;
      font-size: 14px;
      font-weight: 950;
      color: #f8fafc;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      text-shadow: 0 2px 0 #1e293b, 0 3px 6px rgba(0, 0, 0, 0.8);
      min-height: 18px;
      white-space: nowrap;
    }
    .score-label.quac { color: #e2e8f0; }
    .score-label.special { color: #fde047; font-size: 15px; }
    .score-label.hero-score { font-size: 18px; margin-top: 0; }

    /* NHÃN TIỀN CƯỢC XANH RÊU TRÊN BÀN */
    .bet-chip-pill {
      margin-top: 3px;
      background: rgba(16, 78, 42, 0.85);
      border: 1px solid rgba(134, 239, 172, 0.35);
      color: #fef08a;
      font-size: 10.5px;
      font-weight: 900;
      padding: 1px 9px;
      border-radius: 999px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.35);
      white-space: nowrap;
    }
    .cash-stack {
      font-size: 24px;
      line-height: 1;
      filter: drop-shadow(0 3px 4px rgba(0,0,0,0.5));
      margin-bottom: -4px;
    }

    /* NÚT XÉT BÀI NHỎ DƯỚI MỖI GHẾ KHI LÀM CÁI */
    .check-one-btn {
      margin-top: 4px;
      padding: 3px 10px;
      border-radius: 999px;
      border: 1.5px solid #cbd5e1;
      background: linear-gradient(180deg, #4b436e 0%, #2d2647 100%);
      color: #fff;
      font-size: 10px;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 3px 6px rgba(0,0,0,0.5);
    }
    .check-one-btn:active { transform: scale(0.93); }

    /* KHU VỰC GIỮA BÀN (BỘ BÀI / NÚT CHIA BÀI) */
    .center-hub {
      position: absolute;
      top: 47%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      z-index: 12;
      gap: 6px;
    }
    .deck-visual {
      width: 38px;
      height: 52px;
      border-radius: 5px;
      border: 2px solid #f8fafc;
      background:
        repeating-linear-gradient(45deg, #2563eb 0 2px, #e2e8f0 2px 4px),
        repeating-linear-gradient(-45deg, #1d4ed8 0 2px, #f8fafc 2px 4px);
      background-blend-mode: multiply;
      box-shadow: 0 5px 0 #cbd5e1, 0 7px 14px rgba(0,0,0,0.6);
    }

    .deal-pill-btn {
      padding: 10px 26px;
      border-radius: 999px;
      border: 3px solid #cbd5e1;
      background: linear-gradient(180deg, #6b5ea6 0%, #433875 55%, #2a224f 100%);
      color: #fff;
      font-size: 20px;
      font-weight: 950;
      letter-spacing: 0.5px;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(0,0,0,0.65), inset 0 2px 4px rgba(255,255,255,0.45);
      white-space: nowrap;
    }
    .deal-pill-btn:active { transform: scale(0.95); }

    /* TIỀN ĐỐI THỦ ĐẶT GIỮA BÀN */
    .seat-pot-badge {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      z-index: 9;
      pointer-events: none;
    }
    .pot-top { top: 24%; left: 50%; transform: translateX(-50%); }
    .pot-lt  { top: 38%; left: 32%; }
    .pot-rt  { top: 38%; right: 32%; }
    .pot-lb  { top: 56%; left: 32%; }
    .pot-rb  { top: 56%; right: 32%; }

    /* NÚT HÀNH ĐỘNG TRÒN HAI BÊN BÀI NGƯỜI CHƠI (BỐC / DẰN / XÉT HẾT) */
    .action-orb {
      position: absolute;
      bottom: 84px;
      width: 68px;
      height: 68px;
      border-radius: 50%;
      border: 3px solid #cbd5e1;
      color: #ffffff;
      font-size: 17px;
      font-weight: 950;
      line-height: 1.05;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      cursor: pointer;
      z-index: 20;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.65), inset 0 3px 6px rgba(255, 255, 255, 0.45);
      transition: transform 0.12s ease, opacity 0.2s ease;
    }
    .action-orb:active { transform: scale(0.92); }
    .action-orb.hit {
      left: 14px;
      background: radial-gradient(circle at 35% 28%, #9ca3af 0%, #52527a 52%, #2b2747 100%);
    }
    .action-orb.stand {
      right: 14px;
      background: radial-gradient(circle at 35% 28%, #fb7185 0%, #dc2626 58%, #7f1d1d 100%);
    }
    .action-orb.hidden {
      opacity: 0;
      pointer-events: none;
      transform: scale(0.7);
    }

    /* =====================================================================
       3. THANH ĐÁY (LOA / SỐ DƯ VÀNG LỚN / MENU)
       ===================================================================== */
    .bottom-bar {
      position: relative;
      height: 66px;
      flex-shrink: 0;
      background: linear-gradient(180deg, #3c3a57 0%, #242138 100%);
      border-top: 3px solid #8b82b5;
      border-radius: 26px 26px 0 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.65);
      z-index: 30;
    }
    .bottom-icon-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 2.5px solid #cbd5e1;
      background: radial-gradient(circle at 35% 30%, #a5a0c4 0%, #5b547d 60%, #373152 100%);
      color: #e2e8f0;
      font-size: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,255,255,0.4);
    }
    .bottom-icon-btn:active { transform: scale(0.92); }
    .bottom-balance {
      font-size: 28px;
      font-weight: 950;
      letter-spacing: 0.5px;
      font-variant-numeric: tabular-nums;
      background: linear-gradient(180deg, #fef08a 0%, #facc15 55%, #ca8a04 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 0 #1f1600) drop-shadow(0 3px 6px rgba(0,0,0,0.75));
    }

    /* MODAL */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(4px);
      z-index: 90;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: 100%;
      max-width: 350px;
      background: linear-gradient(180deg, #2d2647 0%, #161129 100%);
      border: 2.5px solid #fde047;
      border-radius: 20px;
      padding: 16px;
      box-shadow: 0 18px 40px rgba(0,0,0,0.85);
    }
    .modal-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.16);
      padding-bottom: 8px;
      margin-bottom: 12px;
      font-size: 16px;
      font-weight: 950;
      color: #fde047;
    }
    .modal-close {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      background: #ef4444;
      color: #fff;
      font-weight: 900;
      cursor: pointer;
    }
    .bet-chip-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 8px;
    }
    .bet-opt-btn {
      padding: 9px 6px;
      border-radius: 12px;
      border: 2px solid #8b82b5;
      background: #373152;
      color: #fde047;
      font-size: 13px;
      font-weight: 900;
      cursor: pointer;
    }
    .bet-opt-btn.active {
      background: linear-gradient(180deg, #fde047, #d97706);
      color: #111827;
      border-color: #fff;
    }
    .toast-banner {
      position: absolute;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.9);
      border: 1.5px solid #fde047;
      color: #fde047;
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 900;
      z-index: 40;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease;
    }
    .toast-banner.show { opacity: 1; }
  </style>
</head>
<body>
  <div class="app-shell">
    <!-- MÀN HÌNH SẢNH CHỜ (LOBBY) -->
    <div class="lobby-screen" id="lobbyScreen">
      <button class="lobby-help-btn" onclick="openModal('helpModal')" title="Hướng dẫn">?</button>

      <div class="logo-emblem">
        <div class="logo-aces">
          <div class="ace-card spade">
            <div class="ace-corner">A<br/>♠</div>
            <div class="ace-big-suit">♠</div>
          </div>
          <div class="ace-card heart">
            <div class="ace-corner">A<br/>♥</div>
            <div class="ace-big-suit">♥</div>
          </div>
        </div>
        <div class="diamond-plaque">
          <div class="logo-title-main">XÌ DÁCH</div>
          <div class="logo-title-sub">XÌ BÀN</div>
        </div>
      </div>

      <div class="lobby-buttons">
        <button class="lobby-btn start" onclick="enterTable()">
          <span>🃏</span> Bắt Đầu
        </button>
        <button class="lobby-btn top" onclick="openModal('topModal')">
          <span>🏆</span> Top Điểm
        </button>
        <div class="lobby-btn-row">
          <button class="lobby-btn sub" onclick="openModal('betModal')">Đổi Mức<br/>Cược</button>
          <button class="lobby-btn sub" onclick="closeWebApp()">
            Thoát<br/>Game
            <span class="lobby-btn-badge">8</span>
          </button>
        </div>
      </div>
    </div>

    <!-- BÀN CHƠI XÌ DÁCH -->
    <div class="table-stage">
      <div class="toast-banner" id="toastBanner"></div>

      <div class="table-outer">
        <div class="table-felt">
          <div class="felt-watermark">Xì Dách</div>

          <!-- 5 Ghế đối thủ -->
          <div id="seatsContainer"></div>

          <!-- Tiền cược từng tụ trên mặt bàn -->
          <div id="potsContainer"></div>

          <!-- Trung tâm bàn: Bộ bài & Nút Chia Bài -->
          <div class="center-hub" id="centerHub">
            <div class="deck-visual" id="deckVisual"></div>
            <button class="deal-pill-btn" id="dealBtn" onclick="startNewRound()">CHIA BÀI</button>
          </div>

          <!-- Ghế người chơi (Hero) -->
          <div class="seat seat-hero" id="seatHero">
            <div class="cash-stack" id="heroCashIcon" style="display:none;">💵</div>
            <div class="bet-chip-pill" id="heroBetPill">0</div>
            <div class="score-label hero-score" id="heroScoreLabel"></div>
            <div class="hero-cards-row" id="heroCardsRow"></div>
          </div>

          <!-- 2 nút hành động tròn hai bên -->
          <button class="action-orb hit hidden" id="btnHit" onclick="onHeroHit()">Bốc</button>
          <button class="action-orb stand hidden" id="btnStand" onclick="onHeroStand()">Xét<br/>Hết</button>
        </div>
      </div>
    </div>

    <!-- THANH ĐÁY (LOA / SỐ DƯ / MENU) -->
    <div class="bottom-bar">
      <button class="bottom-icon-btn" id="soundBtn" onclick="toggleSound()" title="Âm thanh">🔊</button>
      <div class="bottom-balance" id="bottomBalance">2,000,000</div>
      <button class="bottom-icon-btn" onclick="openModal('menuModal')" title="Menu">☰</button>
    </div>
  </div>

  <!-- MODAL HƯỚNG DẪN -->
  <div class="modal-backdrop" id="helpModal" onclick="closeModalOnBg(event, 'helpModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>📖 LUẬT XÌ DÁCH - XÌ BÀN</span>
        <button class="modal-close" onclick="closeModal('helpModal')">✕</button>
      </div>
      <div style="font-size:12.5px;line-height:1.55;color:#e2e8f0;">
        <p>• <b>Xì Bàn:</b> 2 lá A (ăn x2).</p>
        <p>• <b>Xì Dách:</b> 1 lá A + 1 lá 10/J/Q/K (ăn x2).</p>
        <p>• <b>Ngũ Linh:</b> 5 lá bài tổng ≤ 21 điểm (ăn x2).</p>
        <p>• <b>Điểm thường:</b> Từ 16 đến 21 điểm (lớn hơn là thắng).</p>
        <p>• <b>Quắc:</b> Tổng điểm &gt; 21 (thua trực tiếp).</p>
        <p>• Khi làm <b>Nhà Cái</b>, bạn đủ 15 điểm trở lên có thể bấm <b>Xét Bài</b> từng tụ hoặc <b>Xét Hết</b>.</p>
      </div>
    </div>
  </div>

  <!-- MODAL ĐỔI MỨC CƯỢC -->
  <div class="modal-backdrop" id="betModal" onclick="closeModalOnBg(event, 'betModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>💰 CHỌN MỨC CƯỢC</span>
        <button class="modal-close" onclick="closeModal('betModal')">✕</button>
      </div>
      <div style="font-size:12px;color:#cbd5e1;">Mức cược áp dụng khi bạn làm Nhà Con (hoặc mức bàn):</div>
      <div class="bet-chip-grid" id="betChipGrid"></div>
    </div>
  </div>

  <!-- MODAL MENU -->
  <div class="modal-backdrop" id="menuModal" onclick="closeModalOnBg(event, 'menuModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>⚙️ MENU BÀN CHƠI</span>
        <button class="modal-close" onclick="closeModal('menuModal')">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button class="lobby-btn start" style="font-size:15px;padding:10px;" onclick="toggleRole();closeModal('menuModal');">
          🔄 Đổi Vai: Làm Nhà Cái / Nhà Con
        </button>
        <button class="lobby-btn sub" style="font-size:15px;padding:10px;" onclick="closeModal('menuModal');openModal('betModal');">
          💰 Đổi Mức Cược
        </button>
        <button class="lobby-btn top" style="font-size:15px;padding:10px;" onclick="backToLobby()">
          🏠 Về Sảnh Chờ
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL TOP ĐIỂM -->
  <div class="modal-backdrop" id="topModal" onclick="closeModalOnBg(event, 'topModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>🏆 BẢNG XẾP HẠNG</span>
        <button class="modal-close" onclick="closeModal('topModal')">✕</button>
      </div>
      <div style="font-size:13px;line-height:2;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;"><span>1. 👑 kidamy</span><b style="color:#fde047;">2,300,000</b></div>
        <div style="display:flex;justify-content:space-between;"><span>2. 🥈 Omily7</span><b style="color:#fde047;">1,500,000</b></div>
        <div style="display:flex;justify-content:space-between;"><span>3. 🥉 baobilly</span><b style="color:#fde047;">1,400,000</b></div>
        <div style="display:flex;justify-content:space-between;"><span>4. vule123</span><b style="color:#cbd5e1;">1,100,000</b></div>
        <div style="display:flex;justify-content:space-between;"><span>5. kochi96</span><b style="color:#cbd5e1;">1,000,000</b></div>
      </div>
    </div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { tg.ready(); tg.expand(); }

    const urlParams = new URLSearchParams(window.location.search);
    function resolveTelegramUserId() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        return String(tg.initDataUnsafe.user.id);
      }
      return urlParams.get("uid") || "guest_demo";
    }
    function getInitDataRaw() {
      return (tg && tg.initData) ? tg.initData : "";
    }

    // =====================================================================
    // ÂM THANH WEB AUDIO
    // =====================================================================
    let soundOn = true;
    let audioCtx = null;
    function getAudioCtx() {
      if (!soundOn) return null;
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    function toggleSound() {
      soundOn = !soundOn;
      document.getElementById("soundBtn").textContent = soundOn ? "🔊" : "🔇";
      if (soundOn) playTone(700, 0.06, "triangle");
    }
    function playTone(freq, dur = 0.08, type = "triangle", vol = 0.14) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.65), now + dur);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    }

    // =====================================================================
    // LOGIC XÌ DÁCH VIỆT NAM
    // =====================================================================
    const SUITS = ["♠", "♣", "♦", "♥"];
    const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    const BET_OPTIONS = [20000, 50000, 100000, 200000, 500000, 1000000];

    function fmtShort(n) {
      const num = Math.abs(Number(n || 0));
      if (num >= 1000000) return (num / 1000000).toFixed(1).replace(".", ",") + "M";
      if (num >= 1000) return (num / 1000).toFixed(num >= 100000 ? 0 : 1).replace(".", ",") + "K";
      return String(num);
    }
    function fmtFull(n) {
      return Number(n || 0).toLocaleString("en-US");
    }

    function createDeck() {
      const d = [];
      for (const s of SUITS) {
        for (const r of RANKS) d.push({ r, s });
      }
      for (let i = d.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [d[i], d[j]] = [d[j], d[i]];
      }
      return d;
    }

    function evaluateHand(cards) {
      if (!cards || cards.length === 0) return { points: 0, type: "NORMAL", label: "" };
      if (cards.length === 2) {
        const aces = cards.filter((c) => c.r === "A").length;
        const tens = cards.filter((c) => ["10", "J", "Q", "K"].includes(c.r)).length;
        if (aces === 2) return { points: 21, type: "XIBAN", label: "XÌ BÀN" };
        if (aces === 1 && tens === 1) return { points: 21, type: "XIDACH", label: "XÌ DÁCH" };
      }

      let total = 0;
      let aceCount = 0;
      for (const c of cards) {
        if (c.r === "A") { aceCount++; total += 11; }
        else if (["J", "Q", "K"].includes(c.r)) total += 10;
        else total += parseInt(c.r, 10);
      }
      while (total > 21 && aceCount > 0) {
        total -= 10;
        aceCount--;
      }

      if (total > 21) return { points: total, type: "QUAC", label: "QUẮC" };
      if (cards.length === 5) return { points: total, type: "NGULINH", label: "NGŨ LINH" };
      return { points: total, type: "NORMAL", label: total + " ĐIỂM" };
    }

    function compareHands(dealerCards, playerCards) {
      const d = evaluateHand(dealerCards);
      const p = evaluateHand(playerCards);
      const rank = { QUAC: 0, NORMAL: 1, NGULINH: 2, XIDACH: 3, XIBAN: 4 };
      if (d.type === "QUAC" && p.type === "QUAC") return 0;
      if (rank[p.type] > rank[d.type]) return (p.type === "NORMAL" ? 1 : 2);
      if (rank[p.type] < rank[d.type]) return -(d.type === "NORMAL" ? 1 : 2);
      if (p.type === "NORMAL") {
        if (p.points > d.points) return 1;
        if (p.points < d.points) return -1;
        return 0;
      }
      if (p.type === "NGULINH") {
        if (p.points < d.points) return 2;
        if (p.points > d.points) return -2;
        return 0;
      }
      return 0;
    }

    // Trạng thái bàn chơi
    const state = {
      deck: [],
      phase: "idle", // idle | playing | finished
      heroIsDealer: true,
      heroBalance: 2000000,
      baseBet: 100000,
      heroCards: [],
      heroBet: 0,
      bots: [
        { id: "top", name: "kochi96", avatar: "🤓", money: 870000, seatCls: "seat-top", potCls: "pot-top", bet: 160000, cards: [], checked: false, isDealer: false },
        { id: "lt", name: "Omily7", avatar: "😎", money: 1400000, seatCls: "seat-left-top", potCls: "pot-lt", bet: 100000, cards: [], checked: false, isDealer: false },
        { id: "rt", name: "baobilly", avatar: "🧑", money: 1200000, seatCls: "seat-right-top", potCls: "pot-rt", bet: 240000, cards: [], checked: false, isDealer: false },
        { id: "lb", name: "kidamy", avatar: "👩", money: 2000000, seatCls: "seat-left-bot", potCls: "pot-lb", bet: 320000, cards: [], checked: false, isDealer: false },
        { id: "rb", name: "vule123", avatar: "👨", money: 970000, seatCls: "seat-right-bot", potCls: "pot-rb", bet: 190000, cards: [], checked: false, isDealer: false },
      ]
    };

    function showToast(msg) {
      const el = document.getElementById("toastBanner");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove("show"), 2100);
    }

    function renderCardHtml(card, isHero = false, faceDown = false, backCount = 0) {
      const heroCls = isHero ? " hero-card" : "";
      if (faceDown) {
        return '<div class="playing-card face-down' + heroCls + '"><span class="card-back-count">' + (backCount || "") + '</span></div>';
      }
      const isRed = card.s === "♥" || card.s === "♦";
      return '<div class="playing-card ' + (isRed ? "red" : "black") + heroCls + '">' +
        '<div class="card-corner"><span>' + card.r + '</span><span>' + card.s + '</span></div>' +
        '<div class="card-suit-center">' + card.s + '</div>' +
      '</div>';
    }

    function renderBetGrid() {
      const grid = document.getElementById("betChipGrid");
      grid.innerHTML = BET_OPTIONS.map((amt) =>
        '<button class="bet-opt-btn ' + (state.baseBet === amt ? "active" : "") + '" onclick="setBaseBet(' + amt + ')">' + fmtShort(amt) + '</button>'
      ).join("");
    }
    function setBaseBet(amt) {
      state.baseBet = amt;
      renderBetGrid();
      closeModal("betModal");
      showToast("Đã chọn mức cược: " + fmtShort(amt));
    }

    function toggleRole() {
      state.heroIsDealer = !state.heroIsDealer;
      state.bots.forEach((b, i) => { b.isDealer = (!state.heroIsDealer && i === 3); });
      state.phase = "idle";
      renderTable();
      showToast(state.heroIsDealer ? "Bạn đang làm NHÀ CÁI" : "Bạn đang làm NHÀ CON");
    }

    function renderTable() {
      document.getElementById("bottomBalance").textContent = fmtFull(state.heroBalance);

      // Render 5 đối thủ & tiền đặt
      const seatsEl = document.getElementById("seatsContainer");
      const potsEl = document.getElementById("potsContainer");
      seatsEl.innerHTML = "";
      potsEl.innerHTML = "";

      state.bots.forEach((bot, idx) => {
        const revealed = state.phase === "finished" || bot.checked || bot.cards.length === 0;
        let cardsHtml = "";
        if (bot.cards.length > 0) {
          if (revealed) {
            cardsHtml = bot.cards.map((c) => renderCardHtml(c, false, false)).join("");
          } else {
            cardsHtml = renderCardHtml(null, false, true, bot.cards.length);
          }
        }

        const evalInfo = evaluateHand(bot.cards);
        const showScore = (revealed && bot.cards.length > 0);
        const canCheckBtn = state.phase === "playing" && state.heroIsDealer && !bot.checked;

        const scoreCls = evalInfo.type === "QUAC" ? "quac" : (evalInfo.type !== "NORMAL" ? "special" : "");
        const dealerHtml = bot.isDealer ? '<div class="dealer-ribbon">NHÀ CÁI</div>' : '';
        const scoreHtml = showScore ? '<div class="score-label ' + scoreCls + '">' + evalInfo.label + '</div>' : '';
        const checkBtnHtml = canCheckBtn ? '<button class="check-one-btn" onclick="checkOneBot(' + idx + ')">XÉT BÀI</button>' : '';

        seatsEl.innerHTML +=
          '<div class="seat ' + bot.seatCls + '">' +
            '<div class="avatar-pill">' +
              '<div class="avatar-circle">' + bot.avatar + '</div>' +
              dealerHtml +
              '<div class="avatar-info">' +
                '<span class="avatar-name">' + bot.name + '</span>' +
                '<span class="avatar-money">' + fmtShort(bot.money) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="cards-row">' + cardsHtml + '</div>' +
            scoreHtml +
            checkBtnHtml +
          '</div>';

        if (!bot.isDealer) {
          const cashHtml = (state.phase === "playing" && !bot.checked) ? '<div class="cash-stack">💵</div>' : '';
          potsEl.innerHTML +=
            '<div class="seat-pot-badge ' + bot.potCls + '">' +
              cashHtml +
              '<div class="bet-chip-pill">' + (bot.bet > 0 ? fmtShort(bot.bet) : "0") + '</div>' +
            '</div>';
        }
      });

      // Render bài Hero
      const heroCardsRow = document.getElementById("heroCardsRow");
      heroCardsRow.innerHTML = state.heroCards.map((c) => renderCardHtml(c, true, false)).join("");
      const heroEval = evaluateHand(state.heroCards);
      const heroScoreEl = document.getElementById("heroScoreLabel");
      heroScoreEl.className = "score-label hero-score " + (heroEval.type === "QUAC" ? "quac" : heroEval.type !== "NORMAL" ? "special" : "");
      heroScoreEl.textContent = state.heroCards.length > 0 ? heroEval.label : "";

      const heroBetPill = document.getElementById("heroBetPill");
      const heroCashIcon = document.getElementById("heroCashIcon");
      if (state.phase === "finished" && state.heroBet > 0) {
        heroCashIcon.style.display = "block";
        heroBetPill.textContent = fmtShort(state.heroBet);
      } else {
        heroCashIcon.style.display = "none";
        heroBetPill.textContent = state.heroIsDealer ? (state.phase === "playing" ? "NHÀ CÁI" : "0") : fmtShort(state.baseBet);
      }

      // Trung tâm bàn & nút hành động
      const dealBtn = document.getElementById("dealBtn");
      const deckVisual = document.getElementById("deckVisual");
      const btnHit = document.getElementById("btnHit");
      const btnStand = document.getElementById("btnStand");

      if (state.phase === "playing") {
        dealBtn.style.display = "none";
        deckVisual.style.display = "block";
        btnHit.classList.remove("hidden");
        btnStand.classList.remove("hidden");
        btnStand.innerHTML = state.heroIsDealer ? "Xét<br/>Hết" : "Dằn<br/>Bài";
      } else {
        dealBtn.style.display = "block";
        deckVisual.style.display = state.phase === "idle" ? "block" : "none";
        btnHit.classList.add("hidden");
        btnStand.classList.add("hidden");
      }
    }

    function startNewRound() {
      playTone(580, 0.09, "triangle");
      state.deck = createDeck();
      state.phase = "playing";
      state.heroBet = 0;
      state.heroCards = [state.deck.pop(), state.deck.pop()];

      state.bots.forEach((bot) => {
        bot.checked = false;
        bot.cards = [state.deck.pop(), state.deck.pop()];
        if (!bot.isDealer) {
          const randFactor = [1, 1.5, 2, 2.5, 3][Math.floor(Math.random() * 5)];
          bot.bet = Math.min(bot.money, Math.round((state.baseBet * randFactor) / 10000) * 10000);
        } else {
          bot.bet = 0;
        }
        // Bot tự bốc bài thông minh đến ~16-18 điểm
        while (evaluateHand(bot.cards).points < 16 && bot.cards.length < 5) {
          bot.cards.push(state.deck.pop());
        }
        if (evaluateHand(bot.cards).points === 16 && Math.random() < 0.35 && bot.cards.length < 5) {
          bot.cards.push(state.deck.pop());
        }
      });

      const hEval = evaluateHand(state.heroCards);
      if (hEval.type === "XIBAN" || hEval.type === "XIDACH") {
        showToast("🎉 CHÚC MỪNG! " + hEval.label + "!");
      }
      renderTable();
    }

    function onHeroHit() {
      if (state.phase !== "playing") return;
      if (state.heroCards.length >= 5) {
        showToast("Đã đủ 5 lá bài!");
        return;
      }
      playTone(460, 0.07, "sine");
      state.heroCards.push(state.deck.pop());
      const evalInfo = evaluateHand(state.heroCards);
      renderTable();
      if (evalInfo.type === "QUAC") {
        showToast("💥 QUẮC rồi!");
        setTimeout(() => onHeroStand(), 600);
      } else if (evalInfo.type === "NGULINH") {
        showToast("🔥 NGŨ LINH!");
        setTimeout(() => onHeroStand(), 600);
      }
    }

    function checkOneBot(idx) {
      if (state.phase !== "playing" || !state.heroIsDealer) return;
      const hPts = evaluateHand(state.heroCards).points;
      if (hPts < 15 && state.heroCards.length < 5) {
        showToast("Nhà cái phải đủ 15 điểm mới được xét bài!");
        return;
      }
      playTone(720, 0.08, "triangle");
      const bot = state.bots[idx];
      bot.checked = true;
      const res = compareHands(state.heroCards, bot.cards); // >0: bot thắng, <0: hero thắng
      const delta = -res * bot.bet;
      state.heroBalance = Math.max(0, state.heroBalance + delta);
      bot.money = Math.max(0, bot.money - delta);
      state.heroBet += delta;

      showToast(delta > 0 ? bot.name + ": Thắng +" + fmtShort(delta) : (delta < 0 ? bot.name + ": Thua -" + fmtShort(Math.abs(delta)) : bot.name + ": Hòa"));
      if (state.bots.every((b) => b.checked)) {
        state.phase = "finished";
        syncBalanceToServer(state.heroBet);
      }
      renderTable();
    }

    function onHeroStand() {
      if (state.phase !== "playing") return;
      playTone(640, 0.1, "triangle");
      let net = 0;

      if (state.heroIsDealer) {
        state.bots.forEach((bot) => {
          if (!bot.checked) {
            bot.checked = true;
            const res = compareHands(state.heroCards, bot.cards);
            const delta = -res * bot.bet;
            net += delta;
            bot.money = Math.max(0, bot.money - delta);
          }
        });
      } else {
        const dealerBot = state.bots.find((b) => b.isDealer) || state.bots[0];
        const res = compareHands(dealerBot.cards, state.heroCards);
        net = res * state.baseBet;
        dealerBot.money = Math.max(0, dealerBot.money - net);
      }

      state.heroBalance = Math.max(0, state.heroBalance + net);
      state.heroBet += net;
      state.phase = "finished";
      renderTable();
      showToast(state.heroBet > 0 ? "🎉 Thắng ván: +" + fmtShort(state.heroBet) : (state.heroBet < 0 ? "Thua ván: -" + fmtShort(Math.abs(state.heroBet)) : "Ván này Hòa!"));
      syncBalanceToServer(state.heroBet);
    }

    async function syncBalanceToServer(netDelta) {
      try {
        await fetch("/api/xidach/settle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
            delta: netDelta
          })
        });
      } catch (e) {}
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
        if (data && data.ok && typeof data.balance === "number") {
          state.heroBalance = data.balance;
          renderTable();
        }
      } catch (e) {}
    }

    function enterTable() {
      playTone(680, 0.08, "triangle");
      document.getElementById("lobbyScreen").classList.add("hidden");
      renderTable();
    }
    function backToLobby() {
      closeModal("menuModal");
      document.getElementById("lobbyScreen").classList.remove("hidden");
    }
    function openModal(id) {
      playTone(520, 0.05, "triangle");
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

    renderBetGrid();
    renderTable();
    loadInitialBalance();
  </script>
</body>
</html>`;

// =========================================================================
// API SERVER CẬP NHẬT SỐ DƯ XÌ DÁCH TRÊN CLOUDFLARE WORKER
// =========================================================================
export async function handleXiDachSettle(request, env, deps) {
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

  const currentBalance = await getUserBalance(userId, config, env);
  const delta = parseInt(body.delta, 10) || 0;
  const newBalance = Math.max(0, currentBalance + delta);
  await setUserBalance(userId, newBalance, env);

  return new Response(
    JSON.stringify({ ok: true, newBalance }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
