// =========================================================================
// MODULE GAME XÓC ĐĨA 3D (ĐỒ HỌA 3D, CHUYỂN ĐỘNG, HIỆU ỨNG & TƯƠNG TÁC)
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
    .top-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sound-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(246, 196, 83, 0.45);
      color: var(--gold-bright);
      border-radius: 999px;
      width: 30px;
      height: 28px;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }
    .sound-btn:active {
      transform: scale(0.92);
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.22), rgba(156, 107, 20, 0.18));
      border: 1px solid rgba(246, 196, 83, 0.58);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 13px;
      font-weight: 800;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
    }

    .app-wrap {
      max-width: 440px;
      margin: 0 auto;
      padding: 6px 10px 0;
    }

    /* DÒNG HOT THÔNG BÁO NGƯỜI CHƠI THẮNG LỚN */
    .fomo-ticker-bar {
      margin: 0 0 6px;
      background: linear-gradient(90deg, rgba(246, 196, 83, 0.12), rgba(239, 68, 68, 0.18), rgba(246, 196, 83, 0.12));
      border: 1px solid rgba(246, 196, 83, 0.45);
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
      margin-bottom: 5px;
      padding-top: 1px;
    }
    .hero-taixiu {
      margin: 1px 0 0;
      font-size: 28px;
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: 1.6px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fffbeb 0%, #f7c948 48%, #b45309 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.88));
    }
    .session-meta {
      margin-top: 3px;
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

    /* BẢNG SOI CẦU XÓC ĐĨA THU NHỎ NẰM NGOÀI CHIẾU */
    .xd-cau-panel {
      margin: 0 auto 6px;
      background: rgba(8, 9, 13, 0.94);
      border: 1px solid rgba(246, 196, 83, 0.52);
      border-radius: 10px;
      padding: 3px 4px 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
      width: 78%;
      max-width: 300px;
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

    /* =====================================================================
       KHUNG BÀN CƯỢC 3D SÂN KHẤU CHIẾU BẠC
       ===================================================================== */
    .table-board {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 45%, rgba(251, 191, 36, 0.30) 0%, rgba(153, 27, 27, 0.86) 54%, rgba(69, 10, 10, 0.98) 100%);
      border: 2.5px solid #fde047;
      border-radius: 34px;
      padding: 12px 10px 14px;
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.85),
        inset 0 0 32px rgba(253, 224, 71, 0.32),
        0 0 26px rgba(251, 191, 36, 0.35);
    }

    /* CANVAS PHÁO HOA & HẠT ÁNH KIM 3D */
    #fxCanvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 28;
    }

    /* DÒNG TRẠNG THÁI */
    .status-strip {
      position: relative;
      z-index: 12;
      text-align: center;
      font-size: 11px;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.74);
      border: 1px solid rgba(246, 196, 83, 0.5);
      border-radius: 999px;
      padding: 3px 12px;
      margin: 0 auto 6px;
      width: fit-content;
      min-height: 22px;
      letter-spacing: 0.4px;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }
    .status-strip.urgent {
      color: #fecaca;
      border-color: rgba(239, 68, 68, 0.88);
      background: rgba(127, 29, 29, 0.85);
      animation: pulseUrgent 0.55s infinite alternate;
    }
    @keyframes pulseUrgent {
      from { transform: scale(0.97); }
      to { transform: scale(1.04); }
    }

    /* 3 CỘT CÂN ĐỐI: CHẴN - BÁT ĐĨA - LẺ */
    .arena-row {
      position: relative;
      z-index: 10;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 134px minmax(0, 1fr);
      align-items: center;
      gap: 6px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 134px;
      position: relative;
    }

    /* =====================================================================
       SÂN KHẤU ĐĨA SỨ 3D + 4 QUÂN VỊ ĐỎ/TRẮNG 3D + BÁT SỨ KÉO NẶN
       ===================================================================== */
    .plate-arena {
      position: relative;
      width: 128px;
      height: 128px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 8;
      flex-shrink: 0;
      perspective: 520px;
    }

    /* Đĩa sứ 3D nổi khối nhiều tầng */
    .ceramic-plate {
      position: relative;
      width: 124px;
      height: 124px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 26%, #ffffff 0%, #f8fafc 52%, #cbd5e1 86%, #64748b 100%);
      box-shadow:
        0 12px 22px rgba(0, 0, 0, 0.8),
        0 4px 0 #94a3b8,
        0 7px 0 #475569,
        inset 0 3px 6px rgba(255, 255, 255, 0.98),
        inset 0 -5px 10px rgba(15, 23, 42, 0.34);
      border: 2px solid #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: box-shadow 0.3s ease, transform 0.3s ease;
    }
    .ceramic-plate.win-glow {
      box-shadow:
        0 14px 30px rgba(246, 196, 83, 0.65),
        0 4px 0 #eab308,
        0 7px 0 #a16207,
        inset 0 3px 8px #ffffff,
        0 0 30px rgba(250, 204, 21, 0.9);
    }

    .ceramic-plate-inner {
      width: 92px;
      height: 92px;
      border-radius: 50%;
      border: 1.5px solid rgba(217, 119, 6, 0.42);
      background: radial-gradient(circle at 38% 32%, #ffffff 0%, #f1f5f9 75%, #cbd5e1 100%);
      box-shadow:
        inset 0 4px 9px rgba(15, 23, 42, 0.25),
        inset 0 -2px 4px rgba(255, 255, 255, 0.9);
      position: relative;
      overflow: hidden;
      transition: opacity 0.16s ease;
    }
    /* Giấu kín quân vị khi bát đang úp hoàn toàn */
    .plate-arena.bowl-covered .ceramic-plate-inner {
      opacity: 0;
      visibility: hidden;
    }

    /* =====================================================================
       4 QUÂN VỊ 3D HAI MẶT (ĐỎ / TRẮNG) CÓ ĐỔ BÓNG & LẬT 3D
       ===================================================================== */
    .coin-slot {
      position: absolute;
      width: 26px;
      height: 26px;
      perspective: 260px;
      z-index: 6;
    }
    .coin-slot-1 { top: 14px; left: 16px; }
    .coin-slot-2 { top: 14px; right: 16px; }
    .coin-slot-3 { bottom: 14px; left: 16px; }
    .coin-slot-4 { bottom: 14px; right: 16px; }

    .coin-shadow {
      position: absolute;
      inset: 1px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(15, 23, 42, 0.68) 28%, rgba(15, 23, 42, 0) 78%);
      filter: blur(2px);
      transform: translate(2.5px, 4px);
      pointer-events: none;
    }

    .coin-3d {
      width: 26px;
      height: 26px;
      position: relative;
      transform-style: preserve-3d;
      -webkit-transform-style: preserve-3d;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
      transform: rotateX(18deg) rotateY(0deg);
    }
    .coin-3d.flipping {
      animation: coinFlip3D 0.42s linear infinite;
    }
    @keyframes coinFlip3D {
      0%   { transform: rotateX(0deg) rotateY(0deg) translateZ(0px); }
      50%  { transform: rotateX(360deg) rotateY(180deg) translateZ(6px); }
      100% { transform: rotateX(720deg) rotateY(360deg) translateZ(0px); }
    }

    .coin-face {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    /* Mặt ĐỎ (value = 1) */
    .coin-face.front-red {
      background: radial-gradient(circle at 32% 26%, #fca5a5 0%, #ef4444 35%, #b91c1c 78%, #7f1d1d 100%);
      border: 2px solid #fecaca;
      box-shadow:
        0 2px 0 #7f1d1d,
        inset 0 2px 3px rgba(255, 255, 255, 0.72),
        inset 0 -3px 4px rgba(69, 10, 10, 0.65);
      transform: translateZ(1.6px);
    }
    .coin-face.front-red::after {
      content: "";
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1px dashed rgba(254, 226, 226, 0.75);
    }
    /* Mặt TRẮNG (value = 0) */
    .coin-face.back-white {
      background: radial-gradient(circle at 32% 26%, #ffffff 0%, #f8fafc 58%, #cbd5e1 92%, #94a3b8 100%);
      border: 2px solid #ffffff;
      box-shadow:
        0 2px 0 #94a3b8,
        inset 0 2px 4px #ffffff,
        inset 0 -3px 4px rgba(51, 65, 85, 0.35);
      transform: rotateY(180deg) translateZ(1.6px);
    }
    .coin-face.back-white::after {
      content: "";
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1px dashed rgba(148, 163, 184, 0.65);
    }

    /* Ô TRÒN KẾT QUẢ VỊ 3D GÓC PHẢI TRÊN CỦA ĐĨA */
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
      font-size: 13px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 24;
      box-shadow:
        0 6px 14px rgba(0, 0, 0, 0.85),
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
       BÁT SỨ VÒM 3D + TƯƠNG TÁC KÉO NẶN BÁT BẰNG NGÓN TAY / CHUỘT
       ===================================================================== */
    .ceramic-bowl {
      position: absolute;
      inset: 0;
      margin: auto;
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background:
        radial-gradient(circle at 32% 24%, #ffffff 0%, #fef9c3 18%, #e2e8f0 52%, #94a3b8 82%, #334155 100%);
      box-shadow:
        0 14px 26px rgba(0, 0, 0, 0.82),
        0 3px 0 #475569,
        inset 0 5px 12px rgba(255, 255, 255, 0.98),
        inset 0 -10px 18px rgba(15, 23, 42, 0.65),
        0 0 0 2px rgba(253, 224, 71, 0.72);
      border: 2px solid #fef08a;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 20;
      cursor: pointer;
      touch-action: manipulation;
      transform: translate3d(0, 0, 0) rotateZ(0deg) scale(1);
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.42s ease;
      opacity: 1;
      backface-visibility: hidden;
    }
    .ceramic-bowl::before {
      content: "";
      position: absolute;
      inset: 10px;
      border-radius: 50%;
      border: 1.5px dashed rgba(180, 83, 9, 0.42);
      pointer-events: none;
    }
    .ceramic-bowl::after {
      content: "";
      position: absolute;
      top: 10px;
      left: 18px;
      width: 48px;
      height: 22px;
      border-radius: 50%;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), transparent);
      transform: rotate(-24deg);
      pointer-events: none;
    }
    .bowl-base-ring {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #7f1d1d 0%, #450a0a 65%, #1c0505 100%);
      border: 2px solid #fde047;
      box-shadow:
        inset 0 3px 7px rgba(0, 0, 0, 0.82),
        0 2px 8px rgba(0, 0, 0, 0.55),
        0 0 12px rgba(253, 224, 71, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.8px;
      font-weight: 950;
      color: #fef08a;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
      letter-spacing: 0.4px;
      line-height: 1.15;
      text-align: center;
      padding: 3px;
      pointer-events: none;
    }
    @keyframes hintPulse {
      from { transform: scale(0.95); }
      to { transform: scale(1.06); }
    }

    /* HIỆU ỨNG XÓC BÁT 3D MẠNH MẼ */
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
      transform: translate3d(96px, -78px, 0) rotateZ(28deg) scale(0.76);
      opacity: 0;
      pointer-events: none;
    }

    .hub-timer-pill {
      font-size: 11px;
      font-weight: 900;
      color: #fde68a;
      background: linear-gradient(180deg, #27272a, #18181b);
      border: 1px solid rgba(246, 196, 83, 0.62);
      padding: 2px 11px;
      border-radius: 999px;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.55);
      font-variant-numeric: tabular-nums;
    }

    /* HAI CỘT CHẴN & LẺ 3D */
    .side-col {
      min-width: 0;
      width: 100%;
      min-height: 118px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      margin-top: 0;
      padding: 10px 4px;
      border-radius: 18px;
      background: linear-gradient(180deg, rgba(24, 15, 8, 0.74) 0%, rgba(15, 10, 5, 0.88) 100%);
      border: 1.5px solid rgba(253, 224, 71, 0.36);
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(253, 224, 71, 0.16);
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      background: linear-gradient(180deg, rgba(246, 196, 83, 0.22) 0%, rgba(180, 83, 9, 0.24) 100%);
      border-color: rgba(253, 224, 71, 0.92);
      box-shadow: 0 0 16px rgba(246, 196, 83, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    }
    .side-col.winner-flash {
      border-color: #34d399;
      box-shadow: 0 0 24px rgba(52, 211, 153, 0.75), inset 0 0 14px rgba(52, 211, 153, 0.35);
      animation: winnerPulse 0.65s infinite alternate;
    }
    @keyframes winnerPulse {
      from { transform: scale(1); }
      to { transform: scale(1.03); }
    }
    .side-name {
      font-size: 20px;
      font-weight: 950;
      letter-spacing: 0.6px;
      line-height: 1.05;
    }
    .side-col.tai .side-name {
      color: #fca5a5;
      text-shadow: 0 2px 8px rgba(239, 68, 68, 0.45);
    }
    .side-col.xiu .side-name {
      color: #fde68a;
      text-shadow: 0 2px 8px rgba(245, 158, 11, 0.45);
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
    .side-players {
      font-size: 10px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    /* HÀNG 5 Ô CƯỢC VỊ 3D */
    .xd-sub-grid {
      position: relative;
      z-index: 10;
      margin-top: 8px;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      width: 94%;
      margin-left: auto;
      margin-right: auto;
    }
    .xd-sub-btn {
      min-width: 0;
      min-height: 52px;
      background: linear-gradient(180deg, rgba(18, 22, 34, 0.88) 0%, rgba(10, 12, 18, 0.94) 100%);
      border: 1.5px solid rgba(246, 196, 83, 0.4);
      border-radius: 12px;
      padding: 4px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }
    .xd-sub-btn.center-mid {
      border-color: rgba(246, 196, 83, 0.78);
      background: linear-gradient(180deg, rgba(26, 31, 46, 0.92) 0%, rgba(12, 15, 24, 0.96) 100%);
    }
    .xd-sub-btn:active {
      transform: scale(0.94);
    }
    .xd-sub-btn.selected {
      background: linear-gradient(180deg, rgba(246, 196, 83, 0.28), rgba(180, 83, 9, 0.26));
      border-color: #fde047;
      box-shadow: 0 0 12px rgba(246, 196, 83, 0.42);
    }
    .xd-sub-btn.winner-flash {
      border-color: #34d399;
      box-shadow: 0 0 18px rgba(52, 211, 153, 0.85);
      animation: winnerPulse 0.65s infinite alternate;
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

    /* CHIP BAY 3D KHI ĐẶT CƯỢC */
    .flying-chip {
      position: fixed;
      z-index: 999;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #fef08a 0%, #f59e0b 58%, #92400e 100%);
      border: 2px dashed #ffffff;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.72), inset 0 2px 3px rgba(255, 255, 255, 0.75);
      color: #111827;
      font-size: 8.5px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.42s ease;
    }

    /* THANH CHỌN CHIP TIỀN 3D */
    .controls-card {
      margin-top: 8px;
      background: rgba(18, 21, 30, 0.96);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      border-radius: 16px;
      padding: 8px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      display: block;
    }
    .chip-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .chip-btn {
      background: linear-gradient(180deg, #23293a 0%, #161a26 100%);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 3px 0 #0b0e14, inset 0 1px 0 rgba(255, 255, 255, 0.15);
      color: var(--text);
      padding: 9px 4px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      transition: transform 0.1s ease, background 0.15s ease;
    }
    .chip-btn:active {
      transform: translateY(2px) scale(0.96);
    }
    .chip-btn.active {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      color: #111827;
      border-color: #fef08a;
      box-shadow: 0 3px 0 #92400e, 0 0 12px rgba(250, 204, 21, 0.45);
    }
    .chip-btn.allin {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.48);
    }
    .chip-btn.allin.active {
      background: linear-gradient(180deg, #f87171, #b91c1c);
      color: #ffffff;
      box-shadow: 0 3px 0 #7f1d1d, 0 0 12px rgba(239, 68, 68, 0.5);
    }
    .chip-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .toast-banner {
      margin-top: 8px;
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
      margin-top: 8px;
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

    /* HIỆU ỨNG SỐ TIỀN THẮNG BAY NỔI 3D */
    .floating-win-pop {
      position: fixed;
      z-index: 1000;
      font-size: 15px;
      font-weight: 950;
      color: #6ee7b7;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95), 0 0 12px rgba(16, 185, 129, 0.85);
      pointer-events: none;
      animation: floatWinUp 1.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes floatWinUp {
      0%   { opacity: 0; transform: translate(-50%, 8px) scale(0.7); }
      20%  { opacity: 1; transform: translate(-50%, -6px) scale(1.15); }
      100% { opacity: 0; transform: translate(-50%, -44px) scale(1); }
    }
    /* ĐỔ BÓNG ĐỘNG DƯỚI BÁT KHI NẶN BÁT 3D */
    .bowl-lift-shadow {
      position: absolute;
      inset: 6px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0,0,0,0.68) 25%, rgba(0,0,0,0) 75%);
      filter: blur(6px);
      z-index: 14;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    .ceramic-bowl.dragging ~ .bowl-lift-shadow,
    .ceramic-bowl.can-peek ~ .bowl-lift-shadow {
      opacity: 0.72;
      transform: translate(6px, 10px) scale(0.95);
    }

    /* TRANG TRÍ TẾT 2026 */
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
    .controls-card, .chat-card, .top-win-card {
      background: linear-gradient(180deg, rgba(69, 10, 10, 0.94) 0%, rgba(38, 4, 6, 0.97) 100%) !important;
      border-color: rgba(253, 224, 71, 0.48) !important;
    }
    .xd-cau-panel {
      background: linear-gradient(180deg, rgba(69, 10, 10, 0.95) 0%, rgba(30, 4, 6, 0.97) 100%) !important;
      border-color: rgba(253, 224, 71, 0.6) !important;
    }
    .side-col {
      background: linear-gradient(180deg, rgba(127, 29, 29, 0.68) 0%, rgba(69, 10, 10, 0.88) 100%) !important;
      border-color: rgba(253, 224, 71, 0.48) !important;
    }
    .xd-sub-btn {
      background: linear-gradient(180deg, rgba(99, 15, 20, 0.88) 0%, rgba(45, 5, 8, 0.95) 100%) !important;
      border-color: rgba(253, 224, 71, 0.48) !important;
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
      <span>🧧 XÓC ĐĨA TẾT</span>
    </div>
    <div class="top-actions">
      <button type="button" class="sound-btn" id="soundToggleBtn" onclick="toggleSoundFX()" title="Bật/Tắt âm thanh">🔊</button>
      <div class="balance-chip">
        <span>💰</span>
        <span id="balanceDisplay">...</span>
      </div>
    </div>
  </div>

  <div class="app-wrap">
    <div class="fomo-ticker-bar">
      <span class="fomo-badge" id="fomoGameBadge">🔥 HOT</span>
      <span class="fomo-text" id="fomoTickerText">Đang đồng bộ bảng vàng 3 game 24/24...</span>
    </div>

    <div class="banner-header">
      <div class="tet-banner-tag">🌸 CHÚC MỪNG NĂM MỚI 2026 • LÌ XÌ ĐẦU XUÂN 🧧</div>
      <div class="hero-taixiu">XÓC ĐĨA TẾT</div>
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

    <!-- KHUNG BÀN CƯỢC 3D -->
    <div class="table-board" id="tableBoard">
      <canvas id="fxCanvas"></canvas>

      <div class="status-strip" id="statusStrip" style="margin-bottom: 4px;">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row">
        <!-- CỘT CHẴN -->
        <div class="side-col tai" id="colTAI" onclick="placeDirectBet('TAI', event)">
          <div class="side-name">CHẴN</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM: ĐĨA 3D + 4 QUÂN VỊ 3D + BÁT KÉO NẶN TƯƠNG TÁC -->
        <div class="center-col">
          <div class="plate-arena bowl-covered" id="plateArena">
            <div class="ceramic-plate" id="ceramicPlate">
              <div class="ceramic-plate-inner">
                <div class="coin-slot coin-slot-1">
                  <div class="coin-shadow"></div>
                  <div class="coin-3d" id="coin1"></div>
                </div>
                <div class="coin-slot coin-slot-2">
                  <div class="coin-shadow"></div>
                  <div class="coin-3d" id="coin2"></div>
                </div>
                <div class="coin-slot coin-slot-3">
                  <div class="coin-shadow"></div>
                  <div class="coin-3d" id="coin3"></div>
                </div>
                <div class="coin-slot coin-slot-4">
                  <div class="coin-shadow"></div>
                  <div class="coin-3d" id="coin4"></div>
                </div>
              </div>
            </div>

            <div class="score-badge-circle" id="scoreCircleBadge">2Đ</div>

            <div class="ceramic-bowl" id="ceramicBowl">
              <div class="bowl-base-ring">GAME BÀI<br>HUB</div>
              </div>
            <div class="bowl-lift-shadow" id="bowlLiftShadow"></div>
          </div>
          <div class="hub-timer-pill" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT LẺ -->
        <div class="side-col xiu" id="colXIU" onclick="placeDirectBet('XIU', event)">
          <div class="side-name">LẺ</div>
          <div class="side-pool" id="poolXIU">0</div>
          <div class="side-my-bet" id="myBetXIU"></div>
          <div class="side-players"><span id="cntXIU">0</span> 👤</div>
        </div>
      </div>

      <!-- HÀNG 5 Ô CƯỢC VỊ 3D -->
      <div class="xd-sub-grid">
        <button type="button" class="xd-sub-btn" id="colW4" onclick="placeDirectBet('W4', event)">
          <div class="xd-sub-icons">⚪️⚪️⚪️⚪️</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetW4"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR4" onclick="placeDirectBet('R4', event)">
          <div class="xd-sub-icons">🔴🔴🔴🔴</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetR4"></div>
        </button>
        <button type="button" class="xd-sub-btn center-mid" id="colR2W2" onclick="placeDirectBet('R2W2', event)">
          <div class="xd-sub-icons">🔴🔴⚪️⚪️</div>
          <div class="xd-sub-rate">1:2.5</div>
          <div class="xd-sub-mybet" id="myBetR2W2"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR3W1" onclick="placeDirectBet('R3W1', event)">
          <div class="xd-sub-icons">🔴🔴🔴⚪️</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetR3W1"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colW3R1" onclick="placeDirectBet('W3R1', event)">
          <div class="xd-sub-icons">⚪️⚪️⚪️🔴</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetW3R1"></div>
        </button>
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
    // BỘ TẠO ÂM THANH 3D WEB AUDIO API (CHIP, XÓC QUÂN VỊ, MỞ BÁT, THẮNG LỚN)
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
      osc.frequency.setValueAtTime(1480, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.065);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    }

    function playCoinsShakeSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const clicks = [0, 0.08, 0.17, 0.27, 0.38, 0.5];
      clicks.forEach((offset, i) => {
        const t = ctx.currentTime + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(680 + (i % 3) * 180, t);
        osc.frequency.exponentialRampToValueAtTime(240, t + 0.04);
        gain.gain.setValueAtTime(0.13, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      });
    }

    function playBowlOpenSound() {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.18);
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

    let lastSpokenRoundId = -1;
    function speakXocDiaResult(redCnt, roundId) {
      if (!soundEnabled) return;
      if (typeof roundId === "number" && lastSpokenRoundId === roundId) return;
      if (typeof roundId === "number") lastSpokenRoundId = roundId;

      let phrase = "Chẵn sấp đôi";
      if (redCnt === 4) phrase = "Tứ tử đỏ, chẵn bốn đỏ";
      else if (redCnt === 0) phrase = "Tứ tử trắng, chẵn bốn trắng";
      else if (redCnt === 3) phrase = "Lẻ ba đỏ";
      else if (redCnt === 1) phrase = "Lẻ ba trắng";

      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(phrase);
          utter.lang = "vi-VN";
          utter.rate = 1.05;
          utter.pitch = 1.05;
          const voices = window.speechSynthesis.getVoices();
          const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes("vi"));
          if (viVoice) utter.voice = viVoice;
          window.speechSynthesis.speak(utter);
        }
      } catch (e) {}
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

    function spawnBurstParticles(normX, normY, count = 28, palette = ["#fde047", "#f59e0b", "#34d399", "#ef4444", "#ffffff"]) {
      const canvas = document.getElementById("fxCanvas");
      if (!canvas) return;
      resizeFxCanvas();
      const cx = canvas.width * normX;
      const cy = canvas.height * normY;
      const dpr = window.devicePixelRatio || 1;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = (1.8 + Math.random() * 4.5) * dpr;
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
      const targetEl = document.getElementById("col" + side);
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
        chip.style.transform = \`translate(calc(-50% + \${dx}px), calc(-50% + \${dy}px)) scale(1.08) rotate(22deg)\`;
        chip.style.opacity = "0.15";
      });

      setTimeout(() => {
        if (chip.parentNode) chip.parentNode.removeChild(chip);
      }, 440);
    }

    // =====================================================================
    // DỰNG 4 QUÂN VỊ 3D 2 MẶT (ĐỎ / TRẮNG) & LẬT ĐÚNG MẶT KẾT QUẢ
    // =====================================================================
    function init3DCoins() {
      ["coin1", "coin2", "coin3", "coin4"].forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) {
          el.innerHTML = \`<div class="coin-face front-red"></div><div class="coin-face back-white"></div>\`;
          setCoinValue(id, [1, 0, 1, 0][idx], idx);
        }
      });
    }

    function setCoinValue(id, val, indexOffset = 0, roundSeed = 0) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("flipping");
      // val === 1 => mặt đỏ (rotateY = 0deg), val === 0 => mặt trắng (rotateY = 180deg)
      const baseRy = val === 1 ? 0 : 180;
      const hash = ((roundSeed * 31 + indexOffset * 17) % 29) - 14;
      const zAngles = [-14 + hash, 16 - hash, 12 + hash, -18 - hash];
      const rz = zAngles[indexOffset % zAngles.length];
      const tiltX = indexOffset % 2 === 0 ? 18 : -16;
      const jitterX = ((roundSeed + indexOffset * 7) % 5) - 2;
      const jitterY = ((roundSeed * 3 + indexOffset * 5) % 5) - 2;
      el.style.transform = \`translate3d(\${jitterX}px, \${jitterY}px, 2px) rotateZ(\${rz}deg) rotateX(\${tiltX}deg) rotateY(\${baseRy}deg)\`;
    }

    function setAllCoinsFlipping(isFlipping) {
      ["coin1", "coin2", "coin3", "coin4"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (isFlipping) el.classList.add("flipping");
        else el.classList.remove("flipping");
      });
    }

    // =====================================================================
    // TƯƠNG TÁC MỞ BÁT TỰ ĐỘNG & CHẠM MỞ NHANH (KHÔNG KÉO NẶN BÁT)
    // =====================================================================
    let bowlManuallyOpened = false;
    let resultRevealTimer = null;

    function initBowlDragInteraction() {
      const bowl = document.getElementById("ceramicBowl");
      if (!bowl) return;
      bowl.addEventListener("click", () => {
        if (!serverState || serverState.phase !== "RESULT") return;
        if (!lockedResultByRound.has(serverState.roundId)) return;
        if (bowlManuallyOpened || bowl.classList.contains("opened")) return;
        if (resultRevealTimer) {
          clearTimeout(resultRevealTimer);
          resultRevealTimer = null;
        }
        revealBowlNow(true);
      });
    }

    function clearWinnerHighlights() {
      ["TAI", "XIU", "W4", "R4", "R3W1", "W3R1", "R2W2"].forEach((k) => {
        const el = document.getElementById("col" + k);
        if (el) el.classList.remove("winner-flash");
      });
    }

    function applyWinnerHighlights(coins) {
      clearWinnerHighlights();
      if (!Array.isArray(coins) || coins.length !== 4) return;
      const redCnt = coins.reduce((s, v) => s + v, 0);
      const isEven = redCnt % 2 === 0;
      const mainEl = document.getElementById(isEven ? "colTAI" : "colXIU");
      if (mainEl) mainEl.classList.add("winner-flash");

      let subKey = "R2W2";
      if (redCnt === 0) subKey = "W4";
      else if (redCnt === 4) subKey = "R4";
      else if (redCnt === 3) subKey = "R3W1";
      else if (redCnt === 1) subKey = "W3R1";
      const subEl = document.getElementById("col" + subKey);
      if (subEl) subEl.classList.add("winner-flash");
    }

    function spawnFloatingWinPop(text) {
      const arena = document.getElementById("plateArena");
      if (!arena) return;
      const rect = arena.getBoundingClientRect();
      const el = document.createElement("div");
      el.className = "floating-win-pop";
      el.textContent = text;
      el.style.left = (rect.left + rect.width / 2) + "px";
      el.style.top = (rect.top + rect.height / 2) + "px";
      document.body.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 1400);
    }

    function revealBowlNow(fromUserAction = false) {
      const bowl = document.getElementById("ceramicBowl");
      const arena = document.getElementById("plateArena");
      const scoreCircle = document.getElementById("scoreCircleBadge");
      const plate = document.getElementById("ceramicPlate");
      if (!bowl) return;

      const verifiedCoins = serverState ? lockedResultByRound.get(serverState.roundId) : null;
      if (!verifiedCoins || verifiedCoins.length !== 4) return;

      const wasClosed = !bowl.classList.contains("opened");
      bowlManuallyOpened = true;
      if (arena) arena.classList.remove("bowl-covered");
      bowl.style.transform = "";
      bowl.classList.add("opened");
      scoreCircle.classList.add("visible");

      if (wasClosed) {
        playBowlOpenSound();
        if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("medium");
        applyWinnerHighlights(verifiedCoins);
        const redCnt = verifiedCoins.reduce((s, v) => s + v, 0);
        speakXocDiaResult(redCnt, serverState ? serverState.roundId : -1);
        const isEven = redCnt % 2 === 0;
        if (plate) plate.classList.add("win-glow");
        spawnBurstParticles(isEven ? 0.2 : 0.8, 0.38, 26, isEven ? ["#ef4444", "#fde047", "#ffffff"] : ["#fde047", "#38bdf8", "#ffffff"]);
        if (redCnt === 4 || redCnt === 0) {
          spawnBurstParticles(0.5, 0.34, 42, ["#fde047", "#f59e0b", "#ef4444", "#ffffff"]);
        }
      }

      if (serverState && serverState.settlement && lastSettledRound !== serverState.roundId) {
        lastSettledRound = serverState.roundId;
        const st = serverState.settlement;
        if (st.payout > 0) {
          setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
          spawnFloatingWinPop("+" + fmtMoney(st.payout));
          playWinFanfareSound();
          spawnBurstParticles(0.5, 0.42, 46, ["#34d399", "#fde047", "#f59e0b", "#ffffff"]);
          if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        } else if (st.totalBet > 0) {
          setToast(\`😢 Chưa may mắn phiên này (-\${fmtMoney(st.totalBet)})\`, "lose");
        }
        bumpLeaderboardOnRoundResult();
      }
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

    let selectedChip = 10000;
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let lockedResultByRound = new Map();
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

    function getXocDiaSymbolInfo(item) {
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

      playChipSound();
      animateFlyingChip(side, getChipShortLabel(chosenChip), clickEvent);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      setToast(\`✅ Cược \${XD_SIDE_NAMES[side] || side} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      lastBetSubmitTs = Date.now();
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
          if (data.state) {
            const clk = computeMonotonicClock();
            data.state.roundId = clk.roundId;
            data.state.elapsedInRound = clk.elapsed;
            data.state.phase = clk.phase;
            data.state.timeLeft = clk.timeLeft;
            data.state.canBet = clk.canBet;
            applyServerStateSafely(data.state);
          }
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
      setAllCoinsFlipping(true);
      playCoinsShakeSound();
      setTimeout(() => setAllCoinsFlipping(false), 680);
    }

    function applyLockedCoinsToPlate(coins) {
      if (!Array.isArray(coins) || coins.length !== 4) return;
      coins.forEach((v, i) => {
        setCoinValue("coin" + (i + 1), v, i, serverState ? serverState.roundId : i);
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
      document.getElementById("myBetTAI").textContent = myTAI > 0 ? \`\${fmtNum(myTAI)}đ\` : "";
      document.getElementById("myBetXIU").textContent = myXIU > 0 ? \`\${fmtNum(myXIU)}đ\` : "";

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
      const arena = document.getElementById("plateArena");
      const plate = document.getElementById("ceramicPlate");
      const scoreCircle = document.getElementById("scoreCircleBadge");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        bowlManuallyOpened = false;
        if (resultRevealTimer) {
          clearTimeout(resultRevealTimer);
          resultRevealTimer = null;
        }
        bowl.classList.remove("opened", "can-peek");
        bowl.style.transform = "";
        if (arena) arena.classList.add("bowl-covered");
        if (plate) plate.classList.remove("win-glow");
        scoreCircle.classList.remove("visible");
        clearWinnerHighlights();
        setToast("");
        if (serverState.phase === "BETTING") {
          triggerSingleBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        bowlManuallyOpened = false;
        bowl.classList.remove("opened", "can-peek");
        bowl.style.transform = "";
        if (arena) arena.classList.add("bowl-covered");
        if (plate) plate.classList.remove("win-glow");
        scoreCircle.classList.remove("visible");
        clearWinnerHighlights();

        if (serverState.elapsedInRound < 6) {
          statusEl.classList.remove("hidden", "urgent");
          statusEl.textContent = "BẮT ĐẦU CƯỢC";
        } else if (!serverState.canBet) {
          statusEl.classList.remove("hidden");
          statusEl.classList.add("urgent");
          statusEl.textContent = "NGỪNG NHẬN CƯỢC";
        } else {
          statusEl.classList.add("hidden");
          statusEl.classList.remove("urgent");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;
      } else {
        const verifiedCoins = lockedResultByRound.get(serverState.roundId);
        if (verifiedCoins && verifiedCoins.length === 4) {
          applyLockedCoinsToPlate(verifiedCoins);

          if (!bowlManuallyOpened) {
            statusEl.classList.remove("hidden", "urgent");
            statusEl.textContent = "MỞ BÁT KẾT QUẢ";
            if (!resultRevealTimer) {
              resultRevealTimer = setTimeout(() => {
                if (!bowlManuallyOpened) revealBowlNow(false);
              }, 1100);
            }
          } else {
            statusEl.classList.add("hidden");
            revealBowlNow(false);
          }
        } else {
          statusEl.classList.remove("hidden", "urgent");
          statusEl.textContent = "CHUẨN BỊ MỞ BÁT...";
          bowl.classList.remove("opened", "can-peek");
          if (arena) arena.classList.add("bowl-covered");
          scoreCircle.classList.remove("visible");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;
      }

      renderChips();

      if (typeof serverState.balance === "number") {
        document.getElementById("balanceDisplay").textContent = fmtMoney(serverState.balance);
      }
      if (serverState.history && (serverState.phase === "BETTING" || bowlManuallyOpened)) {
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

      // Khóa chặt đơn điệu: không bao giờ cho phép lùi phiên hoặc tăng ngược số giây
      if (lastMonotonicRound !== -1 && roundId < lastMonotonicRound) {
        return {
          roundId: lastMonotonicRound,
          elapsed: lastMonotonicPhase === "BETTING" ? (30 - lastMonotonicTimeLeft) : (40 - lastMonotonicTimeLeft),
          phase: lastMonotonicPhase,
          timeLeft: lastMonotonicTimeLeft,
          canBet: lastMonotonicPhase === "BETTING" && lastMonotonicTimeLeft > 5
        };
      }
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

    let lastBetSubmitTs = 0;
    async function syncServerState(force = false) {
      if ((isSubmitting || pendingBetsCount > 0 || (Date.now() - lastBetSubmitTs < 1800)) && !force) return;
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
          const reqEnd = Date.now();
          const rtt = reqEnd - reqStart;
          if (typeof data.state.serverNow === "number" && rtt < 2500) {
            const measuredOffset = (data.state.serverNow + Math.floor(rtt / 2)) - reqEnd;
            if (!hasCalibratedClock) {
              serverTimeOffsetMs = measuredOffset;
              hasCalibratedClock = true;
            } else {
              const drift = measuredOffset - serverTimeOffsetMs;
              // Chỉ hiệu chỉnh nhẹ nếu lệch lớn hơn 900ms để số giây đếm đều 1s/nhịp, không nhảy giật
              if (Math.abs(drift) > 2000) {
                serverTimeOffsetMs += Math.round(drift * 0.35);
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
          applyServerStateSafely(incoming);
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState) return;
      const clk = computeMonotonicClock();

      if (
        serverState.roundId !== clk.roundId ||
        serverState.phase !== clk.phase ||
        serverState.timeLeft !== clk.timeLeft ||
        serverState.canBet !== clk.canBet
      ) {
        const roundChanged = serverState.roundId !== clk.roundId;
        serverState.roundId = clk.roundId;
        serverState.elapsedInRound = clk.elapsed;
        serverState.phase = clk.phase;
        serverState.timeLeft = clk.timeLeft;
        serverState.canBet = clk.canBet;
        if (roundChanged) {
          serverState.coins = null;
          serverState.coinsRoundId = null;
          serverState.settlement = null;
        }
        if (lockedResultByRound.has(clk.roundId)) {
          serverState.coins = lockedResultByRound.get(clk.roundId);
          serverState.coinsRoundId = clk.roundId;
        }
        updateUI();
      }
    }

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
    let globalBigWins = [];
    let bigWinDisplayIndex = 0;
    let lastShownBigWinId = "";

    function renderGlobalBigWinTicker() {
      const textEl = document.getElementById("fomoTickerText");
      const badgeEl = document.getElementById("fomoGameBadge");
      if (!textEl) return;

      const list = (serverState && Array.isArray(serverState.globalBigWins) && serverState.globalBigWins.length)
        ? serverState.globalBigWins
        : globalBigWins;

      if (!list || !list.length) return;
      globalBigWins = list;

      let item = list[bigWinDisplayIndex % list.length];
      if (list[0] && list[0].id && list[0].id !== lastShownBigWinId) {
        item = list[0];
        lastShownBigWinId = list[0].id;
        bigWinDisplayIndex = 1;
      } else {
        bigWinDisplayIndex = (bigWinDisplayIndex + 1) % list.length;
      }

      const gameTag = item.gameLabel || "XÓC ĐĨA";
      const amtStr = Number(item.amount || 0).toLocaleString("vi-VN") + "đ";
      if (badgeEl) {
        badgeEl.textContent = item.game === "TAIXIU" ? "🎲 TÀI XỈU" : (item.game === "LONGHO" ? "🐉 LONG HỔ" : "⚪ XÓC ĐĨA");
      }
      textEl.style.opacity = "0.35";
      setTimeout(() => {
        textEl.textContent = item.user + " thắng lớn +" + amtStr;
        textEl.style.opacity = "1";
      }, 160);
    }

    function announceSessionTopWinner(roundId, name, sideText, amountVal, extraTag = "") {
      if (lastAnnouncedTopSessionRound === roundId) return;
      lastAnnouncedTopSessionRound = roundId;
      const amtStr = Number(amountVal || 0).toLocaleString("vi-VN") + "đ";
      const textEl = document.getElementById("fomoTickerText");
      const badgeEl = document.getElementById("fomoGameBadge");
      if (badgeEl) badgeEl.textContent = "⚪ XÓC ĐĨA";
      if (textEl) {
        textEl.style.opacity = "0.35";
        setTimeout(() => {
          textEl.textContent = name + " thắng lớn +" + amtStr;
          textEl.style.opacity = "1";
        }, 160);
      }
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
          desc: \`bệt \${last === 1 ? "chẵn" : "lẻ"} \${streak} tay\`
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
      const isResultPhase = serverState && serverState.phase === "RESULT" && Array.isArray(verifiedCoins) && bowlManuallyOpened;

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
            \`nổ tứ tử \${desc} x14.5 \${emotion}\`,
            \`húp tứ \${desc} ấm \${amt}\`,
            \`ra \${desc} thật kìa ăn đậm luôn\`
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
        () => \`\${s} \${amt} r chờ nặn bát thôi\`,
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

      const lower = val.toLowerCase();
      if (lower.includes("chẵn") || lower.includes("lẻ") || lower.startsWith("c") || lower.startsWith("l") || lower.includes("cầu")) {
        setTimeout(() => {
          const responder = pickRandomUser(myName);
          const isMentionChan = lower.includes("chẵn") || /^c(\s|\d|$)/.test(lower);
          const replyText = isMentionChan
            ? \`@\${myName} chuẩn luôn, t cũng đang kết chẵn tay này\`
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
      if (!serverState || serverState.phase !== "BETTING" || !serverState.canBet) return;
      if (activeRoundBotBets.roundId !== serverState.roundId) {
        activeRoundBotBets = { roundId: serverState.roundId, bettedBots: new Set(), bets: [] };
      }
      // Mỗi nhịp có 4-8 bot trong 100 con bot ảo vào tiền theo từng phân khúc
      const count = 5 + Math.floor(Math.random() * 5);
      const sideChoices = ["TAI", "XIU", "TAI", "XIU", "TAI", "XIU", "R2W2", "R3W1", "W3R1", "R4", "W4"];
      for (let i = 0; i < count; i++) {
        const bot = BOT_PROFILES[Math.floor(Math.random() * BOT_PROFILES.length)];
        if (activeRoundBotBets.bettedBots.has(bot.name) && Math.random() < 0.7) continue;
        activeRoundBotBets.bettedBots.add(bot.name);

        const side = sideChoices[Math.floor(Math.random() * sideChoices.length)];
        let chipPool = [50000, 100000, 200000, 300000];
        if (bot.style === "high") chipPool = [1000000, 2000000, 3000000, 5000000, 8000000];
        else if (bot.style === "mid") chipPool = [200000, 500000, 1000000, 1500000];

        const betAmt = (side === "R4" || side === "W4")
          ? pickOne([50000, 100000, 200000, 500000])
          : pickOne(chipPool);
        activeRoundBotBets.bets.push({ name: bot.name, side, amount: betAmt });

        // Không cộng dồn trực tiếp vào serverState.poolTAI/poolXIU ở client để tránh bị nhảy tiền khi sync server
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
      if (serverState && Array.isArray(serverState.topWinners) && serverState.topWinners.length) {
        topWinners = serverState.topWinners.map((x) => ({ name: x.name, amount: Number(x.amount || 0) }));
      }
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
      const verifiedCoins = lockedResultByRound.get(serverState.roundId);
      if (!verifiedCoins || verifiedCoins.length !== 4) return;
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const redCnt = verifiedCoins.reduce((s, v) => s + v, 0);
      const isEven = redCnt % 2 === 0;

      // Đảm bảo mỗi phiên luôn có đủ lượt đặt của các bot ảo
      if (activeRoundBotBets.roundId !== serverState.roundId || activeRoundBotBets.bets.length < 15) {
        const existingBets = activeRoundBotBets.roundId === serverState.roundId ? [...activeRoundBotBets.bets] : [];
        const usedSet = new Set(existingBets.map(b => b.name));
        const sideChoices = ["TAI", "XIU", "TAI", "XIU", "R2W2", "R3W1", "W3R1", "R4", "W4"];
        while (existingBets.length < 26) {
          const bot = BOT_PROFILES[Math.floor(Math.random() * BOT_PROFILES.length)];
          if (usedSet.has(bot.name)) continue;
          usedSet.add(bot.name);
          const bSide = pickOne(sideChoices);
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
        let won = 0;
        if (b.side === "TAI" && isEven) won = Math.floor(b.amount * 1.95);
        else if (b.side === "XIU" && !isEven) won = Math.floor(b.amount * 1.95);
        else if (b.side === "W4" && redCnt === 0) won = Math.floor(b.amount * 14.5);
        else if (b.side === "R4" && redCnt === 4) won = Math.floor(b.amount * 14.5);
        else if (b.side === "R3W1" && redCnt === 3) won = Math.floor(b.amount * 3.95);
        else if (b.side === "W3R1" && redCnt === 1) won = Math.floor(b.amount * 3.95);
        else if (b.side === "R2W2" && redCnt === 2) won = Math.floor(b.amount * 2.5);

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

      const winLabel = redCnt === 4 ? "4 ĐỎ" : redCnt === 0 ? "4 TRẮNG" : (isEven ? "CHẴN" : "LẺ");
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
        announceSessionTopWinner(serverState.roundId, maxWinnerName, winLabel, maxWinnerAmount);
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
      init3DCoins();
      initBowlDragInteraction();
      (function spawnTetPetals() {
        const layer = document.getElementById("tetPetalsLayer");
        if (!layer) return;
        const icons = ["🌼", "🌸", "🧧", "✨"];
        let html = "";
        for (let i = 0; i < 16; i++) {
          const left = Math.round(Math.random() * 98);
          const delay = (Math.random() * 8).toFixed(2);
          const dur = (7 + Math.random() * 6).toFixed(2);
          const icon = icons[i % icons.length];
          html += \`<span class="tet-petal" style="left:\${left}%;animation-delay:\${delay}s;animation-duration:\${dur}s;">\${icon}</span>\`;
        }
        layer.innerHTML = html;
      })();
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

      syncServerState(true).then(() => {
        renderTopWinners();
        renderGlobalBigWinTicker();
      });
      let lastTriggeredBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 40;
        if ((mod === 30 || mod === 0) && lastTriggeredBoundarySec !== estServerSec) {
          lastTriggeredBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            renderTopWinners();
            renderGlobalBigWinTicker();
            bumpLeaderboardOnRoundResult();
            if (mod === 30 && serverState && !serverState.settlement) {
              setTimeout(() => syncServerState(true).then(() => bumpLeaderboardOnRoundResult()), 350);
            }
          });
        }
      }, 150);
      setInterval(() => {
        syncServerState().then(() => {
          renderTopWinners();
          bumpLeaderboardOnRoundResult();
        });
      }, 1000);
      setInterval(renderGlobalBigWinTicker, 3200);
      setInterval(simulateBotPlayTick, 1500);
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

const XD_SERVER_BOT_PROFILES = [
  { name: "Tay666668", baseBank: 48500000, style: "high" },
  { name: "tayphu500k", baseBank: 45600000, style: "high" },
  { name: "lungmat5885", baseBank: 42700000, style: "mid" },
  { name: "hoai0171286", baseBank: 39800000, style: "high" },
  { name: "haixin2chuc", baseBank: 36900000, style: "mid" },
  { name: "Anhminhbao1", baseBank: 34000000, style: "high" },
  { name: "traihn1991", baseBank: 31100000, style: "mid" },
  { name: "baolamMamam", baseBank: 28200000, style: "low" },
  { name: "choxincaitetton", baseBank: 25300000, style: "mid" },
  { name: "the-ky", baseBank: 22400000, style: "high" },
  { name: "linhgl021", baseBank: 19500000, style: "mid" },
  { name: "vtdaivip", baseBank: 18200000, style: "high" },
  { name: "Bomalkam", baseBank: 16800000, style: "mid" },
  { name: "KhongMinh369", baseBank: 15400000, style: "high" },
  { name: "ggggghhvgvvv", baseBank: 14100000, style: "low" },
  { name: "Bulonnghena", baseBank: 13200000, style: "mid" },
  { name: "chinecon1234999", baseBank: 12500000, style: "mid" },
  { name: "thichconcugicu", baseBank: 11800000, style: "low" },
  { name: "gamelol2024", baseBank: 11100000, style: "mid" },
  { name: "cmbohup", baseBank: 10500000, style: "high" },
  { name: "6368locss", baseBank: 9900000, style: "mid" },
  { name: "minhquan88", baseBank: 9400000, style: "mid" },
  { name: "datvip99", baseBank: 8900000, style: "high" },
  { name: "tuanae123", baseBank: 8400000, style: "low" },
  { name: "hungpro79", baseBank: 8000000, style: "mid" },
  { name: "namtayto", baseBank: 7600000, style: "high" },
  { name: "kietsoicau", baseBank: 7200000, style: "mid" },
  { name: "longbep68", baseBank: 6850000, style: "mid" },
  { name: "phongallin", baseBank: 6500000, style: "high" },
  { name: "duy9x_hn", baseBank: 6200000, style: "low" },
  { name: "hoangtucaukeo", baseBank: 5900000, style: "mid" },
  { name: "thangbacty", baseBank: 5600000, style: "high" },
  { name: "thanhvinh88", baseBank: 5350000, style: "mid" },
  { name: "quocbao79", baseBank: 5100000, style: "mid" },
  { name: "trungkiencau", baseBank: 4850000, style: "low" },
  { name: "hieudepzai99", baseBank: 4600000, style: "mid" },
  { name: "cuongvip68", baseBank: 4400000, style: "high" },
  { name: "phucan86", baseBank: 4200000, style: "mid" },
  { name: "sonlam92", baseBank: 4000000, style: "low" },
  { name: "tuananh_sg", baseBank: 3850000, style: "mid" },
  { name: "minhduc_hn", baseBank: 3700000, style: "mid" },
  { name: "haiyen95", baseBank: 3550000, style: "low" },
  { name: "ngocanh_vip", baseBank: 3400000, style: "high" },
  { name: "khangpro88", baseBank: 3250000, style: "mid" },
  { name: "datpham79", baseBank: 3100000, style: "mid" },
  { name: "vuonggia68", baseBank: 2980000, style: "high" },
  { name: "binhgold99", baseBank: 2850000, style: "mid" },
  { name: "tinhtam86", baseBank: 2720000, style: "low" },
  { name: "locphat6868", baseBank: 2600000, style: "mid" },
  { name: "thanhtung90", baseBank: 2480000, style: "mid" }
];

function xdDetHash32(seed) {
  let h = (seed ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

// Engine bot Xóc Đĩa chạy tự động 24/24 trên server (không phụ thuộc có người mở game hay không)
function getDeterministicXdRoundBotActivity(roundId, maxElapsedSec = 25) {
  const effectiveSec = Math.max(0, Math.min(maxElapsedSec, SHARED_BET_WINDOW - SHARED_LOCK_LAST));
  const totalBots = 26 + (xdDetHash32(roundId * 41 + 9) % 14);
  const usedIdx = new Set();
  const bets = [];

  let ambientChan = 0;
  let ambientLe = 0;
  let ambientCntChan = 0;
  let ambientCntLe = 0;

  const sideTable = ["TAI", "XIU", "TAI", "XIU", "R2W2", "R3W1", "W3R1", "R4", "W4"];
  const highChips = [1500000, 2500000, 4000000, 6000000, 9000000];
  const midChips = [300000, 500000, 1000000, 2000000];
  const lowChips = [50000, 100000, 200000, 300000];
  const specialChips = [50000, 100000, 200000, 500000];

  for (let i = 0; i < totalBots; i++) {
    const h1 = xdDetHash32(roundId * 1013 + i * 89 + 11);
    let bIdx = h1 % XD_SERVER_BOT_PROFILES.length;
    while (usedIdx.has(bIdx)) {
      bIdx = (bIdx + 1) % XD_SERVER_BOT_PROFILES.length;
    }
    usedIdx.add(bIdx);

    const secPlaced = xdDetHash32(roundId * 2029 + i * 59 + 17) % 25;
    if (secPlaced > effectiveSec) continue;

    const bot = XD_SERVER_BOT_PROFILES[bIdx];
    const h2 = xdDetHash32(roundId * 3041 + i * 73 + 23);
    const side = sideTable[h2 % sideTable.length];

    let amount = 100000;
    if (side === "R4" || side === "W4") {
      amount = specialChips[(h2 >>> 4) % specialChips.length];
    } else if (bot.style === "high") {
      amount = highChips[(h2 >>> 4) % highChips.length];
    } else if (bot.style === "mid") {
      amount = midChips[(h2 >>> 4) % midChips.length];
    } else {
      amount = lowChips[(h2 >>> 4) % lowChips.length];
    }

    bets.push({ name: bot.name, side, amount, secPlaced });
    if (side === "TAI" || side === "W4" || side === "R4" || side === "R2W2") {
      ambientChan += amount;
      if (side === "TAI") ambientCntChan += 1;
    } else {
      ambientLe += amount;
      if (side === "XIU") ambientCntLe += 1;
    }
  }

  return { ambientChan, ambientLe, ambientCntChan, ambientCntLe, bets };
}

function getAmbientXocDiaPoolStats(roundId, elapsedInRound) {
  const act = getDeterministicXdRoundBotActivity(roundId, elapsedInRound);
  return {
    ambientChan: act.ambientChan,
    ambientLe: act.ambientLe,
    ambientCntChan: act.ambientCntChan,
    ambientCntLe: act.ambientCntLe,
  };
}

// Hệ thống thông báo thắng lớn chung cả 3 game (Xóc Đĩa - Tài Xỉu - Long Hổ)
const XD_GLOBAL_BIG_WIN_KV_KEY = "GLOBAL_BIG_WIN_FEED_V1";
const XD_BIG_WIN_THRESHOLD = 1000000;
let MEMORY_XD_GLOBAL_BIG_WINS = [];

export async function publishXocDiaGlobalBigWin(entry, env) {
  if (!entry || !entry.user || Number(entry.amount || 0) < XD_BIG_WIN_THRESHOLD) return;
  const gameCode = String(entry.game || "XOCDIA").toUpperCase();
  const gameLabelMap = {
    XOCDIA: "XÓC ĐĨA",
    TAIXIU: "TÀI XỈU",
    LONGHO: "LONG HỔ",
  };
  const normalized = {
    id: entry.id || `${gameCode}_${entry.roundId || Date.now()}_${entry.user}`,
    game: gameCode,
    gameLabel: entry.gameLabel || gameLabelMap[gameCode] || gameCode,
    user: String(entry.user),
    amount: Math.floor(Number(entry.amount || 0)),
    roundId: entry.roundId || 0,
    ts: entry.ts || Date.now(),
  };

  let feed = await getSharedGlobalBigWinsForXocDia(env, true);
  if (feed.some((x) => x.id === normalized.id)) return;

  feed = [normalized, ...feed]
    .sort((a, b) => (b.ts || 0) - (a.ts || 0))
    .slice(0, 25);

  MEMORY_XD_GLOBAL_BIG_WINS = feed;
  if (env && env.BOT_KV) {
    try {
      await env.BOT_KV.put(XD_GLOBAL_BIG_WIN_KV_KEY, JSON.stringify(feed), { expirationTtl: 86400 });
    } catch (e) {}
  }
}

async function getSharedGlobalBigWinsForXocDia(env, rawOnly = false) {
  if (env && env.BOT_KV) {
    try {
      const stored = await env.BOT_KV.get(XD_GLOBAL_BIG_WIN_KV_KEY, { type: "json" });
      if (Array.isArray(stored) && stored.length) {
        MEMORY_XD_GLOBAL_BIG_WINS = stored;
      }
    } catch (e) {}
  }
  if (rawOnly) return MEMORY_XD_GLOBAL_BIG_WINS;

  const nowSec = Math.floor(Date.now() / 1000);
  const syntheticFeed = [];

  // 1. Thắng lớn 24/24 từ các phiên Xóc Đĩa gần nhất
  const curXdRound = 7000000 + Math.floor(nowSec / SHARED_ROUND_CYCLE);
  const lastDoneXd = (nowSec % SHARED_ROUND_CYCLE) >= SHARED_BET_WINDOW ? curXdRound : curXdRound - 1;
  for (let r = lastDoneXd; r >= lastDoneXd - 3; r--) {
    const coins = await getDeterministicXocDiaCoins(r, env);
    const redCnt = coins.reduce((s, v) => s + v, 0);
    const isEven = redCnt % 2 === 0;
    const act = getDeterministicXdRoundBotActivity(r, SHARED_BET_WINDOW);
    let topBot = null;
    let topWon = 0;
    for (const b of act.bets) {
      let won = 0;
      if (b.side === "TAI" && isEven) won = Math.floor(b.amount * 1.95);
      else if (b.side === "XIU" && !isEven) won = Math.floor(b.amount * 1.95);
      else if (b.side === "W4" && redCnt === 0) won = Math.floor(b.amount * 14.5);
      else if (b.side === "R4" && redCnt === 4) won = Math.floor(b.amount * 14.5);
      else if (b.side === "R3W1" && redCnt === 3) won = Math.floor(b.amount * 3.95);
      else if (b.side === "W3R1" && redCnt === 1) won = Math.floor(b.amount * 3.95);
      else if (b.side === "R2W2" && redCnt === 2) won = Math.floor(b.amount * 2.5);
      if (won > topWon) {
        topWon = won;
        topBot = b.name;
      }
    }
    if (topBot && topWon >= XD_BIG_WIN_THRESHOLD) {
      syntheticFeed.push({
        id: `XD_${r}_${topBot}`,
        game: "XOCDIA",
        gameLabel: "XÓC ĐĨA",
        user: topBot,
        amount: topWon,
        roundId: r,
        ts: (r - 7000000) * SHARED_ROUND_CYCLE * 1000 + 30000,
      });
    }
  }

  // 2. Thắng lớn liên thông 24/24 từ Tài Xỉu & Long Hổ
  const otherGames = [
    { game: "TAIXIU", gameLabel: "TÀI XỈU", salt: 7717 },
    { game: "LONGHO", gameLabel: "LONG HỔ", salt: 8831 },
  ];
  for (const og of otherGames) {
    for (let k = 0; k < 3; k++) {
      const r = lastDoneXd - k;
      const h = xdDetHash32(r * og.salt + 101);
      const bot = XD_SERVER_BOT_PROFILES[h % 35];
      const mult = 2 + ((h >>> 8) % 8);
      const amt = mult * 1000000 + (((h >>> 12) % 9) * 100000);
      syntheticFeed.push({
        id: `${og.game}_${r}_${bot.name}`,
        game: og.game,
        gameLabel: og.gameLabel,
        user: bot.name,
        amount: amt,
        roundId: r,
        ts: (r - 7000000) * SHARED_ROUND_CYCLE * 1000 + 29000 - k * 1000,
      });
    }
  }

  const mergedMap = new Map();
  for (const item of [...MEMORY_XD_GLOBAL_BIG_WINS, ...syntheticFeed]) {
    if (!mergedMap.has(item.id)) {
      mergedMap.set(item.id, item);
    }
  }

  return Array.from(mergedMap.values())
    .sort((a, b) => (b.ts || 0) - (a.ts || 0))
    .slice(0, 15);
}

// BXH Top Thắng 24/24 cập nhật tự động trên server kể cả khi không ai vào game
async function get247XocDiaBotLeaderboard(currentRoundId, includeCurrent, env) {
  const bankMap = new Map();
  for (const b of XD_SERVER_BOT_PROFILES) {
    bankMap.set(b.name, b.baseBank);
  }

  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const startRound = endRound - 23;
  for (let r = startRound; r <= endRound; r++) {
    const coins = await getDeterministicXocDiaCoins(r, env);
    const redCnt = coins.reduce((s, v) => s + v, 0);
    const isEven = redCnt % 2 === 0;
    const act = getDeterministicXdRoundBotActivity(r, SHARED_BET_WINDOW);
    for (const bet of act.bets) {
      let won = 0;
      if (bet.side === "TAI" && isEven) won = Math.floor(bet.amount * 1.95);
      else if (bet.side === "XIU" && !isEven) won = Math.floor(bet.amount * 1.95);
      else if (bet.side === "W4" && redCnt === 0) won = Math.floor(bet.amount * 14.5);
      else if (bet.side === "R4" && redCnt === 4) won = Math.floor(bet.amount * 14.5);
      else if (bet.side === "R3W1" && redCnt === 3) won = Math.floor(bet.amount * 3.95);
      else if (bet.side === "W3R1" && redCnt === 1) won = Math.floor(bet.amount * 3.95);
      else if (bet.side === "R2W2" && redCnt === 2) won = Math.floor(bet.amount * 2.5);
      const delta = won > 0 ? (won - bet.amount) : -bet.amount;
      const prev = bankMap.get(bet.name) || 500000;
      bankMap.set(bet.name, Math.max(250000, prev + delta));
    }
  }

  return Array.from(bankMap.entries())
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);
}

// Hàm chạy nền 24/24 cho Cloudflare Worker Cron Trigger (`scheduled`)
export async function runXocDiaBackgroundTick247(env, deps) {
  const clock = getSharedRoundClock();
  const prevRoundId = clock.roundId - 1;
  const targetRound = clock.phase === "RESULT" ? clock.roundId : prevRoundId;

  const coins = await getDeterministicXocDiaCoins(targetRound, env);
  const redCnt = coins.reduce((s, v) => s + v, 0);
  const isEven = redCnt % 2 === 0;
  const act = getDeterministicXdRoundBotActivity(targetRound, SHARED_BET_WINDOW);
  let maxBot = "";
  let maxWon = 0;
  for (const b of act.bets) {
    let won = 0;
    if (b.side === "TAI" && isEven) won = Math.floor(b.amount * 1.95);
    else if (b.side === "XIU" && !isEven) won = Math.floor(b.amount * 1.95);
    else if (b.side === "W4" && redCnt === 0) won = Math.floor(b.amount * 14.5);
    else if (b.side === "R4" && redCnt === 4) won = Math.floor(b.amount * 14.5);
    else if (b.side === "R3W1" && redCnt === 3) won = Math.floor(b.amount * 3.95);
    else if (b.side === "W3R1" && redCnt === 1) won = Math.floor(b.amount * 3.95);
    else if (b.side === "R2W2" && redCnt === 2) won = Math.floor(b.amount * 2.5);
    if (won > maxWon) {
      maxWon = won;
      maxBot = b.name;
    }
  }
  if (maxBot && maxWon >= XD_BIG_WIN_THRESHOLD) {
    await publishXocDiaGlobalBigWin({
      id: `XD_${targetRound}_${maxBot}`,
      game: "XOCDIA",
      gameLabel: "XÓC ĐĨA",
      user: maxBot,
      amount: maxWon,
      roundId: targetRound,
      ts: Date.now(),
    }, env);
  }

  if (deps && typeof deps.loadBotConfig === "function") {
    const config = await deps.loadBotConfig(env);
    const ledger = await getSharedXocDiaLedger(prevRoundId, env);
    for (const uid of Object.keys(ledger.users || {})) {
      if (!ledger.users[uid].settled) {
        await settleUserForXocDiaRoundIfNeeded(
          prevRoundId,
          uid,
          ledger,
          config,
          env,
          deps.getUserBalance,
          deps.setUserBalance
        );
      }
    }
  }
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
      if (payout >= XD_BIG_WIN_THRESHOLD) {
        const safeUser = String(userId).startsWith("guest") ? "Khách_VIP" : `Player_${String(userId).slice(-4)}`;
        await publishXocDiaGlobalBigWin({
          id: `XD_REAL_${roundId}_${userId}`,
          game: "XOCDIA",
          gameLabel: "XÓC ĐĨA",
          user: safeUser,
          amount: payout,
          roundId,
          ts: Date.now(),
        }, env);
      }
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
  const prevLedger = await getSharedXocDiaLedger(clock.roundId - 1, env);
  if (prevLedger.users && prevLedger.users[userId] && !prevLedger.users[userId].settled) {
    await settleUserForXocDiaRoundIfNeeded(clock.roundId - 1, userId, prevLedger, config, env, getUserBalance, setUserBalance);
  }
  const [ledger, history, balance, topWinners, globalBigWins] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getSharedXocDiaLedger(clock.roundId, env),
    getSharedXocDiaRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : getUserBalance(userId, config, env),
    get247XocDiaBotLeaderboard(clock.roundId, clock.phase === "RESULT", env),
    getSharedGlobalBigWinsForXocDia(env, false),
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
    topWinners,
    globalBigWins,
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
  if (body.roundId && Number(body.roundId) !== clock.roundId) {
    return new Response(
      JSON.stringify({ ok: false, error: "⚠️ Phiên đã chuyển, vui lòng đặt lại ở phiên mới!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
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
              { text: "🔴 CHẴN", callback_data: "xd_side_CHAN" },
              { text: "⚪️ LẺ", callback_data: "xd_side_LE" },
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
      CHAN: "🔴 CHẴN",
      LE: "⚪️ LẺ",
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
    CHAN: "🔴 CHẴN",
    LE: "⚪️ LẺ",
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
            { text: "🔴 CHẴN", callback_data: "xd_side_CHAN" },
            { text: "⚪️ LẺ", callback_data: "xd_side_LE" },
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
