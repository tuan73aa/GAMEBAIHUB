// =========================================================================
// MODULE GAME TÀI XỈU 3D (WEBAPP + SERVER ĐỒNG BỘ REAL-TIME + BOT CALLBACK)
// =========================================================================

export const TAIXIU_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Tài Xỉu 3D - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #1e0305;
      --panel: #36070a;
      --panel-2: #4a0b10;
      --gold: #fbbf24;
      --gold-bright: #fef08a;
      --gold-dark: #b45309;
      --text: #fffbeb;
      --muted: #fca5a5;
      --green: #10b981;
      --red: #dc2626;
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
        radial-gradient(circle at 50% 12%, rgba(251, 191, 36, 0.30), transparent 44%),
        radial-gradient(circle at 12% 35%, rgba(220, 38, 38, 0.40), transparent 50%),
        radial-gradient(circle at 88% 72%, rgba(217, 119, 6, 0.25), transparent 52%),
        linear-gradient(180deg, #42070b 0%, #260306 52%, #180203 100%);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 24px;
      overflow-x: hidden;
      overscroll-behavior: none;
      overscroll-behavior-y: none;
    }

    /* TOP BAR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: linear-gradient(90deg, rgba(69, 10, 10, 0.95), rgba(127, 29, 29, 0.95), rgba(69, 10, 10, 0.95));
      backdrop-filter: blur(12px);
      border-bottom: 1.5px solid rgba(253, 224, 71, 0.55);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
      padding: 9px 14px;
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
    .top-right-tools {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sound-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(246, 196, 83, 0.45);
      color: #fde68a;
      border-radius: 999px;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      cursor: pointer;
      transition: transform 0.12s ease, background 0.15s ease;
    }
    .sound-btn:active {
      transform: scale(0.92);
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.22), rgba(156, 107, 20, 0.18));
      border: 1px solid rgba(246, 196, 83, 0.6);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 13px;
      font-weight: 800;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 2px 10px rgba(246, 196, 83, 0.15);
    }

    .app-wrap {
      max-width: 440px;
      margin: 0 auto;
      padding: 8px 10px 0;
    }

    /* DÒNG HOT THÔNG BÁO NGƯỜI CHƠI THẮNG LỚN */
    .fomo-ticker-bar {
      margin: 0 0 6px;
      background: linear-gradient(90deg, rgba(127, 29, 29, 0.85), rgba(185, 28, 28, 0.9), rgba(127, 29, 29, 0.85));
      border: 1px solid rgba(253, 224, 71, 0.68);
      border-radius: 999px;
      padding: 4px 10px;
      display: flex;
      align-items: center;
      gap: 6px;
      overflow: hidden;
      font-size: 10.5px;
      font-weight: 800;
      color: #fef08a;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.45);
    }
    .fomo-badge {
      background: linear-gradient(135deg, #ef4444, #b91c1c);
      color: #ffffff;
      font-size: 9px;
      font-weight: 950;
      padding: 1px 6px;
      border-radius: 999px;
      flex-shrink: 0;
      letter-spacing: 0.3px;
    }
    .fomo-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: opacity 0.25s ease;
    }

    /* BANNER TIÊU ĐỀ 3D */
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
      letter-spacing: 1.8px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fffbeb 0%, #f7c948 48%, #b4690e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 10px rgba(245, 158, 11, 0.45));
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

    /* BẢNG SOI CẦU TÀI XỈU NHỎ GỌN ĐẸP NHƯ XÓC ĐĨA */
    .tx-cau-panel {
      margin: 0 auto 6px;
      background: rgba(54, 7, 10, 0.94);
      border: 1px solid rgba(253, 224, 71, 0.65);
      border-radius: 10px;
      padding: 3px 4px 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
      width: 78%;
      max-width: 300px;
    }
    .tx-cau-grid-wrap {
      position: relative;
      width: 100%;
      overflow-x: auto;
      background: #06070a;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 6px;
      padding: 1.5px;
    }
    .tx-cau-grid {
      display: grid;
      grid-template-rows: repeat(6, 9.5px);
      grid-auto-flow: column;
      grid-auto-columns: 9.5px;
      gap: 1px;
      background: rgba(255, 255, 255, 0.08);
      width: max-content;
      min-width: 100%;
    }
    .tx-cau-cell {
      width: 9.5px;
      height: 9.5px;
      background: #0a0c10;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .tx-cau-bead {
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
    .tx-cau-bead.tai {
      background: radial-gradient(circle at 32% 28%, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      color: #ffffff;
      border-color: #fde047;
    }
    .tx-cau-bead.xiu {
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 72%, #cbd5e1 100%);
      color: #111827;
      border-color: #eab308;
    }
    .tx-cau-bead.latest {
      box-shadow: 0 0 0 1.4px #38bdf8, 0 0 6px rgba(56, 189, 248, 0.95);
    }
    .tx-cau-stats {
      margin-top: 3px;
    }
    .tx-cau-labels {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9.5px;
      font-weight: 950;
      letter-spacing: 0.4px;
      margin-bottom: 2px;
      padding: 0 2px;
    }
    .tx-cau-labels .lbl-tai {
      color: #ef4444;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .tx-cau-labels .lbl-xiu {
      color: #ffffff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .tx-cau-bar {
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
    .tx-cau-bar-tai {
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
    .tx-cau-bar-xiu {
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

    /* =====================================================================
       KHUNG BÀN CƯỢC 3D PHONG CÁCH CASINO HOÀNG KIM
       ===================================================================== */
    .table-board {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 42%, rgba(251, 191, 36, 0.34) 0%, rgba(153, 27, 27, 0.92) 54%, rgba(69, 10, 10, 0.98) 100%);
      border: 2.5px solid #fde047;
      border-radius: 34px;
      padding: 12px 8px 14px;
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.85),
        inset 0 0 32px rgba(253, 224, 71, 0.35),
        0 0 28px rgba(239, 68, 68, 0.45);
    }
    .table-board::before {
      content: "";
      position: absolute;
      inset: 4px;
      border-radius: 29px;
      border: 1px solid rgba(254, 240, 138, 0.35);
      pointer-events: none;
    }

    /* Canvas hiệu ứng hạt vàng, pháo sáng & chip bay */
    #fxCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 25;
    }

    /* DÒNG TRẠNG THÁI */
    .status-strip {
      position: relative;
      z-index: 12;
      text-align: center;
      font-size: 11.5px;
      font-weight: 950;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.78);
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px;
      padding: 3px 14px;
      margin: 0 auto 10px;
      width: fit-content;
      min-height: 23px;
      letter-spacing: 0.6px;
      transition: opacity 0.2s ease, transform 0.2s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }
    .status-strip.urgent {
      color: #fecaca;
      border-color: rgba(239, 68, 68, 0.85);
      background: rgba(127, 29, 29, 0.82);
      animation: pulseUrgent 0.6s infinite alternate;
    }
    @keyframes pulseUrgent {
      from { transform: scale(0.98); }
      to { transform: scale(1.04); }
    }

    /* 3 CỘT CÂN ĐỐI: TÀI - BÁT ĐĨA - XỈU */
    .arena-row {
      position: relative;
      z-index: 10;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 130px minmax(0, 1fr);
      align-items: stretch;
      gap: 6px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 130px;
      position: relative;
      padding-top: 2px;
    }

    /* =====================================================================
       SÂN KHẤU ĐĨA SỨ 3D + 3 XÚC XẮC NGÀ CAO CẤP + BÁT SỨ TRẮNG TRƠN
       ===================================================================== */
    .plate-arena {
      position: relative;
      width: 126px;
      height: 126px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 8;
      flex-shrink: 0;
    }

    /* Đĩa sứ 3D cân đối */
    .ceramic-plate {
      position: relative;
      width: 124px;
      height: 124px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 26%, #ffffff 0%, #f8fafc 52%, #cbd5e1 86%, #64748b 100%);
      box-shadow:
        0 12px 22px rgba(0, 0, 0, 0.78),
        0 4px 0 #94a3b8,
        0 7px 0 #475569,
        inset 0 3px 6px rgba(255, 255, 255, 0.98),
        inset 0 -5px 10px rgba(15, 23, 42, 0.32);
      border: 2px solid #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: box-shadow 0.3s ease;
    }
    .ceramic-plate.win-glow {
      box-shadow:
        0 14px 28px rgba(246, 196, 83, 0.55),
        0 4px 0 #eab308,
        0 7px 0 #a16207,
        inset 0 3px 8px #ffffff,
        0 0 28px rgba(250, 204, 21, 0.85);
    }

    .ceramic-plate-inner {
      width: 92px;
      height: 92px;
      border-radius: 50%;
      border: 1.5px solid rgba(148, 163, 184, 0.55);
      background: radial-gradient(circle at 38% 32%, #ffffff 0%, #f1f5f9 75%, #cbd5e1 100%);
      box-shadow:
        inset 0 4px 9px rgba(15, 23, 42, 0.24),
        inset 0 -2px 4px rgba(255, 255, 255, 0.9);
      position: relative;
      overflow: hidden;
      transition: opacity 0.18s ease;
    }
    /* Ẩn xúc xắc hoàn toàn bên trong khi bát đang úp hoặc đang xóc */
    .plate-arena.bowl-covered .ceramic-plate-inner {
      opacity: 0;
      visibility: hidden;
    }

    /* =====================================================================
       XÚC XẮC NGÀ VOI 3D LIỀN KHỐI (KHÔNG RÁCH CẠNH, ĐỔ BÓNG CHUẨN)
       ===================================================================== */
    .dice-slot {
      position: absolute;
      width: 28px;
      height: 28px;
      perspective: 440px;
      z-index: 6;
    }
    .dice-slot-1 { top: 9px; left: 32px; }
    .dice-slot-2 { bottom: 11px; left: 11px; }
    .dice-slot-3 { bottom: 11px; right: 11px; }

    .die-shadow {
      position: absolute;
      inset: 2px;
      border-radius: 7px;
      background: radial-gradient(circle, rgba(15, 23, 42, 0.65) 25%, rgba(15, 23, 42, 0) 78%);
      filter: blur(2.5px);
      transform: translate(2.5px, 4.5px);
      pointer-events: none;
    }

    .cube-3d {
      width: 28px;
      height: 28px;
      position: relative;
      transform-style: preserve-3d;
      -webkit-transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      transform: rotateX(-16deg) rotateY(18deg) rotateZ(0deg);
    }
    .cube-3d.rolling {
      animation: diceTumble3D 0.55s linear infinite;
    }
    @keyframes diceTumble3D {
      0%   { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
      50%  { transform: rotateX(360deg) rotateY(240deg) rotateZ(180deg); }
      100% { transform: rotateX(720deg) rotateY(480deg) rotateZ(360deg); }
    }

    .cube-face {
      position: absolute;
      top: 0;
      left: 0;
      width: 28px;
      height: 28px;
      border-radius: 1.5px;
      background: linear-gradient(145deg, #ffffff 0%, #f8fafc 58%, #cbd5e1 100%);
      border: 0.5px solid #94a3b8;
      box-shadow:
        inset 0 0 0 1px #e2e8f0,
        inset 0 1.5px 2px #ffffff,
        inset 0 -2px 3px rgba(51, 65, 85, 0.32);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      padding: 4.2px;
      gap: 1.5px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    }
    .cube-core-x { position: absolute; inset: 0.5px; background: #cbd5e1; transform: rotateY(90deg); }
    .cube-core-y { position: absolute; inset: 0.5px; background: #cbd5e1; transform: rotateX(90deg); }
    .cube-core-z { position: absolute; inset: 0.5px; background: #e2e8f0; transform: translateZ(0px); }
    .cube-face.f1 { transform: rotateY(0deg) translateZ(13.85px); }
    .cube-face.f6 { transform: rotateY(180deg) translateZ(13.85px); }
    .cube-face.f2 { transform: rotateY(90deg) translateZ(13.85px); }
    .cube-face.f5 { transform: rotateY(-90deg) translateZ(13.85px); }
    .cube-face.f3 { transform: rotateX(90deg) translateZ(13.85px); }
    .cube-face.f4 { transform: rotateX(-90deg) translateZ(13.85px); }

    .pip {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 32%, #475569 0%, #0f172a 62%, #020617 100%);
      box-shadow:
        inset 0 1px 1.2px rgba(0, 0, 0, 0.9),
        0 0.5px 0.5px rgba(255, 255, 255, 0.85);
    }
    .pip.red {
      background: radial-gradient(circle at 35% 32%, #fca5a5 0%, #ef4444 45%, #991b1b 100%);
      box-shadow:
        inset 0 1px 1.2px rgba(69, 10, 10, 0.85),
        0 0.5px 0.5px rgba(255, 255, 255, 0.85);
    }
    .pip.empty {
      background: transparent;
      box-shadow: none;
    }

    /* Ô TRÒN SỐ ĐIỂM 3D NỔI GÓC PHẢI TRÊN CỦA ĐĨA */
    .score-badge-circle {
      position: absolute;
      top: -2px;
      right: -2px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ef4444 0%, #b91c1c 78%, #7f1d1d 100%);
      border: 2px solid #fef08a;
      color: #ffffff;
      font-size: 14px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 24;
      box-shadow:
        0 6px 14px rgba(0, 0, 0, 0.82),
        inset 0 2px 3px rgba(255, 255, 255, 0.55);
      font-variant-numeric: tabular-nums;
    }
    .score-badge-circle.visible {
      display: flex;
      animation: popScore3D 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes popScore3D {
      0%   { transform: scale(0.2) rotate(-25deg); opacity: 0; }
      70%  { transform: scale(1.16) rotate(5deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }

    /* =====================================================================
       BÁT SỨ VÒM 3D TRẮNG TINH KHÔI + KÉO NẶN BÁT
       ===================================================================== */
    .ceramic-bowl {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 122px;
      height: 122px;
      border-radius: 50%;
      background:
        radial-gradient(circle at 30% 22%, #ffffff 0%, #fefce8 16%, #f1f5f9 46%, #94a3b8 78%, #1e293b 100%);
      box-shadow:
        0 16px 28px rgba(0, 0, 0, 0.86),
        0 3.5px 0 #475569,
        inset 0 6px 14px rgba(255, 255, 255, 1),
        inset 0 -11px 20px rgba(15, 23, 42, 0.72),
        0 0 0 2.5px rgba(250, 204, 21, 0.85),
        0 0 18px rgba(250, 204, 21, 0.35);
      border: 2px solid #fef08a;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 20;
      cursor: grab;
      touch-action: none;
      transform: translate3d(0, 0, 0) rotateZ(0deg) scale(1);
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease;
      opacity: 1;
      backface-visibility: hidden;
    }
    .ceramic-bowl.dragging {
      transition: none;
      cursor: grabbing;
    }
    .ceramic-bowl::before {
      content: "";
      position: absolute;
      inset: 8px;
      border-radius: 50%;
      border: 1.5px solid rgba(217, 119, 6, 0.55);
      box-shadow: inset 0 0 0 2px rgba(253, 224, 71, 0.25);
      pointer-events: none;
    }
    .ceramic-bowl::after {
      content: "";
      position: absolute;
      top: 9px;
      left: 17px;
      width: 52px;
      height: 23px;
      border-radius: 50%;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.1));
      transform: rotate(-24deg);
      pointer-events: none;
    }
    .bowl-base-ring {
      position: relative;
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 28%, #991b1b 0%, #450a0a 62%, #180303 100%);
      border: 2px solid #fde047;
      box-shadow:
        inset 0 3px 8px rgba(0, 0, 0, 0.85),
        0 2px 8px rgba(0, 0, 0, 0.65),
        0 0 0 2.5px rgba(180, 83, 9, 0.5),
        0 0 14px rgba(253, 224, 71, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.8px;
      font-weight: 950;
      color: #fef08a;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.92);
      letter-spacing: 0.45px;
      line-height: 1.15;
      text-align: center;
      padding: 3px;
      pointer-events: none;
    }
    .bowl-peek-hint {
      position: absolute;
      bottom: 8px;
      font-size: 7.5px;
      font-weight: 900;
      color: #fef08a;
      background: rgba(9, 13, 22, 0.78);
      border: 1px solid rgba(246, 196, 83, 0.55);
      padding: 1px 6px;
      border-radius: 999px;
      opacity: 0;
      transform: translateY(3px);
      transition: opacity 0.25s ease, transform 0.25s ease;
      pointer-events: none;
      white-space: nowrap;
    }
    .ceramic-bowl.can-peek .bowl-peek-hint {
      opacity: 1;
      transform: translateY(0);
      animation: hintPulse 1.1s infinite alternate;
    }
    @keyframes hintPulse {
      from { transform: scale(0.95); }
      to { transform: scale(1.05); }
    }

    /* HIỆU ỨNG XÓC BÁT GỌN GÀNG, CHẮC CHẮN */
    .plate-arena.shake-once {
      animation: arenaShake3D 0.68s cubic-bezier(0.36, 0.07, 0.19, 0.97) 1;
    }
    @keyframes arenaShake3D {
      0%   { transform: translate3d(0, 0, 0) rotateZ(0deg) scale(1); }
      15%  { transform: translate3d(-7px, -5px, 0) rotateZ(-7deg) scale(1.04); }
      30%  { transform: translate3d(7px, 4px, 0) rotateZ(7deg) scale(1.05); }
      45%  { transform: translate3d(-6px, 5px, 0) rotateZ(-5deg) scale(1.04); }
      62%  { transform: translate3d(6px, -4px, 0) rotateZ(5deg) scale(1.03); }
      80%  { transform: translate3d(-2px, 2px, 0) rotateZ(-2deg) scale(1.01); }
      100% { transform: translate3d(0, 0, 0) rotateZ(0deg) scale(1); }
    }

    .ceramic-bowl.opened {
      transform: translate3d(96px, -78px, 0) rotateZ(28deg) scale(0.76) !important;
      opacity: 0;
      pointer-events: none;
    }

    /* ĐỒNG HỒ ĐẾM NGƯỢC 3D NỔI DƯỚI ĐĨA */
    .hub-timer-pill {
      font-size: 12.5px;
      font-weight: 950;
      color: #fde68a;
      background: linear-gradient(180deg, #27272a 0%, #09090b 100%);
      border: 1.5px solid rgba(246, 196, 83, 0.78);
      padding: 3px 14px;
      border-radius: 999px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.75);
      font-variant-numeric: tabular-nums;
      min-width: 56px;
      text-align: center;
      transition: background 0.2s ease, border-color 0.2s ease;
    }
    .hub-timer-pill.danger {
      color: #ffffff;
      background: linear-gradient(180deg, #ef4444 0%, #991b1b 100%);
      border-color: #fecaca;
      animation: timerBeat 0.5s infinite alternate;
    }
    @keyframes timerBeat {
      from { transform: scale(1); }
      to { transform: scale(1.08); }
    }

    /* =====================================================================
       2 CỬA CƯỢC TÀI / XỈU 3D CAO CẤP (ĐỎ RUBY ÁNH KIM & XANH NGỌC BÍCH)
       ===================================================================== */
    .side-col {
      position: relative;
      min-width: 0;
      width: 100%;
      min-height: 152px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 12px 5px;
      border-radius: 22px;
      cursor: pointer;
      transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
      overflow: hidden;
    }
    .side-col::before {
      content: "";
      position: absolute;
      inset: 3px;
      border-radius: 18px;
      border: 1px solid rgba(254, 240, 138, 0.28);
      pointer-events: none;
    }
    .side-col.tai {
      background:
        radial-gradient(circle at 50% 20%, rgba(239, 68, 68, 0.48) 0%, rgba(127, 29, 29, 0.84) 64%, rgba(38, 8, 8, 0.96) 100%);
      border: 1.8px solid rgba(251, 191, 36, 0.72);
      box-shadow:
        0 10px 22px rgba(0, 0, 0, 0.68),
        inset 0 2px 7px rgba(254, 202, 202, 0.32),
        inset 0 -4px 10px rgba(0, 0, 0, 0.62);
    }
    .side-col.xiu {
      background:
        radial-gradient(circle at 50% 20%, rgba(56, 189, 248, 0.38) 0%, rgba(15, 23, 42, 0.88) 66%, rgba(6, 10, 20, 0.97) 100%);
      border: 1.8px solid rgba(251, 191, 36, 0.72);
      box-shadow:
        0 10px 22px rgba(0, 0, 0, 0.68),
        inset 0 2px 7px rgba(224, 242, 254, 0.32),
        inset 0 -4px 10px rgba(0, 0, 0, 0.62);
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      border-color: #fef08a;
      box-shadow:
        0 0 22px rgba(250, 204, 21, 0.68),
        inset 0 0 14px rgba(253, 224, 71, 0.35);
    }
    .side-col.winner-flash {
      border-color: #fef08a !important;
      animation: winnerPulse3D 0.75s ease-in-out infinite alternate;
    }
    @keyframes winnerPulse3D {
      0%   { transform: scale(1); box-shadow: 0 0 14px rgba(253, 224, 71, 0.6); }
      100% { transform: scale(1.035); box-shadow: 0 0 28px rgba(253, 224, 71, 1); }
    }

    .side-name {
      font-size: 25px;
      font-weight: 950;
      letter-spacing: 1.2px;
      line-height: 1.05;
      padding: 2px 10px;
    }
    .side-col.tai .side-name {
      background: linear-gradient(180deg, #fffbeb 0%, #fde047 45%, #f59e0b 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.92)) drop-shadow(0 0 10px rgba(239, 68, 68, 0.65));
    }
    .side-col.xiu .side-name {
      background: linear-gradient(180deg, #ffffff 0%, #e0f2fe 52%, #7dd3fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.92)) drop-shadow(0 0 10px rgba(56, 189, 248, 0.65));
    }
    .side-pool {
      font-size: 12px;
      font-weight: 900;
      color: var(--gold-bright);
      font-variant-numeric: tabular-nums;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-my-bet {
      font-size: 9.8px;
      font-weight: 850;
      color: #6ee7b7;
      min-height: 14px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-players {
      font-size: 10px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    /* Chồng chip 3D mini hiển thị trên ô cược khi người chơi đã đặt */
    .chip-stack-badge {
      display: none;
      align-items: center;
      gap: 3px;
      background: rgba(6, 78, 59, 0.88);
      border: 1px solid #34d399;
      color: #ecfdf5;
      font-size: 9px;
      font-weight: 900;
      padding: 1.5px 7px;
      border-radius: 999px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
    }
    .chip-stack-badge.show {
      display: inline-flex;
      animation: chipBounceIn 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes chipBounceIn {
      from { transform: scale(0.4); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    /* =====================================================================
       DÃY CHIP TIỀN 3D CASINO BÊN DƯỚI BÀN CƯỢC
       ===================================================================== */
    .controls-card {
      margin-top: 9px;
      background: linear-gradient(180deg, rgba(82, 11, 16, 0.96) 0%, rgba(45, 6, 8, 0.98) 100%);
      border: 1.5px solid rgba(253, 224, 71, 0.72);
      border-radius: 18px;
      padding: 9px 8px;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.72);
      display: block;
    }
    .chip-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 7px;
    }
    .chip-btn {
      position: relative;
      background: linear-gradient(180deg, #7f1d1d 0%, #450a0a 100%);
      border: 1.5px dashed rgba(253, 224, 71, 0.55);
      box-shadow:
        0 4px 0 #090b10,
        0 6px 12px rgba(0, 0, 0, 0.6),
        inset 0 1px 1px rgba(255, 255, 255, 0.2);
      color: var(--text);
      padding: 9px 4px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 900;
      cursor: pointer;
      transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.15s ease;
    }
    .chip-btn:active {
      transform: translateY(3px) scale(0.96);
      box-shadow: 0 1px 0 #090b10, 0 2px 5px rgba(0, 0, 0, 0.5);
    }
    .chip-btn.active {
      background: linear-gradient(180deg, #fef08a 0%, #f59e0b 65%, #b45309 100%);
      color: #111827;
      border: 1.5px dashed #78350f;
      box-shadow:
        0 4px 0 #78350f,
        0 0 16px rgba(250, 204, 21, 0.55),
        inset 0 1px 2px #ffffff;
      transform: translateY(-2px);
    }
    .chip-btn.allin {
      color: #fecaca;
      border-color: rgba(248, 113, 113, 0.65);
    }
    .chip-btn.allin.active {
      background: linear-gradient(180deg, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      color: #ffffff;
      border-color: #fef08a;
      box-shadow:
        0 4px 0 #450a0a,
        0 0 16px rgba(239, 68, 68, 0.65);
    }
    .chip-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
      transform: none;
    }

    /* CHIP BAY 3D KHI ĐẶT CƯỢC */
    .flying-chip {
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      padding: 4px 9px;
      border-radius: 999px;
      background: radial-gradient(circle at 30% 30%, #fef08a, #d97706);
      border: 2px dashed #78350f;
      color: #111827;
      font-size: 11px;
      font-weight: 950;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.65);
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.42s ease;
    }

    .toast-banner {
      margin-top: 9px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 850;
      min-height: 19px;
      color: var(--gold-bright);
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
    }
    .toast-banner.win { color: #34d399; }
    .toast-banner.lose { color: #f87171; }

    /* BỐ CỤC 70% KHUNG CHAT - 30% TOP THẮNG */
    .social-split-grid {
      margin-top: 9px;
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 6px;
      align-items: stretch;
    }
    .chat-card, .top-win-card {
      background: rgba(54, 7, 10, 0.95);
      border: 1px solid rgba(253, 224, 71, 0.52);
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
      height: 156px;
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
      background: #240406;
      border: 1px solid rgba(253, 224, 71, 0.38);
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

    /* HIỆU ỨNG TRANG TRÍ TẾT: ĐÈN LỒNG & HOA MAI/ĐÀO RƠI */
    .tet-lanterns {
      position: fixed;
      top: 46px;
      left: 0;
      right: 0;
      display: flex;
      justify-content: space-between;
      padding: 0 6px;
      pointer-events: none;
      z-index: 26;
    }
    .tet-lantern {
      font-size: 24px;
      filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.85));
      transform-origin: top center;
      animation: lanternSway 3.4s ease-in-out infinite alternate;
    }
    .tet-lantern.right {
      animation-delay: -1.6s;
    }
    @keyframes lanternSway {
      from { transform: rotate(-9deg); }
      to { transform: rotate(9deg); }
    }
    .tet-petals-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 2;
    }
    .tet-petal {
      position: fixed;
      top: -28px;
      font-size: 13px;
      opacity: 0.78;
      pointer-events: none;
      animation: tetPetalFall linear infinite;
      filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.45));
    }
    @keyframes tetPetalFall {
      0% { transform: translateY(-28px) translateX(0) rotate(0deg); opacity: 0; }
      10% { opacity: 0.85; }
      90% { opacity: 0.7; }
      100% { transform: translateY(108vh) translateX(36px) rotate(360deg); opacity: 0; }
    }
    .tet-banner-tag {
      display: inline-block;
      margin-top: 2px;
      padding: 1px 10px;
      border-radius: 999px;
      background: linear-gradient(90deg, #b91c1c, #dc2626, #b91c1c);
      border: 1px solid #fde047;
      color: #fef08a;
      font-size: 9.5px;
      font-weight: 900;
      letter-spacing: 0.6px;
      box-shadow: 0 2px 10px rgba(251, 191, 36, 0.4);
    }
  </style>
</head>
<body>
  <div class="tet-petals-layer" id="tetPetalsLayer"></div>
  <div class="tet-lanterns">
    <span class="tet-lantern">🏮</span>
    <span class="tet-lantern right">🏮</span>
  </div>
  <div class="top-bar">
    <div class="brand-title">
      <span>🧧 TÀI XỈU TẾT 3D</span>
    </div>
    <div class="top-right-tools">
      <button type="button" class="sound-btn" id="soundToggleBtn" onclick="toggleSoundFX()" title="Bật/Tắt âm thanh 3D">🔊</button>
      <div class="balance-chip">
        <span>💰</span>
        <span id="balanceDisplay">...</span>
      </div>
    </div>
  </div>

  <div class="app-wrap">
    <div class="fomo-ticker-bar">
      <span class="fomo-badge" id="fomoGameBadge">🔥 HOT</span>
      <span class="fomo-text" id="fomoTickerText">Chờ kết quả phiên để vinh danh người thắng lớn nhất...</span>
    </div>

    <div class="banner-header">
      <div class="hero-taixiu">TÀI XỈU</div>
      <div class="tet-banner-tag">🌸 CHÚC MỪNG NĂM MỚI • LÌ XÌ PHÁT TÀI 🧧</div>
      <div class="session-meta">
        <span id="roundCode">#7000001</span>
        <span class="live-pill">🟢 SERVER CHUNG LIVE</span>
      </div>
    </div>

    <!-- BẢNG CẦU TÀI XỈU -->
    <div class="tx-cau-panel">
      <div class="tx-cau-grid-wrap" id="txCauWrap">
        <div class="tx-cau-grid" id="beadTrack"></div>
      </div>
      <div class="tx-cau-stats">
        <div class="tx-cau-labels">
          <span class="lbl-tai">TÀI</span>
          <span class="lbl-xiu">XỈU</span>
        </div>
        <div class="tx-cau-bar">
          <div class="tx-cau-bar-tai" id="txTaiPct" style="width: 50%;">50%</div>
          <div class="tx-cau-bar-xiu" id="txXiuPct" style="width: 50%;">50%</div>
        </div>
      </div>
    </div>

    <!-- KHUNG BÀN CƯỢC 3D -->
    <div class="table-board" id="tableBoard">
      <canvas id="fxCanvas"></canvas>

      <div class="status-strip" id="statusStrip">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row">
        <!-- CỘT TÀI -->
        <div class="side-col tai" id="colTAI" onclick="placeDirectBet('TAI', event)">
          <div class="side-name">TÀI</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="chip-stack-badge" id="stackBadgeTAI">🪙 0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM: ĐĨA 3D + 3 XÚC XẮC LẬP PHƯƠNG 3D + BÁT NẶN TƯƠNG TÁC -->
        <div class="center-col">
          <div class="plate-arena bowl-covered" id="plateArena">
            <div class="ceramic-plate" id="ceramicPlate">
              <div class="ceramic-plate-inner">
                <!-- Xúc xắc 1 -->
                <div class="dice-slot dice-slot-1">
                  <div class="die-shadow"></div>
                  <div class="cube-3d" id="cube1"></div>
                </div>
                <!-- Xúc xắc 2 -->
                <div class="dice-slot dice-slot-2">
                  <div class="die-shadow"></div>
                  <div class="cube-3d" id="cube2"></div>
                </div>
                <!-- Xúc xắc 3 -->
                <div class="dice-slot dice-slot-3">
                  <div class="die-shadow"></div>
                  <div class="cube-3d" id="cube3"></div>
                </div>
              </div>
            </div>

            <div class="score-badge-circle" id="scoreCircleBadge">15</div>

            <div class="ceramic-bowl" id="ceramicBowl">
              <div class="bowl-base-ring">CHÚC MỪNG<br>NĂM MỚI 🧧</div>
              <div class="bowl-peek-hint" id="bowlPeekHint">KÉO NẶN BÁT</div>
            </div>
          </div>
          <div class="hub-timer-pill" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT XỈU -->
        <div class="side-col xiu" id="colXIU" onclick="placeDirectBet('XIU', event)">
          <div class="side-name">XỈU</div>
          <div class="side-pool" id="poolXIU">0</div>
          <div class="chip-stack-badge" id="stackBadgeXIU">🪙 0</div>
          <div class="side-my-bet" id="myBetXIU"></div>
          <div class="side-players"><span id="cntXIU">0</span> 👤</div>
        </div>
      </div>
    </div>

    <!-- DÃY CHIP TIỀN 3D -->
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


    // =====================================================================
    // BỘ TẠO ÂM THANH 3D WEB AUDIO API (KHÔNG CẦN FILE MP3 NGOÀI)
    // =====================================================================
    let soundEnabled = true;
    let audioCtx = null;

    function ensureAudioCtx() {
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

    function toggleSoundFX() {
      soundEnabled = !soundEnabled;
      const btn = document.getElementById("soundToggleBtn");
      if (btn) btn.textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) {
        ensureAudioCtx();
        playChipSound();
      }
    }

    function playChipSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1450, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.065);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    }

    function playDiceShakeSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const clicks = [0, 0.09, 0.19, 0.3, 0.42, 0.54];
      clicks.forEach((offset, i) => {
        const t = ctx.currentTime + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520 + (i % 3) * 140, t);
        osc.frequency.exponentialRampToValueAtTime(180, t + 0.045);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.055);
      });
    }

    function playBowlOpenSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    function playWinFanfareSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const t = ctx.currentTime + idx * 0.075;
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
    // HỆ THỐNG HẠT 3D PARTICLE & PHÁO HOA TRÊN BÀN CƯỢC (CANVAS FX)
    // =====================================================================
    const fxParticles = [];
    let fxAnimRunning = false;

    function resizeFxCanvas() {
      const canvas = document.getElementById("fxCanvas");
      const board = document.getElementById("tableBoard");
      if (!canvas || !board) return;
      const rect = board.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * (window.devicePixelRatio || 1)));
      canvas.height = Math.max(1, Math.floor(rect.height * (window.devicePixelRatio || 1)));
    }

    function spawnBurstParticles(normX, normY, count = 28, palette = ["#fde047", "#f59e0b", "#34d399", "#ffffff"]) {
      const canvas = document.getElementById("fxCanvas");
      if (!canvas) return;
      resizeFxCanvas();
      const cx = canvas.width * normX;
      const cy = canvas.height * normY;
      const dpr = window.devicePixelRatio || 1;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = (1.8 + Math.random() * 4.4) * dpr;
        fxParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2 * dpr,
          gravity: 0.12 * dpr,
          size: (2.2 + Math.random() * 3.2) * dpr,
          color: palette[i % palette.length],
          alpha: 1,
          decay: 0.018 + Math.random() * 0.014,
          spin: Math.random() * Math.PI * 2,
          vSpin: (Math.random() - 0.5) * 0.25
        });
      }
      if (!fxAnimRunning) {
        fxAnimRunning = true;
        requestAnimationFrame(stepFxCanvas);
      }
    }

    function stepFxCanvas() {
      const canvas = document.getElementById("fxCanvas");
      if (!canvas) {
        fxAnimRunning = false;
        return;
      }
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.spin += p.vSpin;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          fxParticles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.72);
        ctx.restore();
      }

      if (fxParticles.length > 0) {
        requestAnimationFrame(stepFxCanvas);
      } else {
        fxAnimRunning = false;
      }
    }

    function animateFlyingChip(side, chipLabel, clickEvent) {
      const targetEl = document.getElementById(side === "TAI" ? "colTAI" : "colXIU");
      const activeChipEl = document.querySelector(".chip-btn.active") || document.getElementById("chipRow");
      if (!targetEl || !activeChipEl) return;

      const startRect = activeChipEl.getBoundingClientRect();
      const endRect = targetEl.getBoundingClientRect();

      const startX = startRect.left + startRect.width / 2;
      const startY = startRect.top + startRect.height / 2;
      const endX = (clickEvent && clickEvent.clientX) ? clickEvent.clientX : (endRect.left + endRect.width / 2);
      const endY = (clickEvent && clickEvent.clientY) ? clickEvent.clientY : (endRect.top + endRect.height / 2);

      const chip = document.createElement("div");
      chip.className = "flying-chip";
      chip.textContent = chipLabel;
      chip.style.left = startX + "px";
      chip.style.top = startY + "px";
      chip.style.transform = "translate(-50%, -50%) scale(0.85)";
      document.body.appendChild(chip);

      requestAnimationFrame(() => {
        const dx = endX - startX;
        const dy = endY - startY;
        chip.style.transform = \`translate(calc(-50% + \${dx}px), calc(-50% + \${dy}px)) scale(1.08) rotate(18deg)\`;
        chip.style.opacity = "0.15";
      });

      setTimeout(() => {
        if (chip.parentNode) chip.parentNode.removeChild(chip);
      }, 440);
    }

    // =====================================================================
    // DỰNG KHỐI XÚC XẮC LẬP PHƯƠNG 3D 6 MẶT & XOAY ĐÚNG MẶT KẾT QUẢ
    // =====================================================================
    const PIP_PATTERNS = {
      1: [0,0,0, 0,1,0, 0,0,0],
      2: [1,0,0, 0,0,0, 0,0,1],
      3: [1,0,0, 0,1,0, 0,0,1],
      4: [1,0,1, 0,0,0, 1,0,1],
      5: [1,0,1, 0,1,0, 1,0,1],
      6: [1,0,1, 1,0,1, 1,0,1]
    };

    const FACE_ROTATIONS = {
      1: { rx: 0, ry: 0 },
      6: { rx: 0, ry: 180 },
      2: { rx: 0, ry: -90 },
      5: { rx: 0, ry: 90 },
      3: { rx: -90, ry: 0 },
      4: { rx: 90, ry: 0 }
    };

    function buildCubeFacesHtml() {
      const cores = \`<div class="cube-core-x"></div><div class="cube-core-y"></div><div class="cube-core-z"></div>\`;
      return cores + [1, 2, 3, 4, 5, 6].map(faceVal => {
        const pat = PIP_PATTERNS[faceVal];
        const isRed = faceVal === 1 || faceVal === 4;
        const pipsHtml = pat.map(p =>
          p ? \`<span class="pip \${isRed ? "red" : ""}"></span>\` : \`<span class="pip empty"></span>\`
        ).join("");
        return \`<div class="cube-face f\${faceVal}">\${pipsHtml}</div>\`;
      }).join("");
    }

    function init3DCubes() {
      ["cube1", "cube2", "cube3"].forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) {
          el.innerHTML = buildCubeFacesHtml();
          setCubeValue(id, [4, 5, 6][idx], idx);
        }
      });
    }

    function setCubeValue(id, val, indexOffset = 0) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("rolling");
      const rot = FACE_ROTATIONS[val] || FACE_ROTATIONS[1];
      const zAngles = [-10, 12, -14];
      const rz = zAngles[indexOffset % zAngles.length];
      const tiltX = rot.rx - 14;
      const tiltY = rot.ry + (indexOffset === 1 ? 16 : -14);
      el.style.transform = \`rotateZ(\${rz}deg) rotateX(\${tiltX}deg) rotateY(\${tiltY}deg)\`;
    }

    function setAllCubesRolling(isRolling) {
      ["cube1", "cube2", "cube3"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (isRolling) {
          el.classList.add("rolling");
        } else {
          el.classList.remove("rolling");
        }
      });
    }

    // =====================================================================
    // TƯƠNG TÁC KÉO NẶN BÁT 3D BẰNG NGÓN TAY / CHUỘT
    // =====================================================================
    let bowlManuallyOpened = false;
    let isDraggingBowl = false;
    let dragStartX = 0;
    let dragStartY = 0;

    function initBowlDragInteraction() {
      const bowl = document.getElementById("ceramicBowl");
      if (!bowl) return;

      const onStart = (clientX, clientY) => {
        if (!serverState || serverState.phase !== "RESULT") return;
        if (bowlManuallyOpened || bowl.classList.contains("opened")) return;
        isDraggingBowl = true;
        dragStartX = clientX;
        dragStartY = clientY;
        bowl.classList.add("dragging");
      };

      const onMove = (clientX, clientY) => {
        if (!isDraggingBowl) return;
        if (resultRevealTimer) {
          clearTimeout(resultRevealTimer);
          resultRevealTimer = null;
        }
        const dx = clientX - dragStartX;
        const dy = clientY - dragStartY;
        const dist = Math.hypot(dx, dy);
        const rot = Math.max(-28, Math.min(28, dx * 0.22));
        const arenaEl = document.getElementById("plateArena");
        if (arenaEl && dist > 6) arenaEl.classList.remove("bowl-covered");
        bowl.style.transform = \`translate3d(\${dx}px, \${dy}px, 0) rotateZ(\${rot}deg) scale(1.03)\`;

        if (dist >= 108) {
          isDraggingBowl = false;
          bowl.classList.remove("dragging");
          revealBowlNow(true);
        }
      };

      const onEnd = (clientX, clientY) => {
        if (!isDraggingBowl) return;
        isDraggingBowl = false;
        bowl.classList.remove("dragging");
        const dist = Math.hypot(clientX - dragStartX, clientY - dragStartY);
        if (dist < 8) {
          revealBowlNow(true);
        } else if (dist >= 95) {
          revealBowlNow(true);
        } else {
          bowl.style.transform = "translate3d(0, 0, 0) rotateZ(0deg) scale(1)";
          setTimeout(() => {
            const arenaEl = document.getElementById("plateArena");
            if (arenaEl && !bowlManuallyOpened && !isDraggingBowl) {
              arenaEl.classList.add("bowl-covered");
            }
          }, 480);
          if (!resultRevealTimer && !bowlManuallyOpened) {
            resultRevealTimer = setTimeout(() => {
              if (!isDraggingBowl) revealBowlNow(false);
            }, 4000);
          }
        }
      };

      bowl.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        bowl.setPointerCapture(e.pointerId);
        onStart(e.clientX, e.clientY);
      });
      bowl.addEventListener("pointermove", (e) => {
        if (!isDraggingBowl) return;
        onMove(e.clientX, e.clientY);
      });
      bowl.addEventListener("pointerup", (e) => {
        onEnd(e.clientX, e.clientY);
      });
      bowl.addEventListener("pointercancel", () => {
        isDraggingBowl = false;
        bowl.classList.remove("dragging");
      });
    }

    function revealBowlNow(fromUserAction = false) {
      const bowl = document.getElementById("ceramicBowl");
      const arena = document.getElementById("plateArena");
      const scoreCircle = document.getElementById("scoreCircleBadge");
      const plate = document.getElementById("ceramicPlate");
      if (!bowl) return;

      const wasClosed = !bowl.classList.contains("opened");
      bowlManuallyOpened = true;
      if (arena) arena.classList.remove("bowl-covered");
      bowl.classList.remove("can-peek");
      bowl.style.transform = "";
      bowl.classList.add("opened");

      if (wasClosed) {
        playBowlOpenSound();
        if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("medium");
      }

      if (serverState && Array.isArray(serverState.dice)) {
        const [a, b, c] = serverState.dice;
        const sum = a + b + c;
        if (scoreCircle) {
          scoreCircle.textContent = String(sum);
          scoreCircle.classList.add("visible");
        }
        const winSide = sum >= 11 ? "TAI" : "XIU";
        document.getElementById("colTAI").classList.toggle("winner-flash", winSide === "TAI");
        document.getElementById("colXIU").classList.toggle("winner-flash", winSide === "XIU");
        if (plate) plate.classList.add("win-glow");

        if (wasClosed) {
          spawnBurstParticles(winSide === "TAI" ? 0.2 : 0.8, 0.5, 24, ["#fde047", "#f59e0b", "#ffffff"]);
        }
      }
    }

    // =====================================================================
    // KẾT NỐI TELEGRAM & ĐỒNG BỘ SERVER REAL-TIME
    // =====================================================================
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

    let selectedChip = 10000;
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let resultRevealTimer = null;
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

    let lastRenderedHistoryKey = "";
    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      if (!track) return;
      const fallback = [1,0,0,0,1,1,0,1,0,0,0,1,1,1,0,1,1,0,1,0,0,0,1,1,1,0,1,0,0,1,1,1,1,0,0,1,1,0,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,0,1,0,1,1,0,0,0,1,1,0,1,0,1,1,0,1,0,0,1,1,0,1];
      const rawList = Array.isArray(history) && history.length ? history : fallback;
      const histKey = rawList.join("");
      if (histKey === lastRenderedHistoryKey && track.children.length > 0) return;
      lastRenderedHistoryKey = histKey;
      const items = rawList.map(v => ({
        isTai: Number(v) === 1,
        label: Number(v) === 1 ? "T" : "X"
      }));

      const taiTotal = items.filter(x => x.isTai).length;
      const total = items.length || 1;
      const taiPct = Math.round((taiTotal / total) * 100);
      const xiuPct = 100 - taiPct;
      const taiEl = document.getElementById("txTaiPct");
      const xiuEl = document.getElementById("txXiuPct");
      if (taiEl) {
        taiEl.style.width = taiPct + "%";
        taiEl.textContent = taiPct + "%";
      }
      if (xiuEl) {
        xiuEl.style.width = xiuPct + "%";
        xiuEl.textContent = xiuPct + "%";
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
        } else if (info.isTai === lastSide) {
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
        lastSide = info.isTai;
      });

      const wrapEl = document.getElementById("txCauWrap");
      const wrapW = wrapEl && wrapEl.clientWidth ? wrapEl.clientWidth : 284;
      const visibleCols = Math.max(24, Math.floor((wrapW - 3) / 10.5));
      if (grid.length > visibleCols) {
        grid.splice(0, grid.length - visibleCols);
      }
      while (grid.length < visibleCols) {
        grid.push(new Array(ROWS).fill(null));
      }

      let html = "";
      for (let c = 0; c < grid.length; c++) {
        for (let r = 0; r < ROWS; r++) {
          const cell = grid[c][r];
          if (cell) {
            const cls = cell.isTai ? "tai" : "xiu";
            const lastCls = cell.isLast ? " latest" : "";
            html += \`<div class="tx-cau-cell"><span class="tx-cau-bead \${cls}\${lastCls}">\${cell.label}</span></div>\`;
          } else {
            html += \`<div class="tx-cau-cell"></div>\`;
          }
        }
      }
      track.innerHTML = html;
      const wrap = document.getElementById("txCauWrap");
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

    function selectChipAmount(chipVal) {
      selectedChip = chipVal;
      playChipSound();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    async function placeDirectBet(side, clickEvent) {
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

      playChipSound();
      animateFlyingChip(side, getChipShortLabel(chosenChip), clickEvent);

      const prevSnapshot = {
        balance: curBal,
        myBetTAI: Number(serverState.myBetTAI || 0),
        myBetXIU: Number(serverState.myBetXIU || 0),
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
      } else {
        if (serverState.myBetXIU === 0) serverState.cntXIU += 1;
        serverState.myBetXIU += estAmount;
        serverState.poolXIU += estAmount;
      }

      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      setToast(\`✅ Cược \${side === "TAI" ? "TÀI" : "XỈU"} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      isSubmitting = true;
      try {
        const res = await fetch("/api/taixiu/bet", {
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
        } else if (pendingBetsCount <= 1 && data.state) {
          const clk = computeMonotonicClock();
          data.state.roundId = clk.roundId;
          data.state.elapsedInRound = clk.elapsed;
          data.state.phase = clk.phase;
          data.state.timeLeft = clk.timeLeft;
          data.state.canBet = clk.canBet;
          serverState = data.state;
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
      setAllCubesRolling(true);
      playDiceShakeSound();
      setTimeout(() => {
        setAllCubesRolling(false);
      }, 720);
    }

    function updateUI() {
      if (!serverState) return;

      if (Array.isArray(serverState.serverTopWinners) && serverState.serverTopWinners.length) {
        const myName = getMyDisplayName();
        const mergedMap = new Map();
        serverState.serverTopWinners.forEach(item => {
          if (item && item.name) mergedMap.set(item.name, Number(item.amount || 0));
        });
        if (myTotalWonAmount > 0) {
          mergedMap.set(myName, (mergedMap.get(myName) || 0) + myTotalWonAmount);
        }
        topWinners = Array.from(mergedMap.entries()).map(([name, amount]) => ({ name, amount }));
        renderTopWinners();
      }
      if (Array.isArray(serverState.globalBigWins) && serverState.globalBigWins.length) {
        syncCrossGameBigWinsFromServer(serverState.globalBigWins);
      }

      document.getElementById("roundCode").textContent = \`#\${serverState.roundId}\`;
      document.getElementById("poolTAI").textContent = fmtNum(serverState.poolTAI);
      document.getElementById("poolXIU").textContent = fmtNum(serverState.poolXIU);
      document.getElementById("cntTAI").textContent = serverState.cntTAI;
      document.getElementById("cntXIU").textContent = serverState.cntXIU;

      const myTAI = serverState.myBetTAI || 0;
      const myXIU = serverState.myBetXIU || 0;
      document.getElementById("myBetTAI").textContent = myTAI > 0 ? \`Cược: \${fmtCompactWin(myTAI)}\` : "";
      document.getElementById("myBetXIU").textContent = myXIU > 0 ? \`Cược: \${fmtCompactWin(myXIU)}\` : "";

      const stackTAI = document.getElementById("stackBadgeTAI");
      const stackXIU = document.getElementById("stackBadgeXIU");
      if (stackTAI) {
        stackTAI.classList.toggle("show", myTAI > 0);
        if (myTAI > 0) stackTAI.textContent = \`🪙 \${fmtCompactWin(myTAI)}\`;
      }
      if (stackXIU) {
        stackXIU.classList.toggle("show", myXIU > 0);
        if (myXIU > 0) stackXIU.textContent = \`🪙 \${fmtCompactWin(myXIU)}\`;
      }

      document.getElementById("colTAI").classList.toggle("selected", myTAI > 0);
      document.getElementById("colXIU").classList.toggle("selected", myXIU > 0);

      const badge = document.getElementById("hubTimerBadge");
      const statusEl = document.getElementById("statusStrip");
      const bowl = document.getElementById("ceramicBowl");
      const scoreCircle = document.getElementById("scoreCircleBadge");
      const plate = document.getElementById("ceramicPlate");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        bowlManuallyOpened = false;
        if (resultRevealTimer) {
          clearTimeout(resultRevealTimer);
          resultRevealTimer = null;
        }
        const arena = document.getElementById("plateArena");
        if (arena) arena.classList.add("bowl-covered");
        bowl.classList.remove("opened", "can-peek");
        bowl.style.transform = "";
        scoreCircle.classList.remove("visible");
        if (plate) plate.classList.remove("win-glow");
        document.getElementById("colTAI").classList.remove("winner-flash");
        document.getElementById("colXIU").classList.remove("winner-flash");
        setToast("");
        if (serverState.phase === "BETTING") {
          triggerSingleBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        const arena = document.getElementById("plateArena");
        if (arena) arena.classList.add("bowl-covered");
        bowl.classList.remove("opened", "can-peek");
        scoreCircle.classList.remove("visible");
        if (plate) plate.classList.remove("win-glow");
        document.getElementById("colTAI").classList.remove("winner-flash");
        document.getElementById("colXIU").classList.remove("winner-flash");

        if (serverState.elapsedInRound < 6) {
          statusEl.classList.remove("hidden", "urgent");
          statusEl.textContent = "🎲 BẮT ĐẦU CƯỢC";
        } else if (!serverState.canBet) {
          statusEl.classList.remove("hidden");
          statusEl.classList.add("urgent");
          statusEl.textContent = "⛔ NGỪNG NHẬN CƯỢC";
        } else {
          statusEl.classList.add("hidden");
          statusEl.classList.remove("urgent");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;
        badge.classList.toggle("danger", serverState.timeLeft <= 5);
      } else {
        statusEl.classList.add("hidden");
        statusEl.classList.remove("urgent");
        badge.classList.remove("danger");

        if (serverState.dice) {
          const [a, b, c] = serverState.dice;
          setCubeValue("cube1", a, 0);
          setCubeValue("cube2", b, 1);
          setCubeValue("cube3", c, 2);

          if (!bowlManuallyOpened) {
            bowl.classList.add("can-peek");
            if (!resultRevealTimer && !isDraggingBowl) {
              resultRevealTimer = setTimeout(() => {
                if (!isDraggingBowl) revealBowlNow(false);
              }, 5500);
            }
          } else {
            revealBowlNow(false);
          }
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;

        if (serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            if (!isDraggingBowl) revealBowlNow(false);
            setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
            playWinFanfareSound();
            spawnBurstParticles(0.5, 0.42, 46, ["#fde047", "#f59e0b", "#34d399", "#38bdf8", "#ffffff"]);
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

    // =====================================================================
    // ĐỒNG HỒ ĐƠN ĐIỆU CHỐNG NHẢY LUNG TUNG (MONOTONIC SYNCED CLOCK)
    // =====================================================================
    let syncSeq = 0;
    let serverTimeOffsetMs = 0;
    let hasCalibratedClock = false;
    let isSyncingNow = false;
    let lastMonotonicRound = -1;
    let lastMonotonicPhase = "";
    let lastMonotonicTimeLeft = 999;

    function computeMonotonicClock() {
      const estServerMs = Date.now() + serverTimeOffsetMs;
      const estServerSec = Math.floor(estServerMs / 1000);
      const roundId = 7000000 + Math.floor(estServerSec / 40);
      const elapsed = estServerSec % 40;
      const isBetting = elapsed < 30;
      const phase = isBetting ? "BETTING" : "RESULT";
      let timeLeft = isBetting ? (30 - elapsed) : (40 - elapsed);

      // Chống nhảy ngược số giây trong cùng 1 phiên & 1 pha
      if (roundId === lastMonotonicRound && phase === lastMonotonicPhase) {
        if (timeLeft > lastMonotonicTimeLeft) {
          timeLeft = lastMonotonicTimeLeft;
        }
      } else {
        lastMonotonicRound = roundId;
        lastMonotonicPhase = phase;
      }
      lastMonotonicTimeLeft = timeLeft;

      const canBet = isBetting && timeLeft > 5;
      return { roundId, elapsed, phase, timeLeft, canBet };
    }

    async function syncServerState(force = false) {
      if (isSubmitting && !force) return;
      if (isSyncingNow && !force) return;
      isSyncingNow = true;
      const mySeq = ++syncSeq;
      const reqStart = Date.now();
      try {
        const res = await fetch("/api/taixiu/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveTelegramUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (mySeq !== syncSeq || (isSubmitting && !force)) return;
        if (data.ok && data.state) {
          const reqEnd = Date.now();
          const rtt = reqEnd - reqStart;
          if (typeof data.state.serverNow === "number" && rtt < 2500) {
            const measuredOffset = (data.state.serverNow + Math.floor(rtt / 2)) - reqEnd;
            if (!hasCalibratedClock) {
              serverTimeOffsetMs = measuredOffset;
              hasCalibratedClock = true;
            } else {
              const drift = measuredOffset - serverTimeOffsetMs;
              // Khóa đồng hồ ổn định: chỉ hiệu chỉnh nếu lệch thực sự lớn hơn 2000ms để số giây không bao giờ nhảy giật
              if (Math.abs(drift) > 2000) {
                serverTimeOffsetMs += Math.round(drift * 0.25);
              }
            }
          }
          const incoming = data.state;
          const clk = computeMonotonicClock();
          incoming.roundId = clk.roundId;
          incoming.elapsedInRound = clk.elapsed;
          incoming.phase = clk.phase;
          incoming.timeLeft = clk.timeLeft;
          incoming.canBet = clk.canBet;
          // Chỉ giữ Math.max khi đang trong cùng 1 phiên VÀ còn lệnh cược đang gửi (pendingBetsCount > 0)
          // Tránh việc dữ liệu tiền cược/pool của phiên cũ bị kẹt lại sang phiên mới
          const isSameRound = Boolean(serverState && serverState.roundId === incoming.roundId);
          if (isSameRound && incoming.phase === "BETTING") {
            incoming.poolTAI = Math.max(Number(serverState.poolTAI || 0), Number(incoming.poolTAI || 0));
            incoming.poolXIU = Math.max(Number(serverState.poolXIU || 0), Number(incoming.poolXIU || 0));
            incoming.cntTAI = Math.max(Number(serverState.cntTAI || 0), Number(incoming.cntTAI || 0));
            incoming.cntXIU = Math.max(Number(serverState.cntXIU || 0), Number(incoming.cntXIU || 0));
            if (pendingBetsCount > 0) {
              incoming.myBetTAI = Math.max(Number(serverState.myBetTAI || 0), Number(incoming.myBetTAI || 0));
              incoming.myBetXIU = Math.max(Number(serverState.myBetXIU || 0), Number(incoming.myBetXIU || 0));
            }
          }
          serverState = incoming;
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState) return;
      const clk = computeMonotonicClock();

      const isNewRound = serverState.roundId !== clk.roundId;
      if (
        isNewRound ||
        serverState.phase !== clk.phase ||
        serverState.timeLeft !== clk.timeLeft ||
        serverState.canBet !== clk.canBet
      ) {
        if (isNewRound) {
          serverState.myBetTAI = 0;
          serverState.myBetXIU = 0;
          serverState.poolTAI = 0;
          serverState.poolXIU = 0;
          serverState.cntTAI = 0;
          serverState.cntXIU = 0;
          serverState.settlement = null;
          serverState.dice = null;
          lastSettledRound = -1;
          pendingBetsCount = 0;
          isSubmitting = false;
        }
        serverState.roundId = clk.roundId;
        serverState.elapsedInRound = clk.elapsed;
        serverState.phase = clk.phase;
        serverState.timeLeft = clk.timeLeft;
        serverState.canBet = clk.canBet;
        updateUI();
      }
    }

    // =====================================================================
    // CHAT LIVE & BẢNG XẾP HẠNG TOP THẮNG
    // =====================================================================
    const BOT_PROFILES = [
      { name: "Tay666668", bank: 48500000, style: "high" },
      { name: "tayphu500k", bank: 45600000, style: "high" },
      { name: "lungmat5885", bank: 42700000, style: "mid" },
      { name: "hoai0171286", bank: 39800000, style: "high" },
      { name: "haixin2chuc", bank: 36900000, style: "mid" },
      { name: "Anhminhbao1", bank: 34000000, style: "high" },
      { name: "traihn1991", bank: 31100000, style: "mid" },
      { name: "baolamMamam", bank: 28200000, style: "low" },
      { name: "choxincaitetton", bank: 25300000, style: "mid" },
      { name: "the-ky", bank: 22400000, style: "high" },
      { name: "linhgl021", bank: 19500000, style: "mid" },
      { name: "vtdaivip", bank: 18200000, style: "high" },
      { name: "Bomalkam", bank: 16800000, style: "mid" },
      { name: "KhongMinh369", bank: 15400000, style: "high" },
      { name: "ggggghhvgvvv", bank: 14100000, style: "low" },
      { name: "Bulonnghena", bank: 13200000, style: "mid" },
      { name: "chinecon1234999", bank: 12500000, style: "mid" },
      { name: "thichconcugicu", bank: 11800000, style: "low" },
      { name: "gamelol2024", bank: 11100000, style: "mid" },
      { name: "cmbohup", bank: 10500000, style: "high" },
      { name: "6368locss", bank: 9900000, style: "mid" },
      { name: "minhquan88", bank: 9400000, style: "mid" },
      { name: "datvip99", bank: 8900000, style: "high" },
      { name: "tuanae123", bank: 8400000, style: "low" },
      { name: "hungpro79", bank: 8000000, style: "mid" },
      { name: "namtayto", bank: 7600000, style: "high" },
      { name: "kietsoicau", bank: 7200000, style: "mid" },
      { name: "longbep68", bank: 6850000, style: "mid" },
      { name: "phongallin", bank: 6500000, style: "high" },
      { name: "duy9x_hn", bank: 6200000, style: "low" },
      { name: "hoangtucaukeo", bank: 5900000, style: "mid" },
      { name: "thangbacty", bank: 5600000, style: "high" },
      { name: "thanhvinh88", bank: 5350000, style: "mid" },
      { name: "quocbao79", bank: 5100000, style: "mid" },
      { name: "trungkiencau", bank: 4850000, style: "low" },
      { name: "hieudepzai99", bank: 4600000, style: "mid" },
      { name: "cuongvip68", bank: 4400000, style: "high" },
      { name: "phucan86", bank: 4200000, style: "mid" },
      { name: "sonlam92", bank: 4000000, style: "low" },
      { name: "tuananh_sg", bank: 3850000, style: "mid" },
      { name: "minhduc_hn", bank: 3700000, style: "mid" },
      { name: "haiyen95", bank: 3550000, style: "low" },
      { name: "ngocanh_vip", bank: 3400000, style: "high" },
      { name: "khangpro88", bank: 3250000, style: "mid" },
      { name: "datpham79", bank: 3100000, style: "mid" },
      { name: "vuonggia68", bank: 2980000, style: "high" },
      { name: "binhgold99", bank: 2850000, style: "mid" },
      { name: "tinhtam86", bank: 2720000, style: "low" },
      { name: "locphat6868", bank: 2600000, style: "mid" },
      { name: "thanhtung90", bank: 2480000, style: "mid" },
      { name: "hoangnam_dn", bank: 2360000, style: "low" },
      { name: "quanghuy89", bank: 2250000, style: "mid" },
      { name: "minhtri_vip", bank: 2150000, style: "high" },
      { name: "ducthanh77", bank: 2050000, style: "mid" },
      { name: "baolong999", bank: 1960000, style: "high" },
      { name: "anhkhoa88", bank: 1870000, style: "mid" },
      { name: "tuanminh68", bank: 1780000, style: "low" },
      { name: "huyhoang79", bank: 1700000, style: "mid" },
      { name: "namkhanh95", bank: 1620000, style: "low" },
      { name: "giahan_xinh", bank: 1550000, style: "low" },
      { name: "linhchi98", bank: 1480000, style: "mid" },
      { name: "thuyduong96", bank: 1410000, style: "low" },
      { name: "phuongthao_vip", bank: 1350000, style: "mid" },
      { name: "minhngoc88", bank: 1290000, style: "mid" },
      { name: "trucquynh94", bank: 1230000, style: "low" },
      { name: "hoanganh_pro", bank: 1180000, style: "high" },
      { name: "kiencang99", bank: 1130000, style: "mid" },
      { name: "dungbui86", bank: 1080000, style: "low" },
      { name: "lamtruong79", bank: 1030000, style: "mid" },
      { name: "vietanh91", bank: 980000, style: "mid" },
      { name: "thienan68", bank: 940000, style: "low" },
      { name: "phatloc888", bank: 900000, style: "high" },
      { name: "daigiabaclieu", bank: 860000, style: "high" },
      { name: "thantai7979", bank: 820000, style: "high" },
      { name: "onghoangcau", bank: 780000, style: "mid" },
      { name: "sieuquay99", bank: 750000, style: "mid" },
      { name: "bacthaysoicau", bank: 720000, style: "mid" },
      { name: "vuaallin88", bank: 690000, style: "high" },
      { name: "chienthan68", bank: 660000, style: "mid" },
      { name: "caothu9x", bank: 630000, style: "low" },
      { name: "sattrung88", bank: 600000, style: "mid" },
      { name: "hoangkim99", bank: 575000, style: "high" },
      { name: "kimcuong68", bank: 550000, style: "mid" },
      { name: "bachkim79", bank: 525000, style: "mid" },
      { name: "ngocrong88", bank: 500000, style: "low" },
      { name: "rongvang999", bank: 480000, style: "high" },
      { name: "hoduong68", bank: 460000, style: "mid" },
      { name: "macao_vip", bank: 440000, style: "high" },
      { name: "lasvegas88", bank: 420000, style: "high" },
      { name: "hongkong79", bank: 400000, style: "mid" },
      { name: "saigon_night", bank: 380000, style: "low" },
      { name: "hanoi_pho", bank: 365000, style: "low" },
      { name: "danang_boy", bank: 350000, style: "mid" },
      { name: "haiphong_vip", bank: 335000, style: "high" },
      { name: "cantho68", bank: 320000, style: "low" },
      { name: "binhduong99", bank: 305000, style: "mid" },
      { name: "dongnai79", bank: 290000, style: "low" },
      { name: "vungtau88", bank: 275000, style: "mid" },
      { name: "nhatrang68", bank: 260000, style: "low" },
      { name: "dalat_chill", bank: 250000, style: "low" }
    ];
    const BOT_USERNAMES = BOT_PROFILES.map(b => b.name);

    let lastChatRoundAnnounced = -1;
    let myTotalWonAmount = 0;
    let debateState = null;

    function getTopWinnerNamesSet() {
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      return new Set(sorted.map(w => w.name));
    }

    function pickRandomUser(excludeName = "") {
      const topSet = getTopWinnerNamesSet();
      const pool = BOT_USERNAMES.filter(u => u !== excludeName && !topSet.has(u));
      const finalPool = pool.length ? pool : BOT_USERNAMES.filter(u => u !== excludeName);
      return finalPool[Math.floor(Math.random() * finalPool.length)];
    }

    let lastAnnouncedTopSessionRound = -1;
    let crossGameTickerQueue = [];
    let crossGameTickerCursor = 0;
    let crossGameTickerTimer = null;
    let lastShownBigWinId = "";

    function getBigWinUserLabel(item) {
      return (item && (item.user || item.name)) || "Người chơi";
    }

    function renderCrossGameTickerItem(item) {
      if (!item || !Number(item.amount || 0)) return;
      const el = document.getElementById("fomoTickerText");
      const badgeEl = document.getElementById("fomoGameBadge");
      if (!el) return;
      const userName = getBigWinUserLabel(item);
      const amtStr = Number(item.amount || 0).toLocaleString("vi-VN") + "đ";
      const gTag = item.gameLabel || (item.game === "XOCDIA" ? "XÓC ĐĨA" : (item.game === "LONGHO" ? "LONG HỔ" : "TÀI XỈU"));
      const line = \`\${userName} thắng lớn +\${amtStr}\`;
      if (badgeEl) {
        badgeEl.textContent = item.game === "XOCDIA" ? "🪙 XÓC ĐĨA" : (item.game === "LONGHO" ? "🐉 LONG HỔ" : "🎲 TÀI XỈU");
      }
      if (el.textContent === line) return;
      el.style.opacity = "0.35";
      setTimeout(() => {
        el.textContent = line;
        el.style.opacity = "1";
      }, 150);
    }

    function syncCrossGameBigWinsFromServer(list) {
      if (!Array.isArray(list) || !list.length) return;
      const normalized = list.slice(0, 12).map((it, idx) => ({
        ...it,
        id: it.id || \`\${it.game || "TAIXIU"}_\${it.roundId || idx}_\${getBigWinUserLabel(it)}\`,
        user: getBigWinUserLabel(it)
      }));
      crossGameTickerQueue = normalized;
      if (normalized[0] && normalized[0].id && normalized[0].id !== lastShownBigWinId) {
        lastShownBigWinId = normalized[0].id;
        crossGameTickerCursor = 0;
        renderCrossGameTickerItem(normalized[0]);
      } else if (!crossGameTickerQueue[crossGameTickerCursor]) {
        crossGameTickerCursor = 0;
        renderCrossGameTickerItem(normalized[0]);
      }
      if (!crossGameTickerTimer) {
        crossGameTickerTimer = setInterval(() => {
          if (!crossGameTickerQueue.length) return;
          crossGameTickerCursor = (crossGameTickerCursor + 1) % crossGameTickerQueue.length;
          renderCrossGameTickerItem(crossGameTickerQueue[crossGameTickerCursor]);
        }, 3200);
      }
    }

    function announceSessionTopWinner(roundId, name, sideText, amountVal, extraTag = "") {
      if (lastAnnouncedTopSessionRound === roundId) return;
      lastAnnouncedTopSessionRound = roundId;
      const amtNum = Number(amountVal || 0);
      const newItem = {
        id: \`TAIXIU_\${roundId}_\${name}\`,
        game: "TAIXIU",
        gameLabel: "TÀI XỈU",
        roundId,
        user: name,
        name,
        amount: amtNum,
        ts: Date.now()
      };
      crossGameTickerQueue = [
        newItem,
        ...crossGameTickerQueue.filter(x => !(x.game === "TAIXIU" && x.roundId === roundId))
      ].slice(0, 12);
      crossGameTickerCursor = 0;
      lastShownBigWinId = newItem.id;
      renderCrossGameTickerItem(newItem);

      if (amtNum >= 1000000) {
        fetch("/api/global-big-wins", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "publish", entry: newItem })
        }).then(r => r.json()).then(d => {
          if (d && d.ok && Array.isArray(d.bigWins) && d.bigWins.length) {
            syncCrossGameBigWinsFromServer(d.bigWins);
          }
        }).catch(() => {});
      }
    }

    function analyzeBeadPattern(history) {
      const h = Array.isArray(history) && history.length ? history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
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
        return { type: "1-1", side: last === 1 ? "X" : "T", streak: 1, desc: "cầu 1-1" };
      }
      if (tail6 === "100111" || tail6 === "011000") {
        return { type: "1-2-3", side: last === 1 ? "T" : "X", streak: 3, desc: "cầu 1-2-3" };
      }
      if (tail4 === "1100" || tail4 === "0011") {
        return { type: "2-2", side: last === 1 ? "T" : "X", streak: 2, desc: "cầu 2-2" };
      }
      return { type: "MIX", side: Math.random() < 0.5 ? "T" : "X", streak, desc: "cầu 1-2-1" };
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
      if (CHAT_HISTORY_QUEUE.length > 80) CHAT_HISTORY_QUEUE.shift();
    }

    function pickOne(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function buildDynamicNaturalChat() {
      const h = serverState && serverState.history ? serverState.history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      const pat = analyzeBeadPattern(h);
      const isResultPhase = serverState && serverState.phase === "RESULT" && Array.isArray(serverState.dice);

      const s = Math.random() < 0.56 ? pat.side.toLowerCase() : pickOne(["t", "x"]);
      const opp = s === "t" ? "x" : "t";
      const sWord = s === "t" ? pickOne(["t", "tài"]) : pickOne(["x", "xỉu"]);
      const amt = pickOne(["10k", "20k", "50k", "100k", "200k", "300k", "500k", "1m", "allin"]);
      const verbBet = pickOne(["vã", "múc", "theo", "vào", "đập", "chốt", "quất", "nhồi", "lót"]);
      const tailTag = pickOne(["", " ae", " ae ơi", " r", " nhé", " xem sao", " thử vận", " cho ấm", " nhẹ nhàng"]);
      const emotion = pickOne(["vl", "vcl", "kìa", "thật sự", "ngọt", "căng đét", "nét", "phê"]);

      if (isResultPhase) {
        const [d1, d2, d3] = serverState.dice;
        const sum = d1 + d2 + d3;
        const combo = \`\${d1}\${d2}\${d3}\`;
        const winS = sum >= 11 ? "t" : "x";
        const loseS = sum >= 11 ? "x" : "t";
        const winWord = sum >= 11 ? pickOne(["t", "tài"]) : pickOne(["x", "xỉu"]);

        if ((d1 === 1 && d2 === 1 && d3 === 1) || (d1 === 6 && d2 === 6 && d3 === 6)) {
          return pickOne([
            \`nổ bão \${combo} \${winWord} x3 \${emotion}\`,
            \`húp bão \${winS}\${combo} ấm \${amt}\`,
            \`ra \${combo} thật kìa x3 tiền\`
          ]);
        }

        const resultMakers = [
          () => \`húp \${winS}\${sum} \${emotion}\`,
          () => \`ăn \${winS} \${amt} ngọt nước\`,
          () => \`\${combo} \${winWord} \${sum} nét\`,
          () => \`ra \${combo} \${winS}\${sum} r\`,
          () => \`gãy \${loseS} \${amt} cay vl\`,
          () => \`vừa bẻ sang \${winS} kịp lúc\`,
          () => \`nặn \${d1}\${d2} tưởng toang may ra \${d3}\`,
          () => \`thông \${winS} r ae ơi\`,
          () => \`gỡ dc tay \${winS}\${sum} mừng rớt nc mắt\`,
          () => \`đúng nhịp cầu \${winS}\${sum} luôn\`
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

      if (debateState && debateState.step === 1) {
        const { userA: prevUser, sideA } = debateState;
        debateState = null;
        const userB = pickRandomUser(prevUser);
        const oppS = sideA === "T" ? "x" : "t";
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
      if (!chosen) chosen = buildDynamicNaturalChat();
      recordChatHistory(chosen);

      if (Math.random() < 0.12 && serverState && serverState.phase === "BETTING") {
        debateState = {
          userA,
          sideA: chosen.includes("x") && !chosen.includes("t") ? "X" : "T",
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
        setTimeout(() => input.removeAttribute("readonly"), 60);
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

      const lower = val.toLowerCase();
      if (lower.includes("tài") || lower.includes("xỉu") || lower.startsWith("t") || lower.startsWith("x") || lower.includes("cầu")) {
        setTimeout(() => {
          const responder = pickRandomUser(myName);
          const isMentionTai = lower.includes("tài") || /^t(\s|\d|$)/.test(lower);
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

    // Khởi tạo bảng xếp hạng đầy đủ 100 con bot ảo (để bot bất kỳ thắng lớn đều có thể leo Top Thắng)
    let topWinners = BOT_PROFILES.map((b) => ({
      name: b.name,
      amount: b.bank
    }));

    // Bot tự động đặt cược mỗi phiên (từ 100 bot ảo) và leo Top Thắng khi trúng cửa
    let activeRoundBotBets = {
      roundId: -1,
      bettedBots: new Set(),
      bets: [] // { name, side, amount }
    };

    function simulateBotPlayTick() {
      // Giữ tiền cược cửa Tài / Xỉu đồng bộ 100% từ server để không bị nhảy lung tung
      if (!serverState || serverState.phase !== "BETTING" || !serverState.canBet) return;
      if (activeRoundBotBets.roundId !== serverState.roundId) {
        activeRoundBotBets = { roundId: serverState.roundId, bettedBots: new Set(), bets: [] };
      }
      const count = 4 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const bot = BOT_PROFILES[Math.floor(Math.random() * BOT_PROFILES.length)];
        if (activeRoundBotBets.bettedBots.has(bot.name) && Math.random() < 0.7) continue;
        activeRoundBotBets.bettedBots.add(bot.name);
        const side = Math.random() < 0.5 ? "TAI" : "XIU";
        let chipPool = [50000, 100000, 200000, 300000];
        if (bot.style === "high") chipPool = [1000000, 2000000, 3000000, 5000000, 8000000];
        else if (bot.style === "mid") chipPool = [200000, 500000, 1000000, 1500000];
        activeRoundBotBets.bets.push({ name: bot.name, side, amount: pickOne(chipPool) });
      }
    }

    function fmtCompactWin(n) {
      const num = Number(n || 0);
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(".0", "") + "M";
      }
      if (num >= 1000) {
        return Math.round(num / 1000) + "K";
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
      if (!Array.isArray(serverState.dice) || serverState.dice.length !== 3) return;
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const [d1, d2, d3] = serverState.dice;
      const sum = d1 + d2 + d3;
      const winSide = sum >= 11 ? "TAI" : "XIU";
      const isBao = (d1 === 1 && d2 === 1 && d3 === 1) || (d1 === 6 && d2 === 6 && d3 === 6);
      const mult = isBao ? 3.0 : 1.95;

      // Đảm bảo mỗi phiên luôn có đủ lượt đặt của các bot ảo
      if (activeRoundBotBets.roundId !== serverState.roundId || activeRoundBotBets.bets.length < 15) {
        const existingBets = activeRoundBotBets.roundId === serverState.roundId ? [...activeRoundBotBets.bets] : [];
        const usedSet = new Set(existingBets.map(b => b.name));
        while (existingBets.length < 24) {
          const bot = BOT_PROFILES[Math.floor(Math.random() * BOT_PROFILES.length)];
          if (usedSet.has(bot.name)) continue;
          usedSet.add(bot.name);
          const bSide = Math.random() < 0.5 ? "TAI" : "XIU";
          const bAmt = bot.style === "high"
            ? pickOne([1500000, 2500000, 4000000, 6000000])
            : pickOne([200000, 500000, 1000000, 1500000]);
          existingBets.push({ name: bot.name, side: bSide, amount: bAmt });
        }
        activeRoundBotBets = { roundId: serverState.roundId, bettedBots: usedSet, bets: existingBets };
      }

      const botNetMap = new Map();
      const botGrossWinMap = new Map();
      activeRoundBotBets.bets.forEach((b) => {
        const won = b.side === winSide ? Math.floor(b.amount * mult) : 0;
        const netDelta = won > 0 ? (won - b.amount) : -b.amount;
        botNetMap.set(b.name, (botNetMap.get(b.name) || 0) + netDelta);
        if (won > 0) {
          botGrossWinMap.set(b.name, (botGrossWinMap.get(b.name) || 0) + won);
        }
      });

      let maxWinnerName = "";
      let maxWinnerAmount = 0;

      botGrossWinMap.forEach((wonVal, botName) => {
        if (wonVal > maxWinnerAmount) {
          maxWinnerAmount = wonVal;
          maxWinnerName = botName;
        }
      });

      botNetMap.forEach((delta, botName) => {
        const existingBot = topWinners.find(w => w.name === botName);
        if (existingBot) {
          existingBot.amount = Math.max(250000, existingBot.amount + delta);
        } else if (delta > 0) {
          topWinners.push({ name: botName, amount: delta });
        }
      });

      const sTag = winSide === "TAI" ? "TÀI" : "XỈU";
      const extraTag = isBao ? "Nổ Bão x3" : "";

      if (serverState.settlement && serverState.settlement.payout > 0) {
        myTotalWonAmount += serverState.settlement.payout;
        const myName = getMyDisplayName();
        const existing = topWinners.find(w => w.name === myName);
        if (existing) {
          existing.amount += serverState.settlement.payout;
        } else {
          topWinners.push({ name: myName, amount: serverState.settlement.payout });
        }
        if (serverState.settlement.payout > maxWinnerAmount) {
          maxWinnerAmount = serverState.settlement.payout;
          maxWinnerName = myName;
        }
      }

      renderTopWinners();

      // Chỉ thông báo DUY NHẤT người thắng tiền lớn nhất phiên này
      if (maxWinnerName && maxWinnerAmount > 0) {
        announceSessionTopWinner(serverState.roundId, maxWinnerName, sTag, maxWinnerAmount, extraTag);
      }
      spawnVirtualChat();
    }

    function initGame() {
      if (tg) {
        tg.ready();
        tg.expand();
      }
      resizeFxCanvas();
      window.addEventListener("resize", resizeFxCanvas);

      init3DCubes();
      initBowlDragInteraction();
      renderChips();
      renderBeads();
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
        if ((mod === 30 || mod === 0) && lastTriggeredBoundarySec !== estServerSec) {
          lastTriggeredBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            bumpLeaderboardOnRoundResult();
            if (mod === 30 && serverState && !serverState.settlement) {
              setTimeout(() => syncServerState(true).then(() => bumpLeaderboardOnRoundResult()), 350);
            }
          });
        }
      }, 150);
      setInterval(() => {
        syncServerState().then(() => bumpLeaderboardOnRoundResult());
      }, 1500);
      setInterval(simulateBotPlayTick, 1800);
      setInterval(spawnVirtualChat, 3600);
    }

    function initTetDecorations() {
      const layer = document.getElementById("tetPetalsLayer");
      if (!layer) return;
      const icons = ["🌸", "🌼", "✨", "🧧", "🌸", "🌼"];
      let html = "";
      for (let i = 0; i < 16; i++) {
        const icon = icons[i % icons.length];
        const left = ((i * 6.5) + (i % 3) * 2.1) % 98;
        const dur = 7.5 + (i % 5) * 1.9;
        const delay = -(i * 0.85);
        const size = 11 + (i % 4) * 2;
        html += '<span class="tet-petal" style="left:' + left.toFixed(1) + '%;animation-duration:' + dur.toFixed(1) + 's;animation-delay:' + delay.toFixed(2) + 's;font-size:' + size + 'px;">' + icon + '</span>';
      }
      layer.innerHTML = html;
    }

    initGame();
    initTetDecorations();
  </script>
</body>
</html>`;

// =========================================================================
// SERVER CHUNG TÀI XỈU ĐỒNG BỘ REAL-TIME CHO TOÀN BỘ NGƯỜI CHƠI
// =========================================================================
const SHARED_ROUND_CYCLE = 40; // 30s đặt cược + 10s mở bát & trả thưởng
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

// Sinh 3 viên xúc xắc nhất quán trên toàn server cho mỗi phiên (deterministic theo roundId + secret)
async function getDeterministicRoundDice(roundId, env) {
  const seedStr = `${roundId}:${env.ADMIN_SECRET || "GAME_BAI_HUB_2026"}`;
  const data = new TextEncoder().encode(seedStr);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hashBuf);
  const d1 = (bytes[0] % 6) + 1;
  const d2 = (bytes[1] % 6) + 1;
  const d3 = (bytes[2] % 6) + 1;
  return [d1, d2, d3];
}

// Sinh lịch sử 80 phiên gần nhất nhất quán cho mọi người chơi để lấp đầy toàn bộ bảng cầu
async function getSharedRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 79; r <= endRound; r++) {
    const [a, b, c] = await getDeterministicRoundDice(r, env);
    list.push(a + b + c >= 11 ? 1 : 0);
  }
  return list;
}

// Quỹ bàn chung cơ sở tăng dần tự nhiên theo thời gian phiên + cộng dồn cược thật của người chơi

// =========================================================================
// HỆ THỐNG BOT CHƠI 24/24 TỰ ĐỘNG THEO THỜI GIAN THỰC & THÔNG BÁO THẮNG LỚN CHUNG 3 GAME
// =========================================================================
const SERVER_BOT_PROFILES = [
  { name: "Tay666668", bank: 48500000, style: "high" },
  { name: "tayphu500k", bank: 45600000, style: "high" },
  { name: "lungmat5885", bank: 42700000, style: "mid" },
  { name: "hoai0171286", bank: 39800000, style: "high" },
  { name: "haixin2chuc", bank: 36900000, style: "mid" },
  { name: "Anhminhbao1", bank: 34000000, style: "high" },
  { name: "traihn1991", bank: 31100000, style: "mid" },
  { name: "baolamMamam", bank: 28200000, style: "low" },
  { name: "choxincaitetton", bank: 25300000, style: "mid" },
  { name: "the-ky", bank: 22400000, style: "high" },
  { name: "linhgl021", bank: 19500000, style: "mid" },
  { name: "vtdaivip", bank: 18200000, style: "high" },
  { name: "Bomalkam", bank: 16800000, style: "mid" },
  { name: "KhongMinh369", bank: 15400000, style: "high" },
  { name: "ggggghhvgvvv", bank: 14100000, style: "low" },
  { name: "Bulonnghena", bank: 13200000, style: "mid" },
  { name: "chinecon1234999", bank: 12500000, style: "mid" },
  { name: "thichconcugicu", bank: 11800000, style: "low" },
  { name: "gamelol2024", bank: 11100000, style: "mid" },
  { name: "cmbohup", bank: 10500000, style: "high" },
  { name: "6368locss", bank: 9900000, style: "mid" },
  { name: "minhquan88", bank: 9400000, style: "mid" },
  { name: "datvip99", bank: 8900000, style: "high" },
  { name: "tuanae123", bank: 8400000, style: "low" },
  { name: "hungpro79", bank: 8000000, style: "mid" },
  { name: "namtayto", bank: 7600000, style: "high" },
  { name: "kietsoicau", bank: 7200000, style: "mid" },
  { name: "longbep68", bank: 6850000, style: "mid" },
  { name: "phongallin", bank: 6500000, style: "high" },
  { name: "duy9x_hn", bank: 6200000, style: "low" },
  { name: "hoangtucaukeo", bank: 5900000, style: "mid" },
  { name: "thangbacty", bank: 5600000, style: "high" },
  { name: "thanhvinh88", bank: 5350000, style: "mid" },
  { name: "quocbao79", bank: 5100000, style: "mid" },
  { name: "trungkiencau", bank: 4850000, style: "low" },
  { name: "hieudepzai99", bank: 4600000, style: "mid" },
  { name: "cuongvip68", bank: 4400000, style: "high" },
  { name: "phucan86", bank: 4200000, style: "mid" },
  { name: "sonlam92", bank: 4000000, style: "low" },
  { name: "tuananh_sg", bank: 3850000, style: "mid" },
  { name: "minhduc_hn", bank: 3700000, style: "mid" },
  { name: "haiyen95", bank: 3550000, style: "low" },
  { name: "ngocanh_vip", bank: 3400000, style: "high" },
  { name: "khangpro88", bank: 3250000, style: "mid" },
  { name: "datpham79", bank: 3100000, style: "mid" },
  { name: "vuonggia68", bank: 2980000, style: "high" },
  { name: "binhgold99", bank: 2850000, style: "mid" },
  { name: "tinhtam86", bank: 2720000, style: "low" },
  { name: "locphat6868", bank: 2600000, style: "mid" },
  { name: "thanhtung90", bank: 2480000, style: "mid" },
  { name: "hoangnam_dn", bank: 2360000, style: "low" },
  { name: "quanghuy89", bank: 2250000, style: "mid" },
  { name: "minhtri_vip", bank: 2150000, style: "high" },
  { name: "ducthanh77", bank: 2050000, style: "mid" },
  { name: "baolong999", bank: 1960000, style: "high" },
  { name: "anhkhoa88", bank: 1870000, style: "mid" },
  { name: "tuanminh68", bank: 1780000, style: "low" },
  { name: "huyhoang79", bank: 1700000, style: "mid" },
  { name: "namkhanh95", bank: 1620000, style: "low" },
  { name: "giahan_xinh", bank: 1550000, style: "low" },
  { name: "linhchi98", bank: 1480000, style: "mid" },
  { name: "thuyduong96", bank: 1410000, style: "low" },
  { name: "phuongthao_vip", bank: 1350000, style: "mid" },
  { name: "minhngoc88", bank: 1290000, style: "mid" },
  { name: "trucquynh94", bank: 1230000, style: "low" },
  { name: "hoanganh_pro", bank: 1180000, style: "high" },
  { name: "kiencang99", bank: 1130000, style: "mid" },
  { name: "dungbui86", bank: 1080000, style: "low" },
  { name: "lamtruong79", bank: 1030000, style: "mid" },
  { name: "vietanh91", bank: 980000, style: "mid" },
  { name: "thienan68", bank: 940000, style: "low" },
  { name: "phatloc888", bank: 900000, style: "high" },
  { name: "daigiabaclieu", bank: 860000, style: "high" },
  { name: "thantai7979", bank: 820000, style: "high" },
  { name: "onghoangcau", bank: 780000, style: "mid" },
  { name: "sieuquay99", bank: 750000, style: "mid" },
  { name: "bacthaysoicau", bank: 720000, style: "mid" },
  { name: "vuaallin88", bank: 690000, style: "high" },
  { name: "chienthan68", bank: 660000, style: "mid" },
  { name: "caothu9x", bank: 630000, style: "low" },
  { name: "sattrung88", bank: 600000, style: "mid" },
  { name: "hoangkim99", bank: 575000, style: "high" },
  { name: "kimcuong68", bank: 550000, style: "mid" },
  { name: "bachkim79", bank: 525000, style: "mid" },
  { name: "ngocrong88", bank: 500000, style: "low" },
  { name: "rongvang999", bank: 480000, style: "high" },
  { name: "hoduong68", bank: 460000, style: "mid" },
  { name: "macao_vip", bank: 440000, style: "high" },
  { name: "lasvegas88", bank: 420000, style: "high" },
  { name: "hongkong79", bank: 400000, style: "mid" },
  { name: "saigon_night", bank: 380000, style: "low" },
  { name: "hanoi_pho", bank: 365000, style: "low" },
  { name: "danang_boy", bank: 350000, style: "mid" },
  { name: "haiphong_vip", bank: 335000, style: "high" },
  { name: "cantho68", bank: 320000, style: "low" },
  { name: "binhduong99", bank: 305000, style: "mid" },
  { name: "dongnai79", bank: 290000, style: "low" },
  { name: "vungtau88", bank: 275000, style: "mid" },
  { name: "nhatrang68", bank: 260000, style: "low" },
  { name: "dalat_chill", bank: 250000, style: "low" }
];

function _simHash(num) {
  let x = (Math.imul(num ^ 0x9e3779b9, 0x85ebca6b) >>> 0);
  x = (Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0);
  return ((x ^ (x >>> 16)) >>> 0);
}

function compute247BotSimulation(gameType, roundId, elapsedInRound, winOutcome, extraWinners = []) {
  const isTaiXiuOrXocDia = gameType === "TAIXIU" || gameType === "XOCDIA";
  const maxBetSec = isTaiXiuOrXocDia ? 25 : 21;
  const effectiveSec = Math.max(0, Math.min(elapsedInRound, maxBetSec));
  const seedBase = gameType === "TAIXIU" ? 101 : (gameType === "XOCDIA" ? 202 : 303);

  const totalBotsInRound = Math.min(34, 8 + Math.floor(effectiveSec * 1.1));
  const usedIdx = new Set();
  const bets = [];

  for (let i = 0; i < totalBotsInRound; i++) {
    const h = _simHash(roundId * 97 + seedBase * 31 + i * 17);
    let bIdx = h % SERVER_BOT_PROFILES.length;
    while (usedIdx.has(bIdx)) {
      bIdx = (bIdx + 1) % SERVER_BOT_PROFILES.length;
    }
    usedIdx.add(bIdx);
    const bot = SERVER_BOT_PROFILES[bIdx];

    const hSide = _simHash(roundId * 131 + i * 29 + seedBase);
    let side = "";
    if (gameType === "TAIXIU") {
      side = (hSide % 2 === 0) ? "TAI" : "XIU";
    } else if (gameType === "XOCDIA") {
      const xdSides = ["TAI", "XIU", "TAI", "XIU", "TAI", "XIU", "R2W2", "R3W1", "W3R1", "R4", "W4"];
      side = xdSides[hSide % xdSides.length];
    } else {
      const lhSides = ["DRAGON", "TIGER", "DRAGON", "TIGER", "DRAGON", "TIGER", "TIE"];
      side = lhSides[hSide % lhSides.length];
    }

    const hAmt = _simHash(roundId * 173 + i * 43 + seedBase);
    let pool = [100000, 200000, 300000, 500000];
    if (bot.style === "high") pool = [2000000, 3500000, 5000000, 8000000, 12000000];
    else if (bot.style === "mid") pool = [500000, 1000000, 1500000, 2500000];

    let amount = pool[hAmt % pool.length];
    if (side === "R4" || side === "W4" || side === "TIE") {
      amount = [100000, 200000, 300000, 500000][hAmt % 4];
    }
    bets.push({ name: bot.name, side, amount });
  }

  const dayBucket = Math.floor(Date.now() / 86400000);
  const rankWindowRounds = 18;
  const settledUpTo = winOutcome ? roundId : (roundId - 1);
  const balances = SERVER_BOT_PROFILES.map((b, idx) => {
    const drift = ((_simHash(dayBucket * 53 + idx * 19 + seedBase) % 9000000) - 4500000);
    return { name: b.name, amount: Math.max(350000, b.bank + drift) };
  });

  for (let r = settledUpTo - rankWindowRounds + 1; r <= settledUpTo; r++) {
    const rOutcome = (r === roundId && winOutcome) ? winOutcome : (() => {
      const hr = _simHash(r * 211 + seedBase);
      if (gameType === "TAIXIU") {
        return { winSide: (hr % 2 === 0) ? "TAI" : "XIU", mult: (hr % 29 === 0) ? 3.0 : 1.95 };
      }
      if (gameType === "XOCDIA") {
        const redCnt = hr % 5;
        return { redCnt, isEven: redCnt % 2 === 0 };
      }
      const m = hr % 15;
      return { winSide: m === 0 ? "TIE" : (m % 2 === 1 ? "DRAGON" : "TIGER") };
    })();

    for (let i = 0; i < 24; i++) {
      const h = _simHash(r * 97 + seedBase * 31 + i * 17);
      const bIdx = (h + i) % SERVER_BOT_PROFILES.length;
      const hSide = _simHash(r * 131 + i * 29 + seedBase);
      const hAmt = _simHash(r * 173 + i * 43 + seedBase);
      const style = SERVER_BOT_PROFILES[bIdx].style;
      const amt = style === "high"
        ? [2000000, 3500000, 5000000, 8000000][hAmt % 4]
        : (style === "mid" ? [500000, 1000000, 2000000][hAmt % 3] : [100000, 200000, 500000][hAmt % 3]);

      let won = 0;
      if (gameType === "TAIXIU") {
        const s = (hSide % 2 === 0) ? "TAI" : "XIU";
        if (s === rOutcome.winSide) won = Math.floor(amt * (rOutcome.mult || 1.95));
      } else if (gameType === "XOCDIA") {
        const xdSides = ["TAI", "XIU", "TAI", "XIU", "R2W2", "R3W1", "W3R1", "R4", "W4"];
        const s = xdSides[hSide % xdSides.length];
        const rc = rOutcome.redCnt;
        if (s === "TAI" && rOutcome.isEven) won = Math.floor(amt * 1.95);
        else if (s === "XIU" && !rOutcome.isEven) won = Math.floor(amt * 1.95);
        else if (s === "W4" && rc === 0) won = Math.floor(amt * 14.5);
        else if (s === "R4" && rc === 4) won = Math.floor(amt * 14.5);
        else if (s === "R3W1" && rc === 3) won = Math.floor(amt * 3.95);
        else if (s === "W3R1" && rc === 1) won = Math.floor(amt * 3.95);
        else if (s === "R2W2" && rc === 2) won = Math.floor(amt * 2.5);
      } else {
        const lhSides = ["DRAGON", "TIGER", "DRAGON", "TIGER", "TIE"];
        const s = lhSides[hSide % lhSides.length];
        if (rOutcome.winSide === "TIE") {
          won = s === "TIE" ? Math.floor(amt * 9.0) : Math.floor(amt * 0.5);
        } else if (s === rOutcome.winSide) {
          won = Math.floor(amt * 1.95);
        }
      }
      const delta = won > 0 ? (won - amt) : -amt;
      balances[bIdx].amount = Math.max(250000, balances[bIdx].amount + delta);
    }
  }

  let roundTopWinner = null;
  if (winOutcome) {
    let bestName = "";
    let bestPayout = 0;
    for (const b of bets) {
      let won = 0;
      if (gameType === "TAIXIU") {
        if (b.side === winOutcome.winSide) won = Math.floor(b.amount * (winOutcome.mult || 1.95));
      } else if (gameType === "XOCDIA") {
        const rc = winOutcome.redCnt;
        if (b.side === "TAI" && winOutcome.isEven) won = Math.floor(b.amount * 1.95);
        else if (b.side === "XIU" && !winOutcome.isEven) won = Math.floor(b.amount * 1.95);
        else if (b.side === "W4" && rc === 0) won = Math.floor(b.amount * 14.5);
        else if (b.side === "R4" && rc === 4) won = Math.floor(b.amount * 14.5);
        else if (b.side === "R3W1" && rc === 3) won = Math.floor(b.amount * 3.95);
        else if (b.side === "W3R1" && rc === 1) won = Math.floor(b.amount * 3.95);
        else if (b.side === "R2W2" && rc === 2) won = Math.floor(b.amount * 2.5);
      } else {
        if (winOutcome.winSide === "TIE") {
          won = b.side === "TIE" ? Math.floor(b.amount * 9.0) : Math.floor(b.amount * 0.5);
        } else if (b.side === winOutcome.winSide) {
          won = Math.floor(b.amount * 1.95);
        }
      }
      if (won > bestPayout) {
        bestPayout = won;
        bestName = b.name;
      }
    }
    if (Array.isArray(extraWinners)) {
      for (const ew of extraWinners) {
        if (ew && ew.amount > bestPayout) {
          bestPayout = ew.amount;
          bestName = ew.name;
        }
        if (ew && ew.name && ew.amount > 0) {
          const found = balances.find(x => x.name === ew.name);
          if (found) found.amount += ew.amount;
          else balances.push({ name: ew.name, amount: ew.amount });
        }
      }
    }
    if (bestName && bestPayout > 0) {
      const gameLabel = gameType === "TAIXIU" ? "Tài Xỉu" : (gameType === "XOCDIA" ? "Xóc Đĩa" : "Long Hổ");
      roundTopWinner = {
        game: gameType,
        gameLabel,
        roundId,
        name: bestName,
        amount: bestPayout,
        ts: Date.now()
      };
    }
  }

  balances.sort((a, b) => b.amount - a.amount);
  return {
    bets,
    topWinners: balances.slice(0, 5),
    roundTopWinner
  };
}

const MEMORY_GLOBAL_BIG_WINS = [];

function _pushGlobalBigWinMemory(entry) {
  if (!entry || !entry.name || !entry.amount) return;
  const uidKey = `${entry.game}:${entry.roundId}`;
  const idx = MEMORY_GLOBAL_BIG_WINS.findIndex(x => `${x.game}:${x.roundId}` === uidKey);
  if (idx >= 0) {
    if (entry.amount > MEMORY_GLOBAL_BIG_WINS[idx].amount) {
      MEMORY_GLOBAL_BIG_WINS[idx] = entry;
    }
  } else {
    MEMORY_GLOBAL_BIG_WINS.unshift(entry);
    if (MEMORY_GLOBAL_BIG_WINS.length > 15) MEMORY_GLOBAL_BIG_WINS.pop();
  }
}

async function syncGlobalBigWinFeed(env, latestEntry = null) {
  if (latestEntry) {
    _pushGlobalBigWinMemory(latestEntry);
  }
  const kvKey = "GLOBAL_HUB_BIG_WINS_V1";
  let list = [...MEMORY_GLOBAL_BIG_WINS];
  if (env && env.BOT_KV) {
    try {
      const remote = await env.BOT_KV.get(kvKey, { type: "json" });
      if (Array.isArray(remote)) {
        for (const item of remote) {
          if (!item || !item.game || !item.roundId) continue;
          const uidKey = `${item.game}:${item.roundId}`;
          const existIdx = list.findIndex(x => `${x.game}:${x.roundId}` === uidKey);
          if (existIdx < 0) {
            list.push(item);
          } else if (Number(item.amount || 0) > Number(list[existIdx].amount || 0)) {
            list[existIdx] = item;
          }
        }
      }
      list.sort((a, b) => (Number(b.ts || 0) - Number(a.ts || 0)) || (Number(b.amount || 0) - Number(a.amount || 0)));
      list = list.slice(0, 12);
      if (latestEntry) {
        await env.BOT_KV.put(kvKey, JSON.stringify(list), { expirationTtl: 3600 });
      }
    } catch (e) {}
  } else {
    list.sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
  }
  return list;
}

async function getUnifiedCrossGameBigWins(env, currentGameEntry = null) {
  const nowSec = Math.floor(Date.now() / 1000);

  // 1. Tài Xỉu (chu kỳ 40s, mở bát ở giây 30..39)
  const txNowRound = 7000000 + Math.floor(nowSec / 40);
  const txElapsed = nowSec % 40;
  const txResultRound = txElapsed >= 30 ? txNowRound : (txNowRound - 1);
  const txSeed = new TextEncoder().encode(`${txResultRound}:${(env && env.ADMIN_SECRET) || "GAME_BAI_HUB_2026"}`);
  const txHash = new Uint8Array(await crypto.subtle.digest("SHA-256", txSeed));
  const d1 = (txHash[0] % 6) + 1, d2 = (txHash[1] % 6) + 1, d3 = (txHash[2] % 6) + 1;
  const txSum = d1 + d2 + d3;
  const txBao = (d1 === 1 && d2 === 1 && d3 === 1) || (d1 === 6 && d2 === 6 && d3 === 6);
  const txSim = compute247BotSimulation("TAIXIU", txResultRound, 30, {
    winSide: txSum >= 11 ? "TAI" : "XIU",
    mult: txBao ? 3.0 : 1.95
  });
  if (txSim.roundTopWinner) {
    txSim.roundTopWinner.ts = (txResultRound - 7000000) * 40000 + 30000;
  }

  // 2. Xóc Đĩa (chu kỳ 40s, mở bát ở giây 30..39)
  const xdResultRound = txResultRound;
  const xdSeed = new TextEncoder().encode(`XOCDIA:${xdResultRound}:${(env && env.ADMIN_SECRET) || "GAME_BAI_HUB_2026"}`);
  const xdHash = new Uint8Array(await crypto.subtle.digest("SHA-256", xdSeed));
  const redCnt = (xdHash[0] % 2) + (xdHash[1] % 2) + (xdHash[2] % 2) + (xdHash[3] % 2);
  const xdSim = compute247BotSimulation("XOCDIA", xdResultRound, 30, {
    redCnt,
    isEven: redCnt % 2 === 0
  });
  if (xdSim.roundTopWinner) {
    xdSim.roundTopWinner.ts = (xdResultRound - 7000000) * 40000 + 30500;
  }

  // 3. Long Hổ (chu kỳ 35s, mở bài ở giây 25..34)
  const lhNowRound = 1950000 + Math.floor(nowSec / 35);
  const lhElapsed = nowSec % 35;
  const lhResultRound = lhElapsed >= 25 ? lhNowRound : (lhNowRound - 1);
  const lhSeed = new TextEncoder().encode(`LH:${lhResultRound}:${(env && env.ADMIN_SECRET) || "GAME_BAI_HUB_2026"}`);
  const lhHash = new Uint8Array(await crypto.subtle.digest("SHA-256", lhSeed));
  const dIdx = lhHash[0] % 52;
  let tIdx = lhHash[1] % 52;
  if (tIdx === dIdx) tIdx = (dIdx + 17) % 52;
  const dVal = (dIdx % 13) + 1;
  const tVal = (tIdx % 13) + 1;
  const lhWin = dVal > tVal ? "DRAGON" : (tVal > dVal ? "TIGER" : "TIE");
  const lhSim = compute247BotSimulation("LONGHO", lhResultRound, 25, { winSide: lhWin });
  if (lhSim.roundTopWinner) {
    lhSim.roundTopWinner.ts = (lhResultRound - 1950000) * 35000 + 25000;
  }

  for (const cand of [txSim.roundTopWinner, xdSim.roundTopWinner, lhSim.roundTopWinner]) {
    if (cand) {
      cand.user = cand.user || cand.name;
      _pushGlobalBigWinMemory(cand);
    }
  }
  if (currentGameEntry && !currentGameEntry.user) {
    currentGameEntry.user = currentGameEntry.name;
  }
  const list = await syncGlobalBigWinFeed(env, currentGameEntry);
  return list.map(it => ({ ...it, user: it.user || it.name }));
}

export async function publishGlobalBigWin(entry, env) {
  if (!entry || (!entry.user && !entry.name) || Number(entry.amount || 0) < 1000000) return;
  const userName = entry.user || entry.name;
  const normalized = {
    id: entry.id || `${entry.game || "TAIXIU"}_${entry.roundId || Date.now()}_${userName}`,
    game: entry.game || "TAIXIU",
    gameLabel: entry.gameLabel || "TÀI XỈU",
    user: userName,
    name: userName,
    amount: Math.floor(Number(entry.amount || 0)),
    roundId: entry.roundId || 0,
    ts: entry.ts || Date.now(),
  };
  return await syncGlobalBigWinFeed(env, normalized);
}

export async function handleSharedGlobalBigWins(request, env) {
  if (request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    if (body && body.action === "publish" && body.entry) {
      await publishGlobalBigWin(body.entry, env);
    }
  }
  const bigWins = await getUnifiedCrossGameBigWins(env, null);
  return new Response(JSON.stringify({ ok: true, bigWins }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

function getAmbientPoolStats(roundId, elapsedInRound) {
  const effectiveSec = Math.min(elapsedInRound, SHARED_BET_WINDOW - SHARED_LOCK_LAST);
  const baseTai = ((roundId * 7919) % 4500000) + 1200000;
  const baseXiu = ((roundId * 6271) % 4500000) + 1200000;
  const stepTai = ((roundId * 131) % 220000) + 140000;
  const stepXiu = ((roundId * 197) % 220000) + 140000;
  return {
    ambientTai: baseTai + effectiveSec * stepTai,
    ambientXiu: baseXiu + effectiveSec * stepXiu,
    ambientCntTai: 14 + ((roundId * 7) % 25) + Math.floor(effectiveSec * 0.9),
    ambientCntXiu: 14 + ((roundId * 11) % 25) + Math.floor(effectiveSec * 0.9),
  };
}

const MEMORY_ROUND_STORE = new Map();

async function getSharedRoundLedger(roundId, env) {
  const key = `TX_ROUND_${roundId}`;
  if (MEMORY_ROUND_STORE.has(key)) {
    return MEMORY_ROUND_STORE.get(key);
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
        MEMORY_ROUND_STORE.set(key, parsed);
        return parsed;
      }
    } catch (e) {}
  }
  return { totalTai: 0, totalXiu: 0, cntTai: 0, cntXiu: 0, users: {} };
}

async function saveSharedRoundLedger(roundId, ledger, env) {
  const key = `TX_ROUND_${roundId}`;
  MEMORY_ROUND_STORE.set(key, ledger);
  if (MEMORY_ROUND_STORE.size > 20) {
    const firstKey = MEMORY_ROUND_STORE.keys().next().value;
    MEMORY_ROUND_STORE.delete(firstKey);
  }
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), {
      expirationTtl: 600,
    });
  } catch (e) {}
}

async function settleUserForRoundIfNeeded(roundId, userId, ledger, config, env, getUserBalance, setUserBalance) {
  const userEntry = ledger.users[userId];
  if (!userEntry) return null;
  const betTai = Number(userEntry.tai || 0);
  const betXiu = Number(userEntry.xiu || 0);
  const totalBet = betTai + betXiu;
  if (totalBet <= 0) return null;

  const [a, b, c] = await getDeterministicRoundDice(roundId, env);
  const total = a + b + c;
  const isBaoXiu = a === 1 && b === 1 && c === 1;
  const isBaoTai = a === 6 && b === 6 && c === 6;
  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;

  let payout = 0;
  if (isBaoXiu) {
    payout = betXiu > 0 ? Math.floor(betXiu * baoRate) : 0;
  } else if (isBaoTai) {
    payout = betTai > 0 ? Math.floor(betTai * baoRate) : 0;
  } else if (total >= 11) {
    payout = betTai > 0 ? Math.floor(betTai * rate) : 0;
  } else {
    payout = betXiu > 0 ? Math.floor(betXiu * rate) : 0;
  }

  const net = payout - totalBet;

  if (!userEntry.settled) {
    userEntry.settled = true;
    userEntry.payout = payout;
    userEntry.net = net;
    await saveSharedRoundLedger(roundId, ledger, env);
    if (payout > 0) {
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

async function buildSharedClientState(userId, config, env, getUserBalance, setUserBalance, preloaded = {}) {
  const clock = preloaded.clock || getSharedRoundClock();
  const [ledger, history, balance] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getSharedRoundLedger(clock.roundId, env),
    getSharedRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : getUserBalance(userId, config, env),
  ]);
  const ambient = getAmbientPoolStats(clock.roundId, clock.elapsedInRound);
  const userEntry = ledger.users[userId] || { tai: 0, xiu: 0 };

  let dice = null;
  let settlement = null;
  let finalBalance = balance;
  let winOutcome = null;
  const extraWinners = [];
  if (clock.phase === "RESULT") {
    dice = await getDeterministicRoundDice(clock.roundId, env);
    const [d1, d2, d3] = dice;
    const sum = d1 + d2 + d3;
    const isBao = (d1 === 1 && d2 === 1 && d3 === 1) || (d1 === 6 && d2 === 6 && d3 === 6);
    winOutcome = { winSide: sum >= 11 ? "TAI" : "XIU", mult: isBao ? 3.0 : 1.95 };

    const wasSettled = Boolean(userEntry.settled);
    settlement = await settleUserForRoundIfNeeded(clock.roundId, userId, ledger, config, env, getUserBalance, setUserBalance);
    if (!wasSettled && settlement && settlement.payout > 0) {
      finalBalance = balance + settlement.payout;
    }
    if (settlement && settlement.payout > 0) {
      extraWinners.push({ name: `Player_${String(userId).slice(-4)}`, amount: settlement.payout });
    }
  }

  const botSim247 = compute247BotSimulation("TAIXIU", clock.roundId, clock.elapsedInRound, winOutcome, extraWinners);
  const globalBigWins = await getUnifiedCrossGameBigWins(env, botSim247.roundTopWinner);

  return {
    serverNow: Date.now(),
    roundId: clock.roundId,
    elapsedInRound: clock.elapsedInRound,
    phase: clock.phase,
    timeLeft: clock.timeLeft,
    canBet: clock.canBet,
    poolTAI: ambient.ambientTai + ledger.totalTai,
    poolXIU: ambient.ambientXiu + ledger.totalXiu,
    cntTAI: ambient.ambientCntTai + ledger.cntTai,
    cntXIU: ambient.ambientCntXiu + ledger.cntXiu,
    myBetTAI: Number(userEntry.tai || 0),
    myBetXIU: Number(userEntry.xiu || 0),
    dice,
    settlement,
    history,
    balance: finalBalance,
    serverTopWinners: botSim247.topWinners,
    serverRoundBots: botSim247.bets,
    globalBigWins,
  };
}

export async function handleSharedTaiXiuState(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const state = await buildSharedClientState(userId, config, env, getUserBalance, setUserBalance);
  return new Response(JSON.stringify({ ok: true, state }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleSharedTaiXiuBet(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const side = body.side === "XIU" ? "XIU" : "TAI";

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
    getSharedRoundLedger(clock.roundId, env),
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
    ledger.users[userId] = { tai: 0, xiu: 0, settled: false };
  }
  if (side === "TAI") {
    if (ledger.users[userId].tai === 0) ledger.cntTai += 1;
    ledger.users[userId].tai += betAmount;
    ledger.totalTai += betAmount;
  } else {
    if (ledger.users[userId].xiu === 0) ledger.cntXiu += 1;
    ledger.users[userId].xiu += betAmount;
    ledger.totalXiu += betAmount;
  }

  const [, , state] = await Promise.all([
    setUserBalance(userId, newBalance, env),
    saveSharedRoundLedger(clock.roundId, ledger, env),
    buildSharedClientState(userId, config, env, getUserBalance, setUserBalance, { clock, ledger, balance: newBalance }),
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

// =========================================================================
// API MINI APP DÀNH RIÊNG CHO TÀI XỈU
// =========================================================================
export async function handleMiniAppBalance(request, env, deps) {
  const { loadBotConfig, getUserBalance, extractVerifiedTelegramUserId } = deps;
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = extractVerifiedTelegramUserId(body);
  const balance = await getUserBalance(userId, config, env);

  return new Response(
    JSON.stringify({
      ok: true,
      balance,
      rates: {
        taixiu_payout_rate: config.taixiu_payout_rate,
        taixiu_bao_rate: config.taixiu_bao_rate,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export async function handleMiniAppTaiXiu(request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = extractVerifiedTelegramUserId(body);
  const side = body.side === "XIU" ? "XIU" : "TAI";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(
      JSON.stringify({ ok: false, error: config.maintenance_msg }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const currentBalance = await getUserBalance(userId, config, env);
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

  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;

  const a = Math.floor(Math.random() * 6) + 1;
  const b = Math.floor(Math.random() * 6) + 1;
  const c = Math.floor(Math.random() * 6) + 1;
  const total = a + b + c;
  const isBaoXiu = a === 1 && b === 1 && c === 1;
  const isBaoTai = a === 6 && b === 6 && c === 6;

  let isWin = false;
  let winAmount = 0;
  let headline = "";

  if (isBaoXiu) {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(betAmount * baoRate) : 0;
    headline = isWin ? `💥 NỔ BÃO XỈU (1-1-1) x${baoRate}!` : `💥 NỔ BÃO XỈU (1-1-1) — THUA`;
  } else if (isBaoTai) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(betAmount * baoRate) : 0;
    headline = isWin ? `💥 NỔ BÃO TÀI (6-6-6) x${baoRate}!` : `💥 NỔ BÃO TÀI (6-6-6) — THUA`;
  } else if (total >= 11) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? `⚫ TÀI (${total} điểm) — THẮNG!` : `⚫ TÀI (${total} điểm) — THUA`;
  } else {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? `⚪ XỈU (${total} điểm) — THẮNG!` : `⚪ XỈU (${total} điểm) — THUA`;
  }

  const netProfit = isWin ? winAmount - betAmount : -betAmount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  return new Response(
    JSON.stringify({
      ok: true,
      isWin,
      betAmount,
      winAmount,
      newBalance,
      headline,
      dice: [a, b, c],
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export async function handleTaiXiuCallback(data, chatId, messageId, userId, config, env, botToken, deps) {
  const { getUserBalance, setUserBalance, resolveBetAmount, buildBetAmountKeyboard, callTelegram, sleep } = deps;
  // =========================================================================
  // GAME 1: TÀI XỈU 🎲
  // =========================================================================
  if (data === "game_taixiu") {
    const rate = config.taixiu_payout_rate || 1.95;
    const baoRate = config.taixiu_bao_rate || 3.0;
    const guideText = [
      "🎲 <b>GAME TÀI XỈU - LẮC XÚC XẮC</b> 🎲",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống tung ngẫu nhiên <b>3 viên xúc xắc</b> (🎲🎲🎲).",
      "• Tổng điểm từ <b>4 đến 10</b>: Kết quả là <b>XỈU</b>.",
      "• Tổng điểm từ <b>11 đến 17</b>: Kết quả là <b>TÀI</b>.",
      `• Tỷ lệ trả thưởng thường: <b>x${rate}</b> tiền cược.`,
      `• 💥 <b>NỔ BÃO</b>: Về <b>1-1-1</b> cửa <b>XỈU</b> ăn <b>x${baoRate}</b>, về <b>6-6-6</b> cửa <b>TÀI</b> ăn <b>x${baoRate}</b>!`,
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
              { text: "⚫ ĐẶT TÀI", callback_data: "tx_side_TAI" },
              { text: "⚪ ĐẶT XỈU", callback_data: "tx_side_XIU" },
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
    const side = data === "tx_side_TAI" ? "TAI" : "XIU";
    const sideLabel = side === "TAI" ? "⚫ ĐẶT TÀI" : "⚪ ĐẶT XỈU";
    const balance = await getUserBalance(userId, config, env);

    const betText = [
      "🎲 <b>TÀI XỈU - CHỌN MỨC CƯỢC</b> 🎲",
      "",
      `🎯 Cửa bạn chọn: <b>${sideLabel}</b>`,
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 Chọn mệnh giá cược bên dưới để hệ thống lắc xúc xắc:",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: betText,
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
    const amount = await resolveBetAmount(parts[3], userId, chatId, config, env, botToken);
    if (!amount) return;
    await playTaiXiuRound(chatId, messageId, userId, side, amount, parts[3] === "ALL", config, env, botToken, deps);
    return;
  }
}

// =========================================================================
// 1. LOGIC TÀI XỈU 🎲
// =========================================================================
async function playTaiXiuRound(chatId, messageId, userId, side, amount, isAllIn, config, env, botToken, deps) {
  const { getUserBalance, setUserBalance, callTelegram, sleep } = deps;
  const sideLabel = side === "TAI" ? "⚫ ĐẶT TÀI" : "⚪ ĐẶT XỈU";
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎲 <b>ĐANG LẮC XÚC XẮC...</b> 🎲",
        "",
        `• Cửa đặt: <b>${sideLabel}</b>`,
        `• Tiền cược: <b>${betTag}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const dice1Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice2Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice3Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);

  const v1 = dice1Res?.result?.dice?.value || 1;
  const v2 = dice2Res?.result?.dice?.value || 1;
  const v3 = dice3Res?.result?.dice?.value || 1;
  const total = v1 + v2 + v3;

  await sleep(1000);

  const isBaoXiu = v1 === 1 && v2 === 1 && v3 === 1;
  const isBaoTai = v1 === 6 && v2 === 6 && v3 === 6;
  let resultText = "";
  let isWin = false;
  let winAmount = 0;

  if (isBaoXiu) {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(amount * baoRate) : 0;
    resultText = `💥 NỔ BÃO XỈU (1-1-1) - XỈU THẮNG X${baoRate}`;
  } else if (isBaoTai) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(amount * baoRate) : 0;
    resultText = `💥 NỔ BÃO TÀI (6-6-6) - TÀI THẮNG X${baoRate}`;
  } else if (total >= 11) {
    resultText = `⚫ TÀI (${total} điểm)`;
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(amount * rate) : 0;
  } else {
    resultText = `⚪ XỈU (${total} điểm)`;
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(amount * rate) : 0;
  }

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "🎲 <b>KẾT QUẢ PHIÊN TÀI XỈU</b> 🎲",
    "━━━━━━━━━━━━━━━━━━",
    `🎲 Xúc xắc: <b>[ ${v1} ] - [ ${v2} ] - [ ${v3} ]</b>`,
    `📊 Kết quả: <b>${resultText}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `🎯 Bạn chọn: <b>${sideLabel}</b> (${betTag})`,
    isWin
      ? (isBaoXiu || isBaoTai)
        ? `💥 <b>NỔ BÃO! CHÚC MỪNG BẠN THẮNG X${baoRate}!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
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
            { text: "⚫ ĐẶT TÀI", callback_data: "tx_side_TAI" },
            { text: "⚪ ĐẶT XỈU", callback_data: "tx_side_XIU" },
          ],
          [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}
