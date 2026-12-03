// =========================================================================
// MODULE GAME TÀI XỈU 3D (WEBAPP 3D + SERVER ĐỒNG BỘ REAL-TIME + BOT CALLBACK)
// =========================================================================

export const TAIXIU_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Tài Xỉu 3D - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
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
        radial-gradient(circle at 50% 16%, rgba(245, 158, 11, 0.2), transparent 48%),
        radial-gradient(circle at 50% 84%, rgba(217, 119, 6, 0.16), transparent 56%),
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
      z-index: 40;
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.22);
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
    .top-right-group {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .sound-toggle-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(246, 196, 83, 0.35);
      border-radius: 999px;
      color: #fde68a;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      cursor: pointer;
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
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .balance-chip.pulse-win {
      animation: balanceWinPop 0.65s ease;
    }
    @keyframes balanceWinPop {
      0% { transform: scale(1); }
      35% { transform: scale(1.12); box-shadow: 0 0 18px rgba(52, 211, 153, 0.8); }
      100% { transform: scale(1); }
    }

    .app-wrap {
      max-width: 440px;
      margin: 0 auto;
      padding: 6px 10px 0;
    }

    /* BANNER TIÊU ĐỀ */
    .banner-header {
      position: relative;
      text-align: center;
      margin-bottom: 5px;
    }
    .hero-taixiu {
      margin: 0;
      font-size: 28px;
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
      margin-top: 3px;
      font-size: 10.5px;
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
      font-size: 9.5px;
      font-weight: 800;
    }

    /* BẢNG SOI CẦU TÀI XỈU */
    .tx-cau-panel {
      margin: 0 auto 6px;
      background: rgba(8, 9, 13, 0.94);
      border: 1px solid rgba(246, 196, 83, 0.5);
      border-radius: 10px;
      padding: 3px 4px 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
      width: 80%;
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
      box-shadow: 0 0 0 1.4px #38bdf8, 0 0 6px rgba(56, 189, 248, 0.9);
      animation: pulseLatestBead 1.2s infinite alternate;
    }
    @keyframes pulseLatestBead {
      from { transform: scale(0.95); }
      to { transform: scale(1.15); }
    }
    .tx-cau-stats { margin-top: 3px; }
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
    .tx-cau-labels .lbl-tai { color: #ef4444; }
    .tx-cau-labels .lbl-xiu { color: #ffffff; }
    .tx-cau-bar {
      width: 100%;
      height: 11px;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid rgba(246, 196, 83, 0.65);
      overflow: hidden;
      display: flex;
      align-items: center;
    }
    .tx-cau-bar-tai {
      height: 100%;
      background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
      color: #ffffff;
      font-size: 8.5px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
    }
    .tx-cau-bar-xiu {
      height: 100%;
      background: linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%);
      color: #111827;
      font-size: 8.5px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
    }

    /* KHUNG BÀN CƯỢC 3D CHÍNH */
    .table-board {
      position: relative;
      overflow: hidden;
      background-color: #12151e;
      background-image:
        radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.22), rgba(10, 12, 18, 0.72) 75%),
        url("__CHIEU_BG_URL__");
      background-size: cover;
      background-position: center;
      border: 2px solid rgba(246, 196, 83, 0.8);
      border-radius: 24px;
      padding: 8px 8px 10px;
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.85),
        inset 0 0 28px rgba(245, 158, 11, 0.16);
      perspective: 900px;
    }

    /* DÒNG TRẠNG THÁI */
    .status-strip {
      position: relative;
      z-index: 18;
      text-align: center;
      font-size: 11px;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.78);
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px;
      padding: 2px 12px;
      margin: 0 auto 4px;
      width: fit-content;
      min-height: 20px;
      letter-spacing: 0.4px;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }

    /* 3 CỘT CÂN ĐỐI VỚI SÂN KHẤU 3D Ở GIỮA */
    .arena-row {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr) 152px minmax(0, 1fr);
      align-items: center;
      gap: 4px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      width: 152px;
      position: relative;
    }

    /* KHU VỰC SÂN KHẤU 3D WEBGL (ĐĨA + 3 XÚC XẮC 3D + BÁT SỨ 3D TƯƠNG TÁC) */
    .stage-3d-wrap {
      position: relative;
      width: 152px;
      height: 152px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      touch-action: none;
    }
    .stage-3d-wrap:active {
      cursor: grabbing;
    }
    #threeCanvas {
      width: 152px !important;
      height: 152px !important;
      display: block;
      border-radius: 50%;
      filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.78));
    }

    /* GỢI Ý NẶN BÁT TƯƠNG TÁC */
    .nan-hint {
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(250, 204, 21, 0.7);
      color: #fef08a;
      font-size: 9px;
      font-weight: 900;
      padding: 2px 7px;
      border-radius: 999px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 20;
      opacity: 0;
      transition: opacity 0.2s ease;
      animation: bounceHint 1s infinite alternate;
    }
    .nan-hint.visible {
      opacity: 1;
    }
    @keyframes bounceHint {
      from { transform: translate(-50%, 0); }
      to { transform: translate(-50%, -3px); }
    }

    /* Ô TRÒN SỐ ĐIỂM 3D NỔI BẬT KHI MỞ BÁT */
    .score-badge-circle {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ef4444 0%, #b91c1c 80%, #7f1d1d 100%);
      border: 2px solid #fef08a;
      color: #ffffff;
      font-size: 14px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 22;
      box-shadow:
        0 4px 12px rgba(0, 0, 0, 0.85),
        0 0 14px rgba(250, 204, 21, 0.65),
        inset 0 1px 2px rgba(255, 255, 255, 0.5);
      font-variant-numeric: tabular-nums;
    }
    .score-badge-circle.visible {
      display: flex;
      animation: popScore3D 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes popScore3D {
      0% { transform: scale(0.2) rotate(-25deg); opacity: 0; }
      70% { transform: scale(1.15) rotate(6deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }

    /* TIMER BADGE */
    .hub-timer-badge {
      font-size: 11.5px;
      font-weight: 950;
      color: #fde68a;
      background: linear-gradient(180deg, #27272a 0%, #09090b 100%);
      border: 1.5px solid rgba(246, 196, 83, 0.65);
      padding: 2px 12px;
      border-radius: 999px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.6);
      font-variant-numeric: tabular-nums;
      transition: all 0.2s ease;
    }
    .hub-timer-badge.urgent {
      color: #ffffff;
      background: linear-gradient(180deg, #ef4444 0%, #991b1b 100%);
      border-color: #fecaca;
      animation: urgentPulse 0.5s infinite alternate;
    }
    @keyframes urgentPulse {
      from { transform: scale(1); }
      to { transform: scale(1.08); }
    }

    /* HAI CỬA CƯỢC TÀI - XỈU VỚI HIỆU ỨNG 3D TILT & GLOW */
    .side-col {
      position: relative;
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 12px 4px;
      border-radius: 16px;
      background: linear-gradient(180deg, rgba(18, 22, 34, 0.72) 0%, rgba(10, 12, 18, 0.82) 100%);
      backdrop-filter: blur(4px);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      box-shadow:
        0 6px 14px rgba(0, 0, 0, 0.55),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);
      cursor: pointer;
      transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
      overflow: hidden;
    }
    .side-col:active {
      transform: scale(0.93) translateY(2px);
    }
    .side-col.selected {
      background: linear-gradient(180deg, rgba(246, 196, 83, 0.22) 0%, rgba(180, 83, 9, 0.2) 100%);
      border-color: rgba(246, 196, 83, 0.92);
      box-shadow: 0 0 18px rgba(246, 196, 83, 0.35), inset 0 1px 0 rgba(254, 240, 138, 0.4);
    }
    .side-col.winner-glow {
      border-color: #fde047 !important;
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.36) 0%, rgba(217, 119, 6, 0.32) 100%) !important;
      box-shadow:
        0 0 26px rgba(250, 204, 21, 0.78),
        inset 0 0 16px rgba(254, 240, 138, 0.45) !important;
      animation: winnerColPulse 0.75s infinite alternate;
    }
    @keyframes winnerColPulse {
      from { transform: scale(1); }
      to { transform: scale(1.03); }
    }

    .side-name {
      font-size: 21px;
      font-weight: 950;
      letter-spacing: 0.8px;
      line-height: 1.05;
    }
    .side-col.tai .side-name {
      color: #ffffff;
      text-shadow: 0 2px 10px rgba(239, 68, 68, 0.55);
    }
    .side-col.xiu .side-name {
      color: #fde68a;
      text-shadow: 0 2px 10px rgba(245, 158, 11, 0.55);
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

    /* CHIP 3D BAY TỪ KHAY VÀO CỬA CƯỢC */
    .flying-chip {
      position: fixed;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #fef08a 0%, #f59e0b 65%, #92400e 100%);
      border: 2px dashed #ffffff;
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.75);
      color: #111827;
      font-size: 8px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      z-index: 999;
      transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.48s ease;
    }

    /* KHAY CHIP 3D BÊN DƯỚI BÀN CƯỢC */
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
      position: relative;
      background: linear-gradient(180deg, #252b3d 0%, #141824 100%);
      border: 1.5px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 3px 0 #090b10, 0 5px 10px rgba(0, 0, 0, 0.45);
      color: var(--text);
      padding: 8px 4px;
      border-radius: 11px;
      font-size: 12px;
      font-weight: 900;
      cursor: pointer;
      transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.15s ease;
    }
    .chip-btn:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 #090b10;
    }
    .chip-btn.active {
      background: linear-gradient(180deg, #fef08a 0%, #f59e0b 55%, #b45309 100%);
      color: #111827;
      border-color: #ffffff;
      box-shadow: 0 3px 0 #78350f, 0 0 14px rgba(245, 158, 11, 0.55);
      transform: translateY(-1px);
    }
    .chip-btn.allin {
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.5);
    }
    .chip-btn.allin.active {
      background: linear-gradient(180deg, #f87171 0%, #dc2626 60%, #7f1d1d 100%);
      color: #ffffff;
      box-shadow: 0 3px 0 #450a0a, 0 0 14px rgba(239, 68, 68, 0.65);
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

    /* PARTICLES PHÁO HOA & XU THẮNG */
    #fxCanvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 950;
    }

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
      height: 152px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 2px;
      scroll-behavior: smooth;
    }
    .chat-feed::-webkit-scrollbar { width: 2.5px; }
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
    .chat-msg.me .chat-user { color: #6ee7b7; }
    .chat-text { color: #f3f4f6; }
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
    .chat-input:focus { border-color: rgba(246, 196, 83, 0.7); }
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
    .rank-1 .rank-badge { background: linear-gradient(135deg, #fde047, #d97706); color: #111827; }
    .rank-2 .rank-badge { background: linear-gradient(135deg, #e5e7eb, #9ca3af); color: #111827; }
    .rank-3 .rank-badge { background: linear-gradient(135deg, #fdba74, #c2410c); color: #111827; }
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
  <canvas id="fxCanvas"></canvas>

  <div class="top-bar">
    <div class="brand-title">
      <span>🎲 TÀI XỈU 3D HUB</span>
    </div>
    <div class="top-right-group">
      <button type="button" class="sound-toggle-btn" id="soundToggleBtn" onclick="toggleGameSound()" title="Bật/Tắt âm thanh">🔊</button>
      <div class="balance-chip" id="balanceChipBox">
        <span>💰</span>
        <span id="balanceDisplay">...</span>
      </div>
    </div>
  </div>

  <div class="app-wrap">
    <div class="banner-header">
      <div class="hero-taixiu">TÀI XỈU 3D</div>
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

    <div class="table-board">
      <div class="status-strip" id="statusStrip">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row">
        <!-- CỘT TÀI -->
        <div class="side-col tai" id="colTAI" onclick="placeDirectBet('TAI')">
          <div class="side-name">TÀI</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM 3D WEBGL: ĐĨA SỨ 3D + 3 XÚC XẮC 3D + BÁT SỨ 3D NẶN TƯƠNG TÁC -->
        <div class="center-col">
          <div class="stage-3d-wrap" id="stage3dWrap">
            <canvas id="threeCanvas" width="304" height="304"></canvas>
            <div class="score-badge-circle" id="scoreCircleBadge">15</div>
            <div class="nan-hint" id="nanHint">👆 Vuốt nặn bát!</div>
          </div>
          <div class="hub-timer-badge" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT XỈU -->
        <div class="side-col xiu" id="colXIU" onclick="placeDirectBet('XIU')">
          <div class="side-name">XỈU</div>
          <div class="side-pool" id="poolXIU">0</div>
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
    }

    // =========================================================================
    // HỆ THỐNG ÂM THANH TỔNG HỢP WEB AUDIO API (LẮC BÁT, ĐẶT CHIP, MỞ BÁT, THẮNG)
    // =========================================================================
    let soundEnabled = true;
    let audioCtx = null;
    function getAudioCtx() {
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
    function toggleGameSound() {
      soundEnabled = !soundEnabled;
      const btn = document.getElementById("soundToggleBtn");
      if (btn) btn.textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) playChipSound();
    }
    function playChipSound() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(2200, now + 0.06);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.085);
    }
    function playShakeDiceSound() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const t = now + i * 0.075;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520 + (i % 3) * 190, t);
        osc.frequency.exponentialRampToValueAtTime(210, t + 0.045);
        gain.gain.setValueAtTime(0.22, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.055);
      }
    }
    function playOpenBowlSound() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.22);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }
    function playWinFanfare() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.22, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }

    // =========================================================================
    // HỆ THỐNG PHÁO HOA & ĐỒNG XU 2D PARTICLE OVERLAY KHI THẮNG LỚN
    // =========================================================================
    const fxCanvas = document.getElementById("fxCanvas");
    const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
    let fxParticles = [];
    function resizeFxCanvas() {
      if (!fxCanvas) return;
      fxCanvas.width = window.innerWidth;
      fxCanvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeFxCanvas);
    resizeFxCanvas();

    function spawnWinCelebration() {
      if (!fxCanvas) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.36;
      const colors = ["#fde047", "#f59e0b", "#34d399", "#fb7185", "#38bdf8", "#ffffff"];
      for (let i = 0; i < 68; i++) {
        const angle = (Math.PI * 2 * i) / 68 + (Math.random() - 0.5) * 0.25;
        const speed = 3 + Math.random() * 7.5;
        fxParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          size: 4 + Math.random() * 5,
          color: colors[i % colors.length],
          alpha: 1,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.25,
          isCoin: i % 3 === 0
        });
      }
    }

    function updateFxParticles() {
      if (!fxCtx || !fxCanvas) return;
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      if (fxParticles.length === 0) return;
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.alpha -= 0.016;
        if (p.alpha <= 0) {
          fxParticles.splice(i, 1);
          continue;
        }
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, p.alpha);
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        if (p.isCoin) {
          fxCtx.fillStyle = "#facc15";
          fxCtx.beginPath();
          fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
          fxCtx.fill();
          fxCtx.strokeStyle = "#fef08a";
          fxCtx.lineWidth = 1.2;
          fxCtx.stroke();
        } else {
          fxCtx.fillStyle = p.color;
          fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        }
        fxCtx.restore();
      }
    }

    // =========================================================================
    // SÂN KHẤU 3D THREE.JS (ĐĨA SỨ + 3 XÚC XẮC 3D + BÁT SỨ 3D NẶN TƯƠNG TÁC)
    // =========================================================================
    const threeState = {
      ready: false,
      scene: null,
      camera: null,
      renderer: null,
      arenaGroup: null,
      diceMeshes: [],
      diceTargetQuats: [],
      diceSpinVelocities: [],
      bowlGroup: null,
      bowlMode: "CLOSED", // CLOSED | SHAKING | PEEKING | OPENED
      shakeTimer: 0,
      bowlTargetPos: { x: 0, y: 0.16, z: 0 },
      bowlTargetRot: { x: 0, y: 0, z: 0 },
      bowlOpacity: 1,
      dragActive: false,
      dragStart: { x: 0, y: 0 },
      dragOffset: { x: 0, z: 0 },
      userPeekRevealed: false,
      currentDiceVals: [4, 5, 6]
    };

    function createDiceFaceTexture(num) {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");

      const bgGrad = ctx.createRadialGradient(100, 90, 20, 128, 128, 175);
      bgGrad.addColorStop(0, "#ffffff");
      bgGrad.addColorStop(0.75, "#f1f5f9");
      bgGrad.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, 246, 246);

      const isRed = num === 1 || num === 4;
      const pipCoords = {
        1: [[128, 128]],
        2: [[68, 68], [188, 188]],
        3: [[64, 64], [128, 128], [192, 192]],
        4: [[68, 68], [188, 68], [68, 188], [188, 188]],
        5: [[66, 66], [190, 66], [128, 128], [66, 190], [190, 190]],
        6: [[68, 56], [188, 56], [68, 128], [188, 128], [68, 200], [188, 200]]
      };
      const radius = num === 1 ? 38 : 24;
      (pipCoords[num] || []).forEach(([px, py]) => {
        ctx.save();
        const grad = ctx.createRadialGradient(px - 5, py - 5, 3, px, py, radius);
        if (isRed) {
          grad.addColorStop(0, "#ff6b6b");
          grad.addColorStop(0.55, "#dc2626");
          grad.addColorStop(1, "#7f1d1d");
        } else {
          grad.addColorStop(0, "#475569");
          grad.addColorStop(0.5, "#0f172a");
          grad.addColorStop(1, "#020617");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.beginPath();
        ctx.arc(px - radius * 0.28, py - radius * 0.28, radius * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      return tex;
    }

    function createBowlCrownTexture() {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");

      const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(0.75, "#090d16");
      grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(128, 128, 124, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#f6c453";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(128, 128, 114, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(254, 240, 138, 0.45)";
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(128, 128, 96, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#ffe699";
      ctx.font = "900 28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("GAME BÀI", 128, 112);
      ctx.fillStyle = "#f59e0b";
      ctx.font = "900 32px sans-serif";
      ctx.fillText("HUB 3D", 128, 148);

      return new THREE.CanvasTexture(c);
    }

    function getQuaternionForTopFace(faceVal, yawAngle = 0) {
      const qAlign = new THREE.Quaternion();
      const euler = new THREE.Euler(0, 0, 0, "YXZ");
      switch (faceVal) {
        case 1:
          euler.set(0, yawAngle, 0);
          break;
        case 6:
          euler.set(Math.PI, yawAngle, 0);
          break;
        case 2:
          euler.set(-Math.PI / 2, yawAngle, 0);
          break;
        case 5:
          euler.set(Math.PI / 2, yawAngle, 0);
          break;
        case 3:
          euler.set(0, yawAngle, Math.PI / 2);
          break;
        case 4:
          euler.set(0, yawAngle, -Math.PI / 2);
          break;
        default:
          euler.set(0, yawAngle, 0);
      }
      qAlign.setFromEuler(euler);
      return qAlign;
    }

    function initThreeStage() {
      const canvas = document.getElementById("threeCanvas");
      if (!canvas || typeof THREE === "undefined") return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.set(0, 7.6, 4.3);
      camera.lookAt(0, 0.25, 0.15);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(304, 304, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
      keyLight.position.set(3.5, 8.5, 4.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 512;
      keyLight.shadow.mapSize.height = 512;
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xf59e0b, 0.85, 16);
      rimLight.position.set(-4, 4, -3);
      scene.add(rimLight);

      const arenaGroup = new THREE.Group();
      scene.add(arenaGroup);

      // 1. ĐĨA SỨ 3D VIỀN VÀNG
      const plateOuterGeo = new THREE.CylinderGeometry(2.45, 2.05, 0.28, 48);
      const plateMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.22,
        metalness: 0.08
      });
      const plateMesh = new THREE.Mesh(plateOuterGeo, plateMat);
      plateMesh.position.y = 0;
      plateMesh.receiveShadow = true;
      arenaGroup.add(plateMesh);

      const plateInnerGeo = new THREE.CylinderGeometry(1.85, 1.85, 0.3, 48);
      const plateInnerMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.05
      });
      const plateInnerMesh = new THREE.Mesh(plateInnerGeo, plateInnerMat);
      plateInnerMesh.position.y = 0.01;
      plateInnerMesh.receiveShadow = true;
      arenaGroup.add(plateInnerMesh);

      const goldRingGeo = new THREE.TorusGeometry(2.43, 0.055, 16, 64);
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf6c453,
        roughness: 0.25,
        metalness: 0.82
      });
      const goldRing = new THREE.Mesh(goldRingGeo, goldMat);
      goldRing.rotation.x = Math.PI / 2;
      goldRing.position.y = 0.14;
      arenaGroup.add(goldRing);

      // 2. BA VIÊN XÚC XẮC 3D
      const diceMaterials = [
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(3), roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(4), roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(1), roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(6), roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(2), roughness: 0.25 }),
        new THREE.MeshStandardMaterial({ map: createDiceFaceTexture(5), roughness: 0.25 })
      ];

      const diceOffsets = [
        { x: 0.0, z: -0.62, yaw: 0.35 },
        { x: -0.65, z: 0.48, yaw: -0.45 },
        { x: 0.65, z: 0.48, yaw: 0.62 }
      ];

      const diceMeshes = [];
      const diceTargetQuats = [];
      const diceSpinVelocities = [];

      diceOffsets.forEach((off, idx) => {
        const dGeo = new THREE.BoxGeometry(0.68, 0.68, 0.68);
        const mesh = new THREE.Mesh(dGeo, diceMaterials);
        mesh.position.set(off.x, 0.49, off.z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const initVal = [4, 5, 6][idx];
        const q = getQuaternionForTopFace(initVal, off.yaw);
        mesh.quaternion.copy(q);
        arenaGroup.add(mesh);
        diceMeshes.push(mesh);
        diceTargetQuats.push(q.clone());
        diceSpinVelocities.push({ x: 0.25 + idx * 0.06, y: 0.32 - idx * 0.05, z: 0.22 });
      });

      // 3. BÁT SỨ 3D ÚP TRÊN ĐĨA
      const bowlGroup = new THREE.Group();
      const domeGeo = new THREE.SphereGeometry(2.26, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.48);
      const bowlMat = new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        roughness: 0.18,
        metalness: 0.12,
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide
      });
      const domeMesh = new THREE.Mesh(domeGeo, bowlMat);
      domeMesh.castShadow = true;
      bowlGroup.add(domeMesh);

      const bowlRimGeo = new THREE.TorusGeometry(2.25, 0.06, 16, 64);
      const bowlRim = new THREE.Mesh(bowlRimGeo, goldMat);
      bowlRim.rotation.x = Math.PI / 2;
      bowlRim.position.y = 0.04;
      bowlGroup.add(bowlRim);

      const crownGeo = new THREE.CylinderGeometry(0.95, 1.05, 0.22, 36);
      const crownMat = new THREE.MeshStandardMaterial({
        map: createBowlCrownTexture(),
        roughness: 0.3,
        metalness: 0.4,
        transparent: true,
        opacity: 1
      });
      const crownMesh = new THREE.Mesh(crownGeo, crownMat);
      crownMesh.position.y = 2.18;
      bowlGroup.add(crownMesh);

      bowlGroup.position.set(0, 0.16, 0);
      arenaGroup.add(bowlGroup);

      threeState.ready = true;
      threeState.scene = scene;
      threeState.camera = camera;
      threeState.renderer = renderer;
      threeState.arenaGroup = arenaGroup;
      threeState.diceMeshes = diceMeshes;
      threeState.diceTargetQuats = diceTargetQuats;
      threeState.diceSpinVelocities = diceSpinVelocities;
      threeState.bowlGroup = bowlGroup;
      threeState.bowlMat = bowlMat;
      threeState.crownMat = crownMat;

      setupBowlDragInteraction();
    }

    function setupBowlDragInteraction() {
      const wrap = document.getElementById("stage3dWrap");
      if (!wrap) return;

      const onStart = (clientX, clientY) => {
        if (!threeState.ready) return;
        threeState.dragActive = true;
        threeState.dragStart = { x: clientX, y: clientY };
        getAudioCtx();
      };

      const onMove = (clientX, clientY) => {
        if (!threeState.dragActive || !threeState.ready) return;
        const dx = (clientX - threeState.dragStart.x) / 36;
        const dy = (clientY - threeState.dragStart.y) / 36;

        if (threeState.bowlMode === "PEEKING") {
          threeState.dragOffset.x = Math.max(-3.6, Math.min(3.6, dx));
          threeState.dragOffset.z = Math.max(-3.2, Math.min(3.2, dy));
          const dist = Math.hypot(threeState.dragOffset.x, threeState.dragOffset.z);
          if (dist > 1.85 && !threeState.userPeekRevealed) {
            threeState.userPeekRevealed = true;
            revealScoreAfterPeek();
          }
        } else if (threeState.bowlMode === "CLOSED") {
          threeState.bowlTargetRot.z = Math.max(-0.18, Math.min(0.18, -dx * 0.12));
          threeState.bowlTargetRot.x = Math.max(-0.18, Math.min(0.18, dy * 0.12));
        }
      };

      const onEnd = () => {
        if (!threeState.dragActive) return;
        threeState.dragActive = false;
        if (threeState.bowlMode === "PEEKING") {
          const dist = Math.hypot(threeState.dragOffset.x, threeState.dragOffset.z);
          if (dist > 1.25 || threeState.userPeekRevealed) {
            threeState.userPeekRevealed = true;
            threeState.bowlMode = "OPENED";
            revealScoreAfterPeek();
          } else {
            threeState.dragOffset = { x: 0, z: 0 };
          }
        } else if (threeState.bowlMode === "CLOSED") {
          threeState.bowlTargetRot = { x: 0, y: 0, z: 0 };
        }
      };

      wrap.addEventListener("mousedown", (e) => onStart(e.clientX, e.clientY));
      window.addEventListener("mousemove", (e) => onMove(e.clientX, e.clientY));
      window.addEventListener("mouseup", onEnd);

      wrap.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      wrap.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      wrap.addEventListener("touchend", onEnd);
    }

    function trigger3DBowlShake() {
      if (!threeState.ready) return;
      threeState.bowlMode = "SHAKING";
      threeState.shakeTimer = 42;
      threeState.userPeekRevealed = false;
      threeState.dragOffset = { x: 0, z: 0 };
      const hint = document.getElementById("nanHint");
      if (hint) hint.classList.remove("visible");
      playShakeDiceSound();
    }

    function set3DDiceTargets(diceArr) {
      if (!threeState.ready || !Array.isArray(diceArr)) return;
      threeState.currentDiceVals = diceArr;
      const yaws = [0.32, -0.48, 0.58];
      diceArr.forEach((val, i) => {
        if (threeState.diceTargetQuats[i]) {
          threeState.diceTargetQuats[i].copy(getQuaternionForTopFace(val, yaws[i] || 0));
        }
      });
    }

    function revealScoreAfterPeek() {
      const hint = document.getElementById("nanHint");
      if (hint) hint.classList.remove("visible");
      const scoreCircle = document.getElementById("scoreCircleBadge");
      if (scoreCircle && threeState.currentDiceVals) {
        const sum = threeState.currentDiceVals.reduce((a, b) => a + b, 0);
        scoreCircle.textContent = String(sum);
        scoreCircle.classList.add("visible");
        highlightWinningColumn(sum >= 11 ? "TAI" : "XIU");
      }
      playOpenBowlSound();
    }

    function highlightWinningColumn(winSide) {
      const colT = document.getElementById("colTAI");
      const colX = document.getElementById("colXIU");
      if (colT) colT.classList.toggle("winner-glow", winSide === "TAI");
      if (colX) colX.classList.toggle("winner-glow", winSide === "XIU");
    }

    function clearWinningColumnGlow() {
      const colT = document.getElementById("colTAI");
      const colX = document.getElementById("colXIU");
      if (colT) colT.classList.remove("winner-glow");
      if (colX) colX.classList.remove("winner-glow");
    }

    function animate3DLoop() {
      requestAnimationFrame(animate3DLoop);
      updateFxParticles();

      if (!threeState.ready) return;
      const { arenaGroup, diceMeshes, diceTargetQuats, diceSpinVelocities, bowlGroup, bowlMat, crownMat } = threeState;

      if (threeState.bowlMode === "SHAKING" && threeState.shakeTimer > 0) {
        threeState.shakeTimer -= 1;
        const t = threeState.shakeTimer;
        arenaGroup.position.x = Math.sin(t * 1.45) * 0.28;
        arenaGroup.position.z = Math.cos(t * 1.65) * 0.22;
        arenaGroup.position.y = Math.abs(Math.sin(t * 0.9)) * 0.25;
        arenaGroup.rotation.z = Math.sin(t * 1.2) * 0.14;

        diceMeshes.forEach((m, idx) => {
          const vel = diceSpinVelocities[idx];
          m.rotation.x += vel.x;
          m.rotation.y += vel.y;
          m.rotation.z += vel.z;
          m.position.y = 0.55 + Math.abs(Math.sin(t * 0.85 + idx)) * 0.45;
        });

        if (threeState.shakeTimer <= 0) {
          threeState.bowlMode = "CLOSED";
          arenaGroup.position.set(0, 0, 0);
          arenaGroup.rotation.set(0, 0, 0);
        }
      } else {
        arenaGroup.position.lerp(new THREE.Vector3(0, 0, 0), 0.2);
        arenaGroup.rotation.z += (0 - arenaGroup.rotation.z) * 0.2;

        diceMeshes.forEach((m, idx) => {
          m.position.y += (0.49 - m.position.y) * 0.22;
          if (diceTargetQuats[idx]) {
            m.quaternion.slerp(diceTargetQuats[idx], 0.22);
          }
        });
      }

      if (threeState.bowlMode === "CLOSED" || threeState.bowlMode === "SHAKING") {
        threeState.bowlTargetPos = { x: 0, y: 0.16, z: 0 };
        threeState.bowlOpacity += (1 - threeState.bowlOpacity) * 0.2;
      } else if (threeState.bowlMode === "PEEKING") {
        threeState.bowlTargetPos = {
          x: threeState.dragOffset.x,
          y: 0.24,
          z: threeState.dragOffset.z
        };
        threeState.bowlTargetRot = {
          x: threeState.dragOffset.z * 0.12,
          y: 0,
          z: -threeState.dragOffset.x * 0.12
        };
        threeState.bowlOpacity += (1 - threeState.bowlOpacity) * 0.2;
      } else if (threeState.bowlMode === "OPENED") {
        threeState.bowlTargetPos = { x: 3.4, y: 2.3, z: -2.4 };
        threeState.bowlTargetRot = { x: -0.35, y: 0.3, z: -0.55 };
        threeState.bowlOpacity += (0 - threeState.bowlOpacity) * 0.14;
      }

      bowlGroup.position.x += (threeState.bowlTargetPos.x - bowlGroup.position.x) * 0.18;
      bowlGroup.position.y += (threeState.bowlTargetPos.y - bowlGroup.position.y) * 0.18;
      bowlGroup.position.z += (threeState.bowlTargetPos.z - bowlGroup.position.z) * 0.18;

      bowlGroup.rotation.x += (threeState.bowlTargetRot.x - bowlGroup.rotation.x) * 0.18;
      bowlGroup.rotation.y += (threeState.bowlTargetRot.y - bowlGroup.rotation.y) * 0.18;
      bowlGroup.rotation.z += (threeState.bowlTargetRot.z - bowlGroup.rotation.z) * 0.18;

      bowlMat.opacity = threeState.bowlOpacity;
      crownMat.opacity = threeState.bowlOpacity;
      bowlGroup.visible = threeState.bowlOpacity > 0.03;

      threeState.renderer.render(threeState.scene, threeState.camera);
    }

    function animateChipFlyToSide(side, chipLabel, sourceBtnEl) {
      const targetCol = document.getElementById(side === "TAI" ? "colTAI" : "colXIU");
      if (!targetCol) return;
      const startRect = sourceBtnEl
        ? sourceBtnEl.getBoundingClientRect()
        : document.getElementById("chipRow").getBoundingClientRect();
      const endRect = targetCol.getBoundingClientRect();

      const chip = document.createElement("div");
      chip.className = "flying-chip";
      chip.textContent = chipLabel;
      const startX = startRect.left + startRect.width / 2 - 14;
      const startY = startRect.top + startRect.height / 2 - 14;
      chip.style.left = startX + "px";
      chip.style.top = startY + "px";
      document.body.appendChild(chip);

      const jitterX = (Math.random() - 0.5) * 26;
      const jitterY = (Math.random() - 0.5) * 20;
      const dx = (endRect.left + endRect.width / 2 - 14 + jitterX) - startX;
      const dy = (endRect.top + endRect.height / 2 - 14 + jitterY) - startY;

      requestAnimationFrame(() => {
        chip.style.transform = \`translate(\${dx}px, \${dy}px) scale(0.85) rotate(360deg)\`;
        chip.style.opacity = "0.2";
      });
      setTimeout(() => {
        if (chip.parentNode) chip.parentNode.removeChild(chip);
      }, 500);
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
    let lastOpenedBowlRound = -1;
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
      { value: "ALL", label: "🔥 ALL IN", short: "ALL", allin: true }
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

    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      if (!track) return;
      const fallback = [1,0,0,0,1,1,0,1,0,0,0,1,1,1,0,1,1,0,1,0,0,0,1,1,1,0,1,0,0,1,1,1,1,0,0,1,1,0,0,1,1,1,0,1];
      const rawList = Array.isArray(history) && history.length ? history : fallback;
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

      const minCols = 18;
      while (grid.length < minCols) {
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
        <button type="button" id="chipBtn_\${c.value}" class="chip-btn \${c.allin ? "allin" : ""} \${selectedChip === c.value ? "active" : ""}"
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

      const activeBtn = document.getElementById(\`chipBtn_\${chosenChip}\`);
      animateChipFlyToSide(side, getChipShortLabel(chosenChip), activeBtn);
      playChipSound();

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
        } else if (pendingBetsCount <= 1) {
          if (data.state && typeof data.state.serverNow === "number") {
            serverTimeOffsetMs = data.state.serverNow - Date.now();
          }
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

      const badge = document.getElementById("hubTimerBadge");
      const statusEl = document.getElementById("statusStrip");
      const scoreCircle = document.getElementById("scoreCircleBadge");
      const nanHint = document.getElementById("nanHint");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        scoreCircle.classList.remove("visible");
        clearWinningColumnGlow();
        setToast("");
        if (serverState.phase === "BETTING") {
          trigger3DBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        scoreCircle.classList.remove("visible");
        clearWinningColumnGlow();
        if (nanHint) nanHint.classList.remove("visible");
        if (threeState.ready && threeState.bowlMode !== "SHAKING") {
          threeState.bowlMode = "CLOSED";
        }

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
        badge.classList.toggle("urgent", serverState.timeLeft <= 5);
      } else {
        statusEl.classList.add("hidden");
        badge.classList.remove("urgent");
        badge.textContent = \`\${serverState.timeLeft}s\`;

        if (serverState.dice) {
          set3DDiceTargets(serverState.dice);
          const [a, b, c] = serverState.dice;
          const sum = a + b + c;

          if (serverState.elapsedInRound <= 32 && !threeState.userPeekRevealed && threeState.bowlMode !== "OPENED") {
            if (threeState.ready) threeState.bowlMode = "PEEKING";
            if (nanHint) nanHint.classList.add("visible");
          } else {
            if (threeState.ready && threeState.bowlMode !== "OPENED") {
              threeState.bowlMode = "OPENED";
            }
            if (nanHint) nanHint.classList.remove("visible");
            scoreCircle.textContent = String(sum);
            scoreCircle.classList.add("visible");
            highlightWinningColumn(sum >= 11 ? "TAI" : "XIU");
            if (lastOpenedBowlRound !== serverState.roundId) {
              lastOpenedBowlRound = serverState.roundId;
              playOpenBowlSound();
            }
          }
        }

        if (serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
            playWinFanfare();
            spawnWinCelebration();
            const balBox = document.getElementById("balanceChipBox");
            if (balBox) {
              balBox.classList.remove("pulse-win");
              void balBox.offsetWidth;
              balBox.classList.add("pulse-win");
            }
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
        const res = await fetch("/api/taixiu/state", {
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
          serverState = data.state;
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
        serverState.roundId = roundId;
        serverState.elapsedInRound = elapsed;
        serverState.phase = isBetting ? "BETTING" : "RESULT";
        serverState.timeLeft = timeLeft;
        serverState.canBet = canBet;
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

    let lastChatRoundAnnounced = -1;
    let myTotalWonAmount = 0;
    let debateState = null;

    function pickRandomUser(excludeName = "") {
      const pool = BOT_USERNAMES.filter(u => u !== excludeName);
      return pool[Math.floor(Math.random() * pool.length)];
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
          () => \`nặn bát 3D hồi hộp vl may ra \${d3}\`,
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
      while (feed.children.length > 35) feed.removeChild(feed.firstChild);
      feed.scrollTop = feed.scrollHeight;
    }

    function dismissKeyboard() {
      const input = document.getElementById("chatInput");
      if (input) {
        input.blur();
        input.setAttribute("readonly", "readonly");
        setTimeout(() => { input.removeAttribute("readonly"); }, 60);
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

    let topWinners = [
      { name: "tayphu500k", amount: 48650000 },
      { name: "KhongMinh369", amount: 34200000 },
      { name: "Anhminhbao1", amount: 27850000 },
      { name: "Tay666668", amount: 19400000 },
      { name: "chinecon1234999", amount: 14750000 }
    ];

    function fmtCompactWin(n) {
      const num = Number(n || 0);
      if (num >= 1000000) return (num / 1000000).toFixed(1).replace(".0", "") + "M";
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
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const idx = Math.floor(Math.random() * topWinners.length);
      const gain = (Math.floor(Math.random() * 18) + 5) * 100000;
      topWinners[idx].amount += gain;

      if (serverState.settlement && serverState.settlement.payout > 0) {
        myTotalWonAmount += serverState.settlement.payout;
        const myName = getMyDisplayName();
        const existing = topWinners.find(w => w.name === myName);
        if (existing) existing.amount += serverState.settlement.payout;
        else topWinners.push({ name: myName, amount: serverState.settlement.payout });
      }
      renderTopWinners();
      spawnVirtualChat();
    }

    function initGame() {
      if (tg) {
        tg.ready();
        tg.expand();
      }
      initThreeStage();
      animate3DLoop();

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

// Sinh lịch sử 16 phiên gần nhất nhất quán cho mọi người chơi
async function getSharedRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 43; r <= endRound; r++) {
    const [a, b, c] = await getDeterministicRoundDice(r, env);
    list.push(a + b + c >= 11 ? 1 : 0);
  }
  return list;
}

// Quỹ bàn chung cơ sở tăng dần tự nhiên theo thời gian phiên + cộng dồn cược thật của người chơi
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
    // Chỉ cộng tiền thắng vào tài khoản Telegram liên kết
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
  if (clock.phase === "RESULT") {
    dice = await getDeterministicRoundDice(clock.roundId, env);
    const wasSettled = Boolean(userEntry.settled);
    settlement = await settleUserForRoundIfNeeded(clock.roundId, userId, ledger, config, env, getUserBalance, setUserBalance);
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


