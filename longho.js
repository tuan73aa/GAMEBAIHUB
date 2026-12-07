// =========================================================================
// MODULE GAME LONG HỔ 3D MINI APP (longho.js)
// Đồng bộ server chung real-time, đồ họa 3D lật bài, âm thanh & tương tác
// =========================================================================

export const LONGHO_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Long Hổ 3D - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #07080d;
      --panel: #12151f;
      --panel-2: #1a1f2e;
      --gold: #f6c453;
      --gold-bright: #ffe89e;
      --gold-dark: #9c6b14;
      --dragon: #ef4444;
      --tiger: #f59e0b;
      --tie: #10b981;
      --text: #f9fafb;
    }
    * {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    body {
      margin: 0;
      padding: 0 0 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 50% 15%, rgba(245, 158, 11, 0.22), transparent 48%),
        radial-gradient(circle at 20% 55%, rgba(220, 38, 38, 0.14), transparent 45%),
        radial-gradient(circle at 80% 55%, rgba(234, 179, 8, 0.14), transparent 45%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      overscroll-behavior: none;
      overscroll-behavior-y: none;
    }

    /* TOP BAR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.22);
      padding: 9px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-title {
      font-size: 13.5px;
      font-weight: 950;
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
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: rgba(246, 196, 83, 0.16);
      border: 1px solid rgba(246, 196, 83, 0.55);
      color: var(--gold-bright);
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.22), rgba(156, 107, 20, 0.18));
      border: 1px solid rgba(246, 196, 83, 0.6);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 12.5px;
      font-weight: 900;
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

    /* TICKER */
    .fomo-ticker-bar {
      margin: 0 0 6px;
      background: linear-gradient(90deg, rgba(246, 196, 83, 0.12), rgba(239, 68, 68, 0.16), rgba(246, 196, 83, 0.12));
      border: 1px solid rgba(246, 196, 83, 0.42);
      border-radius: 999px;
      padding: 4px 10px;
      display: flex;
      align-items: center;
      gap: 6px;
      overflow: hidden;
      font-size: 10.5px;
      font-weight: 800;
      color: #fef08a;
    }
    .fomo-badge {
      background: linear-gradient(135deg, #ef4444, #b91c1c);
      color: #fff;
      font-size: 9px;
      font-weight: 950;
      padding: 1px 6px;
      border-radius: 999px;
      flex-shrink: 0;
    }
    .fomo-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: opacity 0.25s ease;
    }

    /* BANNER TIÊU ĐỀ LONG HỔ 3D */
    .banner-header {
      text-align: center;
      margin-bottom: 6px;
      position: relative;
    }
    .hero-longho {
      margin: 0;
      font-size: 29px;
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fff9d2 0%, #f7c948 48%, #b4690e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 10px rgba(0, 0, 0, 0.9));
    }
    .session-meta {
      margin-top: 3px;
      font-size: 11px;
      color: #d1d5db;
      font-weight: 800;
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
    .combo-pill {
      display: none;
      margin: 4px auto 0;
      width: fit-content;
      background: linear-gradient(135deg, #f59e0b, #dc2626);
      border: 1px solid #fef08a;
      color: #fff;
      font-size: 10px;
      font-weight: 950;
      padding: 2px 10px;
      border-radius: 999px;
      box-shadow: 0 0 12px rgba(245, 158, 11, 0.65);
    }
    .combo-pill.active {
      display: inline-block;
    }

    /* KHUNG BÀN CƯỢC VÀNG 3D (MÔ PHỎNG SÒNG BÀI CAO CẤP) */
    .table-board {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 45%, rgba(251, 191, 36, 0.34) 0%, rgba(146, 64, 14, 0.72) 56%, rgba(45, 22, 6, 0.96) 100%);
      border: 2.5px solid #fde047;
      border-radius: 34px;
      padding: 10px 8px 12px;
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.85),
        inset 0 0 28px rgba(253, 224, 71, 0.32),
        0 0 22px rgba(245, 158, 11, 0.25);
      transform-style: preserve-3d;
    }
    .table-board::before {
      content: "";
      position: absolute;
      inset: 4px;
      border-radius: 29px;
      border: 1px solid rgba(254, 240, 138, 0.35);
      pointer-events: none;
    }

    /* DÒNG TRẠNG THÁI + ĐIỂM 2 BÊN */
    .board-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 10px;
      margin-bottom: 6px;
      position: relative;
      z-index: 5;
    }
    .status-strip {
      text-align: center;
      font-size: 11px;
      font-weight: 950;
      color: #fef08a;
      background: rgba(15, 10, 4, 0.78);
      border: 1px solid rgba(253, 224, 71, 0.55);
      border-radius: 999px;
      padding: 3px 12px;
      letter-spacing: 0.4px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.5);
    }
    .mini-icon-btn {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(15, 10, 4, 0.75);
      border: 1px solid rgba(253, 224, 71, 0.5);
      color: #fde68a;
      font-size: 11px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    /* 3 CỘT: LONG - 2 LÁ BÀI 3D - HỔ */
    .arena-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 136px minmax(0, 1fr);
      align-items: center;
      gap: 4px;
      position: relative;
      z-index: 5;
    }

    .side-col {
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 10px 4px;
      border-radius: 18px;
      background: rgba(15, 10, 4, 0.48);
      border: 1.5px solid rgba(253, 224, 71, 0.25);
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      background: rgba(250, 204, 21, 0.22);
      border-color: #fde047;
      box-shadow: 0 0 16px rgba(250, 204, 21, 0.45);
    }
    .side-col.winner-glow {
      animation: winnerPulse 0.85s infinite alternate;
      border-color: #fef08a;
      background: rgba(250, 204, 21, 0.32);
    }
    @keyframes winnerPulse {
      from { box-shadow: 0 0 10px rgba(253, 224, 71, 0.5); transform: scale(1); }
      to { box-shadow: 0 0 24px rgba(253, 224, 71, 0.95); transform: scale(1.03); }
    }

    .side-name {
      font-size: 21px;
      font-weight: 950;
      letter-spacing: 0.6px;
      line-height: 1.05;
    }
    .side-col.dragon .side-name {
      color: #18181b;
      text-shadow: 0 1px 0 #fde047, 0 -1px 0 #fde047, 1px 0 0 #fde047, -1px 0 0 #fde047, 0 3px 8px rgba(0,0,0,0.7);
    }
    .side-col.tiger .side-name {
      color: #ffffff;
      text-shadow: 0 2px 10px rgba(253, 224, 71, 0.85), 0 2px 6px rgba(0,0,0,0.8);
    }
    .side-pool {
      font-size: 11.5px;
      font-weight: 950;
      color: #ffffff;
      text-shadow: 0 1px 4px rgba(0,0,0,0.85);
      font-variant-numeric: tabular-nums;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-my-bet {
      font-size: 9.5px;
      font-weight: 900;
      color: #6ee7b7;
      min-height: 13px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-cuoc-pill {
      margin-top: 2px;
      background: linear-gradient(180deg, #fef08a 0%, #eab308 55%, #b45309 100%);
      border: 1px solid #fffbeb;
      color: #422006;
      font-size: 10px;
      font-weight: 950;
      padding: 3px 14px;
      border-radius: 999px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.5);
    }

    /* KHU VỰC 2 LÁ BÀI 3D TRUNG TÂM */
    .cards-center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }
    .scores-pair-row {
      width: 100%;
      display: flex;
      justify-content: space-around;
      align-items: center;
      min-height: 20px;
    }
    .card-score-pill {
      font-size: 15px;
      font-weight: 950;
      color: #fef08a;
      text-shadow: 0 2px 6px rgba(0,0,0,0.9);
      opacity: 0;
      transform: scale(0.6);
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card-score-pill.visible {
      opacity: 1;
      transform: scale(1);
    }

    .cards-stage-3d {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      perspective: 1100px;
    }
    .card-3d-wrap {
      width: 62px;
      height: 88px;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);
      border-radius: 8px;
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.72);
    }
    .card-3d-wrap.flipped {
      transform: rotateY(180deg) scale(1.04);
    }
    .card-3d-wrap.dealing-anim {
      animation: dealCardPop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes dealCardPop {
      0% { transform: translateY(-22px) scale(0.75) rotateZ(-8deg); opacity: 0.3; }
      100% { transform: translateY(0) scale(1) rotateZ(0deg); opacity: 1; }
    }

    .card-face-3d {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      border-radius: 8px;
      overflow: hidden;
    }
    .card-back-3d {
      background:
        radial-gradient(circle at 50% 50%, #991b1b 0%, #450a0a 75%, #1c1917 100%);
      border: 2px solid #fde047;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: inset 0 0 10px rgba(253, 224, 71, 0.4);
    }
    .card-back-3d::after {
      content: "🐉🐯";
      font-size: 16px;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.8));
    }

    .card-front-3d {
      background: linear-gradient(160deg, #ffffff 0%, #f8fafc 70%, #e2e8f0 100%);
      transform: rotateY(180deg);
      border: 1.5px solid #cbd5e1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 4px 5px;
    }
    .card-front-3d.red { color: #dc2626; }
    .card-front-3d.black { color: #0f172a; }

    .c-corner {
      font-size: 12px;
      font-weight: 950;
      line-height: 0.95;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: fit-content;
    }
    .c-corner.bot {
      align-self: flex-end;
      transform: rotate(180deg);
    }
    .c-suit-mid {
      font-size: 25px;
      line-height: 1;
      align-self: center;
      filter: drop-shadow(0 1px 1px rgba(0,0,0,0.18));
    }

    /* Ô CỬA HÒA (TIE 1:8) NẰM GỌN DƯỚI 2 LÁ BÀI */
    .tie-center-box {
      width: 100%;
      background: linear-gradient(180deg, rgba(6, 78, 59, 0.88) 0%, rgba(2, 44, 34, 0.95) 100%);
      border: 1.5px solid #34d399;
      border-radius: 10px;
      padding: 3px 6px;
      text-align: center;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0,0,0,0.55);
      transition: transform 0.12s ease;
    }
    .tie-center-box:active {
      transform: scale(0.95);
    }
    .tie-center-box.selected {
      border-color: #fde047;
      box-shadow: 0 0 12px rgba(52, 211, 153, 0.75);
    }
    .tie-title {
      font-size: 10px;
      font-weight: 950;
      color: #6ee7b7;
      letter-spacing: 0.3px;
    }
    .tie-pool {
      font-size: 9.5px;
      font-weight: 800;
      color: #fef08a;
    }

    /* THANH THÔNG SỐ NGƯỜI CHƠI + ĐỒNG HỒ Ở GIỮA */
    .bottom-players-bar {
      margin-top: 6px;
      display: flex;
      align-items: center;
      justify-content: space-around;
      font-size: 11px;
      font-weight: 900;
      color: #fef9c3;
      position: relative;
      z-index: 5;
    }
    .timer-pill-3d {
      background: rgba(15, 10, 4, 0.85);
      border: 1.5px solid #fde047;
      color: #fde047;
      padding: 2px 12px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 950;
      font-variant-numeric: tabular-nums;
      box-shadow: 0 2px 8px rgba(0,0,0,0.6);
    }

    /* THANH SOI CẦU 16 CHẤM */
    .bead-track {
      margin: 7px auto 0;
      background: rgba(15, 10, 4, 0.88);
      border: 1px solid rgba(253, 224, 71, 0.32);
      border-radius: 999px;
      padding: 4px 7px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3px;
      width: 100%;
      position: relative;
      z-index: 5;
    }
    .bead-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #27272a;
      border: 1px solid rgba(255, 255, 255, 0.16);
      flex-shrink: 0;
    }
    .bead-dot.dragon {
      background: radial-gradient(circle at 35% 30%, #f87171, #991b1b);
      border-color: #fecaca;
    }
    .bead-dot.tiger {
      background: radial-gradient(circle at 35% 30%, #fde047, #b45309);
      border-color: #fef9c3;
    }
    .bead-dot.tie {
      background: radial-gradient(circle at 35% 30%, #34d399, #065f46);
      border-color: #a7f3d0;
    }
    .bead-dot.latest {
      box-shadow: 0 0 0 2px #ffffff;
    }

    /* DÃY CHIP TIỀN */
    .controls-card {
      margin-top: 8px;
      background: rgba(18, 21, 31, 0.96);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      border-radius: 16px;
      padding: 8px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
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

    .toast-banner {
      margin-top: 8px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 900;
      min-height: 18px;
      color: var(--gold-bright);
    }
    .toast-banner.win { color: #34d399; }
    .toast-banner.lose { color: #f87171; }

    /* CHAT LIVE 70% - TOP THẮNG 30% */
    .social-split-grid {
      margin-top: 8px;
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 6px;
      align-items: stretch;
    }
    .chat-card, .top-win-card {
      background: rgba(18, 21, 31, 0.95);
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
      white-space: nowrap;
    }
    .section-head-sub {
      font-size: 9.5px;
      font-weight: 700;
      color: #6ee7b7;
    }
    .chat-feed {
      height: 148px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 2px;
    }
    .chat-msg {
      font-size: 11px;
      line-height: 1.32;
      background: rgba(255, 255, 255, 0.04);
      border-radius: 7px;
      padding: 3.5px 6px;
      word-break: break-word;
    }
    .chat-msg.me {
      background: rgba(246, 196, 83, 0.15);
      border: 1px solid rgba(246, 196, 83, 0.32);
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
    }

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
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.24), rgba(255, 255, 255, 0.04));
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
      font-size: 9.5px;
      padding-left: 19px;
      white-space: nowrap;
    }

    /* HẠT HIỆU ỨNG PHÁO HOA / XU BAY KHI THẮNG */
    .fx-particle {
      position: fixed;
      pointer-events: none;
      z-index: 99;
      font-size: 18px;
      animation: flyCoin 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes flyCoin {
      0% { transform: translate(0, 0) scale(0.6) rotate(0deg); opacity: 1; }
      100% { transform: translate(var(--dx), var(--dy)) scale(1.25) rotate(360deg); opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-title">
      <span>🐉 LONG HỔ 3D 🐯</span>
    </div>
    <div class="top-actions">
      <button type="button" class="sound-btn" id="soundToggleBtn" onclick="toggleAudio()">🔊</button>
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
      <div class="hero-longho">LONG HỔ</div>
      <div class="session-meta">
        <span id="roundCode">#1950001</span>
        <span class="live-pill">🟢 BÀN 3D LIVE</span>
      </div>
      <div class="combo-pill" id="comboStreakBadge">🔥 CHUỖI THẮNG x1.0</div>
    </div>

    <div class="table-board" id="tableBoard">
      <div class="board-top-row">
        <button type="button" class="mini-icon-btn" onclick="showRulesToast()" title="Luật chơi">?</button>
        <div class="status-strip" id="statusStrip">ĐANG NHẬN CƯỢC</div>
        <button type="button" class="mini-icon-btn" onclick="syncServerState(true)" title="Làm mới">↻</button>
      </div>

      <div class="arena-row">
        <!-- CỬA LONG -->
        <div class="side-col dragon" id="colDRAGON" onclick="placeDirectBet('DRAGON')">
          <div class="side-name">LONG</div>
          <div class="side-pool" id="poolDRAGON">0</div>
          <div class="side-my-bet" id="myBetDRAGON"></div>
          <div class="side-cuoc-pill">CƯỢC</div>
        </div>

        <!-- TRUNG TÂM: 2 LÁ BÀI 3D + ĐIỂM + CỬA HÒA -->
        <div class="cards-center-col">
          <div class="scores-pair-row">
            <span class="card-score-pill" id="scoreDragon">0</span>
            <span class="card-score-pill" id="scoreTiger">0</span>
          </div>

          <div class="cards-stage-3d">
            <div class="card-3d-wrap" id="cardDragonWrap">
              <div class="card-face-3d card-back-3d"></div>
              <div class="card-face-3d card-front-3d" id="cardDragonFront"></div>
            </div>
            <div class="card-3d-wrap" id="cardTigerWrap">
              <div class="card-face-3d card-back-3d"></div>
              <div class="card-face-3d card-front-3d" id="cardTigerFront"></div>
            </div>
          </div>

          <div class="tie-center-box" id="colTIE" onclick="placeDirectBet('TIE')">
            <div class="tie-title">HÒA (1:8)</div>
            <div class="tie-pool" id="poolTIE">0</div>
            <div class="side-my-bet" id="myBetTIE" style="min-height:0;font-size:8.5px;"></div>
          </div>
        </div>

        <!-- CỬA HỔ -->
        <div class="side-col tiger" id="colTIGER" onclick="placeDirectBet('TIGER')">
          <div class="side-name">HỔ</div>
          <div class="side-pool" id="poolTIGER">0</div>
          <div class="side-my-bet" id="myBetTIGER"></div>
          <div class="side-cuoc-pill">CƯỢC</div>
        </div>
      </div>

      <div class="bottom-players-bar">
        <span><span id="cntDRAGON">62</span> 👤</span>
        <span class="timer-pill-3d" id="hubTimerBadge">00:25</span>
        <span>👤 <span id="cntTIGER">62</span></span>
      </div>

      <div class="bead-track" id="beadTrack"></div>
    </div>

    <!-- DÃY CHIP TIỀN -->
    <div class="controls-card">
      <div class="chip-row" id="chipRow"></div>
    </div>

    <div class="toast-banner" id="toastBanner"></div>

    <!-- CHAT LIVE + TOP THẮNG -->
    <div class="social-split-grid">
      <div class="chat-card">
        <div class="section-head-row">
          <div class="section-head-title">💬 CHAT LIVE</div>
          <div class="section-head-sub" id="onlineChatCount">🟢 142</div>
        </div>
        <div class="chat-feed" id="chatFeed"></div>
        <form class="chat-input-row" onsubmit="sendPlayerChat(event)">
          <input type="text" class="chat-input" id="chatInput" maxlength="90" placeholder="Chém gió cầu Long Hổ..." autocomplete="off" />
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


    const urlParams = new URLSearchParams(window.location.search);
    function resolveTelegramUserId() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        const id = String(tg.initDataUnsafe.user.id);
        try { localStorage.setItem("gbh_tg_uid", id); } catch (e) {}
        return id;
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

    // Âm thanh Web Audio API tổng hợp (tiếng chip, lật bài, thắng lớn)
    let soundEnabled = true;
    let audioCtx = null;
    function playTone(freq, type = "sine", duration = 0.08, gainVal = 0.08) {
      if (!soundEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      } catch (e) {}
    }
    function toggleAudio() {
      soundEnabled = !soundEnabled;
      document.getElementById("soundToggleBtn").textContent = soundEnabled ? "🔊" : "🔇";
      if (soundEnabled) playTone(660, "triangle", 0.09, 0.08);
    }

    let selectedChip = 10000;
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let serverState = null;
    let isSubmitting = false;
    let pendingBetsCount = 0;
    let serverTimeOffsetMs = 0;
    let isSyncingNow = false;

    const CHIPS = [
      { value: 10000, label: "10K" },
      { value: 20000, label: "20K" },
      { value: 50000, label: "50K" },
      { value: 100000, label: "100K" },
      { value: 200000, label: "200K" },
      { value: 500000, label: "500K" },
      { value: 1000000, label: "1M" },
      { value: "ALL", label: "🔥 ALL IN", allin: true }
    ];

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }
    function fmtMoney(n) {
      return fmtNum(n) + "đ";
    }

    function renderCardFace(elId, card) {
      const el = document.getElementById(elId);
      if (!el || !card) return;
      const isRed = card.suit === "♥" || card.suit === "♦";
      el.className = "card-face-3d card-front-3d " + (isRed ? "red" : "black");
      el.innerHTML = \`
        <div class="c-corner"><span>\${card.label}</span><span>\${card.suit}</span></div>
        <div class="c-suit-mid">\${card.suit}</div>
        <div class="c-corner bot"><span>\${card.label}</span><span>\${card.suit}</span></div>
      \`;
    }

    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      const list = Array.isArray(history) && history.length ? history : ["D","T","D","D","T","E","D","T","T","D","D","T","D","T","D","T"];
      track.innerHTML = list.slice(-16).map((v, idx, arr) => {
        const cls = v === "D" ? "dragon" : (v === "T" ? "tiger" : "tie");
        const isLast = idx === arr.length - 1 ? "latest" : "";
        return \`<span class="bead-dot \${cls} \${isLast}"></span>\`;
      }).join("");
    }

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

    function selectChipAmount(val) {
      selectedChip = val;
      playTone(520, "triangle", 0.06, 0.07);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    function spawnWinParticles() {
      const icons = ["🪙", "✨", "💰", "🔥"];
      for (let i = 0; i < 16; i++) {
        const p = document.createElement("div");
        p.className = "fx-particle";
        p.textContent = icons[i % icons.length];
        p.style.left = (35 + Math.random() * 30) + "vw";
        p.style.top = (32 + Math.random() * 14) + "vh";
        p.style.setProperty("--dx", ((Math.random() - 0.5) * 220) + "px");
        p.style.setProperty("--dy", (-80 - Math.random() * 160) + "px");
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1200);
      }
    }

    function showRulesToast() {
      setToast("📖 Luật: A=1 ... K=13. Long/Hổ 1 ăn 1.95 | Hòa 1 ăn 8 (hoàn 50% Long/Hổ)", "");
    }

    async function placeDirectBet(side) {
      if (!serverState || !serverState.canBet) {
        setToast("⛔ Đã khóa sổ cược phiên này!", "lose");
        return;
      }
      const chosenChip = selectedChip;
      const curBal = Number(serverState.balance || 0);
      const estAmount = chosenChip === "ALL" ? curBal : Number(chosenChip || 0);
      if (estAmount <= 0 || curBal < estAmount) {
        setToast(\`Số dư không đủ (\${fmtMoney(curBal)})!\`, "lose");
        return;
      }

      const prevSnapshot = {
        balance: curBal,
        myBetDRAGON: Number(serverState.myBetDRAGON || 0),
        myBetTIGER: Number(serverState.myBetTIGER || 0),
        myBetTIE: Number(serverState.myBetTIE || 0),
        poolDRAGON: Number(serverState.poolDRAGON || 0),
        poolTIGER: Number(serverState.poolTIGER || 0),
        poolTIE: Number(serverState.poolTIE || 0),
        cntDRAGON: Number(serverState.cntDRAGON || 0),
        cntTIGER: Number(serverState.cntTIGER || 0),
      };

      serverState.balance = Math.max(0, curBal - estAmount);
      if (side === "DRAGON") {
        if (serverState.myBetDRAGON === 0) serverState.cntDRAGON += 1;
        serverState.myBetDRAGON += estAmount;
        serverState.poolDRAGON += estAmount;
      } else if (side === "TIGER") {
        if (serverState.myBetTIGER === 0) serverState.cntTIGER += 1;
        serverState.myBetTIGER += estAmount;
        serverState.poolTIGER += estAmount;
      } else {
        serverState.myBetTIE += estAmount;
        serverState.poolTIE += estAmount;
      }

      playTone(780, "sine", 0.07, 0.09);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      const labelMap = { DRAGON: "LONG", TIGER: "HỔ", TIE: "HÒA" };
      setToast(\`✅ Cược \${labelMap[side]} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      isSubmitting = true;
      try {
        const res = await fetch("/api/longho/bet", {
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
      document.getElementById("poolDRAGON").textContent = fmtNum(serverState.poolDRAGON);
      document.getElementById("poolTIGER").textContent = fmtNum(serverState.poolTIGER);
      document.getElementById("poolTIE").textContent = fmtNum(serverState.poolTIE);
      document.getElementById("cntDRAGON").textContent = serverState.cntDRAGON;
      document.getElementById("cntTIGER").textContent = serverState.cntTIGER;

      const myD = serverState.myBetDRAGON || 0;
      const myT = serverState.myBetTIGER || 0;
      const myE = serverState.myBetTIE || 0;
      document.getElementById("myBetDRAGON").textContent = myD > 0 ? \`Cược: \${fmtNum(myD)}đ\` : "";
      document.getElementById("myBetTIGER").textContent = myT > 0 ? \`Cược: \${fmtNum(myT)}đ\` : "";
      document.getElementById("myBetTIE").textContent = myE > 0 ? \`Cược: \${fmtNum(myE)}đ\` : "";

      const colD = document.getElementById("colDRAGON");
      const colT = document.getElementById("colTIGER");
      const colE = document.getElementById("colTIE");
      colD.classList.toggle("selected", myD > 0);
      colT.classList.toggle("selected", myT > 0);
      colE.classList.toggle("selected", myE > 0);

      const dWrap = document.getElementById("cardDragonWrap");
      const tWrap = document.getElementById("cardTigerWrap");
      const sDragon = document.getElementById("scoreDragon");
      const sTiger = document.getElementById("scoreTiger");
      const statusEl = document.getElementById("statusStrip");
      const badge = document.getElementById("hubTimerBadge");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        dWrap.classList.remove("flipped");
        tWrap.classList.remove("flipped");
        dWrap.classList.remove("dealing-anim");
        tWrap.classList.remove("dealing-anim");
        void dWrap.offsetWidth;
        dWrap.classList.add("dealing-anim");
        tWrap.classList.add("dealing-anim");
        sDragon.classList.remove("visible");
        sTiger.classList.remove("visible");
        colD.classList.remove("winner-glow");
        colT.classList.remove("winner-glow");
        colE.classList.remove("winner-glow");
        setToast("");
        playTone(440, "triangle", 0.1, 0.06);
      }

      const secFmt = String(serverState.timeLeft).padStart(2, "0");
      badge.textContent = \`00:\${secFmt}\`;

      if (serverState.phase === "BETTING") {
        dWrap.classList.remove("flipped");
        tWrap.classList.remove("flipped");
        sDragon.classList.remove("visible");
        sTiger.classList.remove("visible");
        colD.classList.remove("winner-glow");
        colT.classList.remove("winner-glow");
        colE.classList.remove("winner-glow");
        statusEl.textContent = serverState.canBet ? "ĐANG NHẬN CƯỢC" : "KHÓA SỔ CƯỢC";
      } else {
        statusEl.textContent = "MỞ BÀI KẾT QUẢ";
        if (serverState.cards && serverState.cards.dragon && serverState.cards.tiger) {
          const dc = serverState.cards.dragon;
          const tc = serverState.cards.tiger;
          renderCardFace("cardDragonFront", dc);
          renderCardFace("cardTigerFront", tc);

          if (!dWrap.classList.contains("flipped")) {
            playTone(620, "sine", 0.12, 0.08);
          }
          dWrap.classList.add("flipped");
          sDragon.textContent = String(dc.value);
          sDragon.classList.add("visible");

          setTimeout(() => {
            if (serverState && serverState.phase === "RESULT") {
              if (!tWrap.classList.contains("flipped")) {
                playTone(740, "sine", 0.14, 0.09);
              }
              tWrap.classList.add("flipped");
              sTiger.textContent = String(tc.value);
              sTiger.classList.add("visible");
            }
          }, 280);

          if (dc.value > tc.value) colD.classList.add("winner-glow");
          else if (tc.value > dc.value) colT.classList.add("winner-glow");
          else colE.classList.add("winner-glow");
        }

        if (serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            const comboTag = st.comboMult && st.comboMult > 1 ? \` (Combo x\${st.comboMult})\` : "";
            setToast(\`🎉 THẮNG +\${fmtMoney(st.payout)}\${comboTag}!\`, "win");
            spawnWinParticles();
            playTone(880, "triangle", 0.25, 0.12);
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
          } else if (st.nearMissMsg) {
            setToast(st.nearMissMsg, "lose");
            if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("medium");
          }
        }

        const comboEl = document.getElementById("comboStreakBadge");
        if (comboEl) {
          const streak = Number(serverState.winStreak || 0);
          const mult = Number(serverState.comboMult || 1);
          if (streak >= 2) {
            comboEl.textContent = \`🔥 CHUỖI THẮNG \${streak} TAY — THƯỞNG x\${mult}\`;
            comboEl.classList.add("active");
          } else {
            comboEl.classList.remove("active");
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
    async function syncServerState(force = false) {
      if (isSubmitting && !force) return;
      if (isSyncingNow && !force) return;
      isSyncingNow = true;
      const mySeq = ++syncSeq;
      const reqStart = Date.now();
      try {
        const res = await fetch("/api/longho/state", {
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
      const roundId = 1950000 + Math.floor(estServerSec / 35);
      const elapsed = estServerSec % 35;
      const isBetting = elapsed < 25;
      const timeLeft = isBetting ? (25 - elapsed) : (35 - elapsed);
      const canBet = isBetting && timeLeft > 4;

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

    let topWinners = [];
    let globalBigWins = [];
    let bigWinDisplayIndex = 0;
    let lastShownBigWinId = "";

    function escapeHtml(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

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

      const gameTag = item.gameLabel || "LONG HỔ";
      const amtStr = Number(item.amount || 0).toLocaleString("vi-VN") + "đ";
      if (badgeEl) {
        badgeEl.textContent = item.game === "TAIXIU" ? "🎲 TÀI XỈU" : (item.game === "XOCDIA" ? "🪙 XÓC ĐĨA" : "🐉 LONG HỔ");
      }
      textEl.style.opacity = "0.35";
      setTimeout(() => {
        textEl.textContent = "[" + gameTag + "] " + item.user + " thắng lớn +" + amtStr;
        textEl.style.opacity = "1";
      }, 150);
    }

    function appendChat(user, text, isMe = false) {
      const feed = document.getElementById("chatFeed");
      if (!feed) return;
      const div = document.createElement("div");
      div.className = "chat-msg" + (isMe ? " me" : "");
      div.innerHTML = '<span class="chat-user">' + escapeHtml(user) + ':</span><span class="chat-text">' + escapeHtml(text) + '</span>';
      feed.appendChild(div);
      while (feed.children.length > 30) feed.removeChild(feed.firstChild);
      feed.scrollTop = feed.scrollHeight;
    }

    function sendPlayerChat(e) {
      if (e) e.preventDefault();
      const inp = document.getElementById("chatInput");
      const val = (inp.value || "").trim();
      if (!val) return;
      const myName = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && (tg.initDataUnsafe.user.username || tg.initDataUnsafe.user.first_name)) || "Bạn";
      appendChat(myName, val, true);
      inp.value = "";
      inp.blur();
    }

    function renderTopWinners() {
      const el = document.getElementById("topWinList");
      if (!el) return;
      const list = (serverState && Array.isArray(serverState.topWinners) && serverState.topWinners.length)
        ? serverState.topWinners
        : topWinners;
      if (!list || !list.length) return;
      topWinners = list;
      const sorted = [...list].sort((a, b) => b.amount - a.amount).slice(0, 5);
      el.innerHTML = sorted.map((w, i) =>
        '<div class="top-win-item rank-' + (i + 1) + '">' +
          '<div class="top-win-top">' +
            '<span class="rank-badge">' + (i === 0 ? '👑' : (i + 1)) + '</span>' +
            '<span class="top-win-name">' + escapeHtml(w.name) + '</span>' +
          '</div>' +
          '<div class="top-win-amount">+' + (w.amount / 1000000).toFixed(1).replace('.0', '') + 'M</div>' +
        '</div>'
      ).join("");
    }

    const CHAT_BOT_NAMES = [
      "Tay666668", "tayphu500k", "lungmat5885", "hoai0171286", "haixin2chuc",
      "Anhminhbao1", "traihn1991", "baolamMamam", "choxincaitetton", "the-ky",
      "linhgl021", "vtdaivip", "Bomalkam", "KhongMinh369", "minhquan88",
      "datvip99", "hungpro79", "namtayto", "kietsoicau", "longbep68"
    ];

    function spawnVirtualChat() {
      const lines = [
        "vã Long 200k tay này sáng cửa",
        "bệt Long 3 tay rồi theo tiếp ae",
        "lót nhẹ Hòa 20k kiếm x8 nào",
        "Hổ vừa ra K át vía thật sự",
        "cầu 1-1 đẹp quá chốt Hổ 100k",
        "húp ngọt tay trước rồi ae ơi",
        "bên Tài Xỉu vừa có ông húp đậm kìa",
        "tay này nghiêng Hổ hơn ae ơi"
      ];
      const topSet = new Set((topWinners || []).slice(0, 5).map(x => x.name));
      const pool = CHAT_BOT_NAMES.filter(n => !topSet.has(n));
      const u = (pool.length ? pool : CHAT_BOT_NAMES)[Math.floor(Math.random() * (pool.length || CHAT_BOT_NAMES.length))];
      const t = lines[Math.floor(Math.random() * lines.length)];
      appendChat(u, t, false);
    }

    function initGame() {
      renderChips();
      renderBeads();
      spawnVirtualChat();
      spawnVirtualChat();
      syncServerState(true).then(() => {
        renderTopWinners();
        renderGlobalBigWinTicker();
      });

      let lastBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 35;
        if ((mod === 25 || mod === 0) && lastBoundarySec !== estServerSec) {
          lastBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            renderTopWinners();
            renderGlobalBigWinTicker();
          });
        }
      }, 120);
      setInterval(() => syncServerState().then(() => {
        renderTopWinners();
      }), 800);
      setInterval(renderGlobalBigWinTicker, 3200);
      setInterval(spawnVirtualChat, 4000);
    }

    initGame();
  </script>
</body>
</html>`;

// =========================================================================
// LOGIC SERVER ĐỒNG BỘ 24/24 CHO GAME LONG HỔ 3D & THÔNG BÁO THẮNG LỚN 3 GAME
// =========================================================================
const LH_ROUND_CYCLE = 35; // 25s đặt cược + 10s mở bài & trả thưởng
const LH_BET_WINDOW = 25;
const LH_LOCK_LAST = 4;

const SUITS = ["♠", "♣", "♥", "♦"];
const RANKS = [
  { label: "A", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
  { label: "10", value: 10 },
  { label: "J", value: 11 },
  { label: "Q", value: 12 },
  { label: "K", value: 13 },
];

// Danh sách 100 Bot tự động chơi 24/24 trên server (hoạt động liên tục kể cả khi không ai vào game)
const SERVER_BOT_PROFILES = [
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
  { name: "thanhtung90", baseBank: 2480000, style: "mid" },
  { name: "hoangnam_dn", baseBank: 2360000, style: "low" },
  { name: "quanghuy89", baseBank: 2250000, style: "mid" },
  { name: "minhtri_vip", baseBank: 2150000, style: "high" },
  { name: "ducthanh77", baseBank: 2050000, style: "mid" },
  { name: "baolong999", baseBank: 1960000, style: "high" },
  { name: "anhkhoa88", baseBank: 1870000, style: "mid" },
  { name: "tuanminh68", baseBank: 1780000, style: "low" },
  { name: "huyhoang79", baseBank: 1700000, style: "mid" },
  { name: "namkhanh95", baseBank: 1620000, style: "low" },
  { name: "giahan_xinh", baseBank: 1550000, style: "low" },
  { name: "linhchi98", baseBank: 1480000, style: "mid" },
  { name: "thuyduong96", baseBank: 1410000, style: "low" },
  { name: "phuongthao_vip", baseBank: 1350000, style: "mid" },
  { name: "minhngoc88", baseBank: 1290000, style: "mid" },
  { name: "trucquynh94", baseBank: 1230000, style: "low" },
  { name: "hoanganh_pro", baseBank: 1180000, style: "high" },
  { name: "kiencang99", baseBank: 1130000, style: "mid" },
  { name: "dungbui86", baseBank: 1080000, style: "low" },
  { name: "lamtruong79", baseBank: 1030000, style: "mid" },
  { name: "vietanh91", baseBank: 980000, style: "mid" },
  { name: "thienan68", baseBank: 940000, style: "low" },
  { name: "phatloc888", baseBank: 900000, style: "high" },
  { name: "daigiabaclieu", baseBank: 860000, style: "high" },
  { name: "thantai7979", baseBank: 820000, style: "high" },
  { name: "onghoangcau", baseBank: 780000, style: "mid" },
  { name: "sieuquay99", baseBank: 750000, style: "mid" },
  { name: "bacthaysoicau", baseBank: 720000, style: "mid" },
  { name: "vuaallin88", baseBank: 690000, style: "high" },
  { name: "chienthan68", baseBank: 660000, style: "mid" },
  { name: "caothu9x", baseBank: 630000, style: "low" },
  { name: "sattrung88", baseBank: 600000, style: "mid" },
  { name: "hoangkim99", baseBank: 575000, style: "high" },
  { name: "kimcuong68", baseBank: 550000, style: "mid" },
  { name: "bachkim79", baseBank: 525000, style: "mid" },
  { name: "ngocrong88", baseBank: 500000, style: "low" },
  { name: "rongvang999", baseBank: 480000, style: "high" },
  { name: "hoduong68", baseBank: 460000, style: "mid" },
  { name: "macao_vip", baseBank: 440000, style: "high" },
  { name: "lasvegas88", baseBank: 420000, style: "high" },
  { name: "hongkong79", baseBank: 400000, style: "mid" },
  { name: "saigon_night", baseBank: 380000, style: "low" },
  { name: "hanoi_pho", baseBank: 365000, style: "low" },
  { name: "danang_boy", baseBank: 350000, style: "mid" },
  { name: "haiphong_vip", baseBank: 335000, style: "high" },
  { name: "cantho68", baseBank: 320000, style: "low" },
  { name: "binhduong99", baseBank: 305000, style: "mid" },
  { name: "dongnai79", baseBank: 290000, style: "low" },
  { name: "vungtau88", baseBank: 275000, style: "mid" },
  { name: "nhatrang68", baseBank: 260000, style: "low" },
  { name: "dalat_chill", baseBank: 250000, style: "low" }
];

function detHash32(seed) {
  let h = (seed ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

// Engine bot chạy tự động 24/24 trên server: tính toán xác định từng lệnh cược của 100 bot theo thời gian thực
function getDeterministicRoundBotActivity(roundId, maxElapsedSec = 21) {
  const effectiveSec = Math.max(0, Math.min(maxElapsedSec, LH_BET_WINDOW - LH_LOCK_LAST));
  const totalBotsInRound = 26 + (detHash32(roundId * 31 + 7) % 14);
  const usedIdx = new Set();
  const bets = [];

  let poolDRAGON = 0;
  let poolTIGER = 0;
  let poolTIE = 0;
  let cntDRAGON = 0;
  let cntTIGER = 0;

  const sideTable = ["DRAGON", "TIGER", "DRAGON", "TIGER", "DRAGON", "TIGER", "TIE"];
  const highChips = [1500000, 2500000, 4000000, 6000000, 9000000];
  const midChips = [300000, 500000, 1000000, 2000000];
  const lowChips = [50000, 100000, 200000, 300000];
  const tieChips = [50000, 100000, 200000, 500000];

  for (let i = 0; i < totalBotsInRound; i++) {
    const h1 = detHash32(roundId * 1009 + i * 97 + 13);
    let bIdx = h1 % SERVER_BOT_PROFILES.length;
    while (usedIdx.has(bIdx)) {
      bIdx = (bIdx + 1) % SERVER_BOT_PROFILES.length;
    }
    usedIdx.add(bIdx);

    const secPlaced = detHash32(roundId * 2027 + i * 53 + 19) % 21;
    if (secPlaced > effectiveSec) continue;

    const bot = SERVER_BOT_PROFILES[bIdx];
    const h2 = detHash32(roundId * 3037 + i * 71 + 29);
    const side = sideTable[h2 % sideTable.length];

    let amount = 100000;
    if (side === "TIE") {
      amount = tieChips[(h2 >>> 4) % tieChips.length];
    } else if (bot.style === "high") {
      amount = highChips[(h2 >>> 4) % highChips.length];
    } else if (bot.style === "mid") {
      amount = midChips[(h2 >>> 4) % midChips.length];
    } else {
      amount = lowChips[(h2 >>> 4) % lowChips.length];
    }

    bets.push({ name: bot.name, side, amount, secPlaced });
    if (side === "DRAGON") {
      poolDRAGON += amount;
      cntDRAGON += 1;
    } else if (side === "TIGER") {
      poolTIGER += amount;
      cntTIGER += 1;
    } else {
      poolTIE += amount;
    }
  }

  return { poolDRAGON, poolTIGER, poolTIE, cntDRAGON, cntTIGER, bets };
}

function getLongHoClock() {
  const nowSec = Math.floor(Date.now() / 1000);
  const roundId = 1950000 + Math.floor(nowSec / LH_ROUND_CYCLE);
  const elapsedInRound = nowSec % LH_ROUND_CYCLE;
  const isBetting = elapsedInRound < LH_BET_WINDOW;
  const timeLeft = isBetting ? LH_BET_WINDOW - elapsedInRound : LH_ROUND_CYCLE - elapsedInRound;
  const canBet = isBetting && timeLeft > LH_LOCK_LAST;
  return {
    roundId,
    elapsedInRound,
    phase: isBetting ? "BETTING" : "RESULT",
    timeLeft,
    canBet,
  };
}

async function getDeterministicLongHoCards(roundId, env) {
  const seedStr = `LH:${roundId}:${(env && env.ADMIN_SECRET) || "GAME_BAI_HUB_2026"}`;
  const data = new TextEncoder().encode(seedStr);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const b = new Uint8Array(hashBuf);

  const dIdx = b[0] % 52;
  let tIdx = b[1] % 52;
  if (tIdx === dIdx) tIdx = (dIdx + 17) % 52;

  const dRank = RANKS[dIdx % 13];
  const dSuit = SUITS[Math.floor(dIdx / 13)];
  const tRank = RANKS[tIdx % 13];
  const tSuit = SUITS[Math.floor(tIdx / 13)];

  return {
    dragon: { label: dRank.label, value: dRank.value, suit: dSuit },
    tiger: { label: tRank.label, value: tRank.value, suit: tSuit },
  };
}

async function getLongHoRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 15; r <= endRound; r++) {
    const { dragon, tiger } = await getDeterministicLongHoCards(r, env);
    if (dragon.value > tiger.value) list.push("D");
    else if (tiger.value > dragon.value) list.push("T");
    else list.push("E");
  }
  return list;
}

// =========================================================================
// HỆ THỐNG THÔNG BÁO THẮNG LỚN CHUNG CẢ 3 GAME (LONG HỔ - TÀI XỈU - XÓC ĐĨA)
// =========================================================================
const GLOBAL_BIG_WIN_KV_KEY = "GLOBAL_BIG_WIN_FEED_V1";
const BIG_WIN_THRESHOLD = 1000000; // Từ 1.000.000đ trở lên thông báo liên thông cả 3 game
let MEMORY_GLOBAL_BIG_WINS = [];

export async function publishGlobalBigWin(entry, env) {
  if (!entry || !entry.user || Number(entry.amount || 0) < BIG_WIN_THRESHOLD) return;
  const gameCode = String(entry.game || "LONGHO").toUpperCase();
  const gameLabelMap = {
    LONGHO: "LONG HỔ",
    TAIXIU: "TÀI XỈU",
    XOCDIA: "XÓC ĐĨA",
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

  let feed = await getGlobalBigWins(env, true);
  if (feed.some((x) => x.id === normalized.id)) return;

  feed = [normalized, ...feed]
    .sort((a, b) => (b.ts || 0) - (a.ts || 0))
    .slice(0, 25);

  MEMORY_GLOBAL_BIG_WINS = feed;
  if (env && env.BOT_KV) {
    try {
      await env.BOT_KV.put(GLOBAL_BIG_WIN_KV_KEY, JSON.stringify(feed), { expirationTtl: 86400 });
    } catch (e) {}
  }
}

export async function getGlobalBigWins(env, rawOnly = false) {
  if (env && env.BOT_KV) {
    try {
      const stored = await env.BOT_KV.get(GLOBAL_BIG_WIN_KV_KEY, { type: "json" });
      if (Array.isArray(stored) && stored.length) {
        MEMORY_GLOBAL_BIG_WINS = stored;
      }
    } catch (e) {}
  }
  if (rawOnly) return MEMORY_GLOBAL_BIG_WINS;

  const nowSec = Math.floor(Date.now() / 1000);
  const syntheticFeed = [];

  // 1. Thắng lớn từ các phiên Long Hổ gần nhất
  const curLhRound = 1950000 + Math.floor(nowSec / LH_ROUND_CYCLE);
  const lastDoneLh = (nowSec % LH_ROUND_CYCLE) >= LH_BET_WINDOW ? curLhRound : curLhRound - 1;
  for (let r = lastDoneLh; r >= lastDoneLh - 3; r--) {
    const { dragon, tiger } = await getDeterministicLongHoCards(r, env);
    const winSide = dragon.value > tiger.value ? "DRAGON" : (tiger.value > dragon.value ? "TIGER" : "TIE");
    const act = getDeterministicRoundBotActivity(r, LH_BET_WINDOW);
    let topBot = null;
    let topWon = 0;
    for (const b of act.bets) {
      let won = 0;
      if (winSide === "TIE") {
        won = b.side === "TIE" ? Math.floor(b.amount * 9.0) : Math.floor(b.amount * 0.5);
      } else if (b.side === winSide) {
        won = Math.floor(b.amount * 1.95);
      }
      if (won > topWon) {
        topWon = won;
        topBot = b.name;
      }
    }
    if (topBot && topWon >= BIG_WIN_THRESHOLD) {
      syntheticFeed.push({
        id: `LH_${r}_${topBot}`,
        game: "LONGHO",
        gameLabel: "LONG HỔ",
        user: topBot,
        amount: topWon,
        roundId: r,
        ts: (r - 1950000) * LH_ROUND_CYCLE * 1000 + 25000,
      });
    }
  }

  // 2. Thắng lớn tự động 24/24 từ Tài Xỉu & Xóc Đĩa để liên thông thông báo 3 game
  const otherGames = [
    { game: "TAIXIU", gameLabel: "TÀI XỈU", salt: 7717 },
    { game: "XOCDIA", gameLabel: "XÓC ĐĨA", salt: 9923 },
  ];
  for (const og of otherGames) {
    for (let k = 0; k < 3; k++) {
      const r = lastDoneLh - k;
      const h = detHash32(r * og.salt + 101);
      const bot = SERVER_BOT_PROFILES[h % 35];
      const mult = 2 + ((h >>> 8) % 8);
      const amt = mult * 1000000 + (((h >>> 12) % 9) * 100000);
      syntheticFeed.push({
        id: `${og.game}_${r}_${bot.name}`,
        game: og.game,
        gameLabel: og.gameLabel,
        user: bot.name,
        amount: amt,
        roundId: r,
        ts: (r - 1950000) * LH_ROUND_CYCLE * 1000 + 24000 - k * 1000,
      });
    }
  }

  const mergedMap = new Map();
  for (const item of [...MEMORY_GLOBAL_BIG_WINS, ...syntheticFeed]) {
    if (!mergedMap.has(item.id)) {
      mergedMap.set(item.id, item);
    }
  }

  return Array.from(mergedMap.values())
    .sort((a, b) => (b.ts || 0) - (a.ts || 0))
    .slice(0, 15);
}

// API chung cho Tài Xỉu & Xóc Đĩa gửi/nhận thông báo thắng lớn liên game
export async function handleSharedGlobalBigWins(request, env) {
  if (request.method === "POST") {
    const body = await request.json().catch(() => ({}));
    if (body && body.action === "publish" && body.entry) {
      await publishGlobalBigWin(body.entry, env);
    }
  }
  const list = await getGlobalBigWins(env, false);
  return new Response(JSON.stringify({ ok: true, bigWins: list }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// Tính BXH Top Thắng 24/24 của 100 bot trên server (tự cập nhật liên tục kể cả khi không ai vào game)
async function get247BotLeaderboard(currentRoundId, includeCurrent, env, realUserTopMap = null) {
  const bankMap = new Map();
  for (const b of SERVER_BOT_PROFILES) {
    bankMap.set(b.name, b.baseBank);
  }

  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const startRound = endRound - 23;
  for (let r = startRound; r <= endRound; r++) {
    const { dragon, tiger } = await getDeterministicLongHoCards(r, env);
    const winSide = dragon.value > tiger.value ? "DRAGON" : (tiger.value > dragon.value ? "TIGER" : "TIE");
    const act = getDeterministicRoundBotActivity(r, LH_BET_WINDOW);
    for (const bet of act.bets) {
      let won = 0;
      if (winSide === "TIE") {
        won = bet.side === "TIE" ? Math.floor(bet.amount * 9.0) : Math.floor(bet.amount * 0.5);
      } else if (bet.side === winSide) {
        won = Math.floor(bet.amount * 1.95);
      }
      const delta = won > 0 ? (won - bet.amount) : -bet.amount;
      const prev = bankMap.get(bet.name) || 500000;
      bankMap.set(bet.name, Math.max(250000, prev + delta));
    }
  }

  if (realUserTopMap && typeof realUserTopMap === "object") {
    for (const [uName, uScore] of Object.entries(realUserTopMap)) {
      const prev = bankMap.get(uName) || 0;
      bankMap.set(uName, prev + Number(uScore || 0));
    }
  }

  return Array.from(bankMap.entries())
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);
}

const MEMORY_LH_ROUNDS = new Map();

async function getLongHoLedger(roundId, env) {
  const key = `LH_ROUND_${roundId}`;
  if (MEMORY_LH_ROUNDS.has(key)) return MEMORY_LH_ROUNDS.get(key);
  if (env && env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(key, { type: "json" });
      if (raw && typeof raw === "object") {
        const parsed = {
          totalDragon: Number(raw.totalDragon || 0),
          totalTiger: Number(raw.totalTiger || 0),
          totalTie: Number(raw.totalTie || 0),
          cntDragon: Number(raw.cntDragon || 0),
          cntTiger: Number(raw.cntTiger || 0),
          users: raw.users || {},
        };
        MEMORY_LH_ROUNDS.set(key, parsed);
        return parsed;
      }
    } catch (e) {}
  }
  return { totalDragon: 0, totalTiger: 0, totalTie: 0, cntDragon: 0, cntTiger: 0, users: {} };
}

async function saveLongHoLedger(roundId, ledger, env) {
  const key = `LH_ROUND_${roundId}`;
  MEMORY_LH_ROUNDS.set(key, ledger);
  if (MEMORY_LH_ROUNDS.size > 20) {
    const first = MEMORY_LH_ROUNDS.keys().next().value;
    MEMORY_LH_ROUNDS.delete(first);
  }
  if (!env || !env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), { expirationTtl: 600 });
  } catch (e) {}
}

async function settleLongHoUserIfNeeded(roundId, userId, ledger, config, env, deps, displayName = "") {
  const entry = ledger.users[userId];
  if (!entry) return null;
  const betD = Number(entry.dragon || 0);
  const betT = Number(entry.tiger || 0);
  const betE = Number(entry.tie || 0);
  const totalBet = betD + betT + betE;
  if (totalBet <= 0) return null;

  const { dragon, tiger } = await getDeterministicLongHoCards(roundId, env);
  const mainRate = config.longho_payout_rate || 1.95;
  const tieRate = config.longho_tie_rate || 9.0;

  let payout = 0;
  let nearMissMsg = "";
  if (dragon.value > tiger.value) {
    payout = betD > 0 ? Math.floor(betD * mainRate) : 0;
    if (payout === 0 && betT > 0 && dragon.value - tiger.value === 1) {
      nearMissMsg = `⚡ SUÝT THẮNG! Long (${dragon.label}) chỉ hơn Hổ (${tiger.label}) đúng 1 nút!`;
    }
  } else if (tiger.value > dragon.value) {
    payout = betT > 0 ? Math.floor(betT * mainRate) : 0;
    if (payout === 0 && betD > 0 && tiger.value - dragon.value === 1) {
      nearMissMsg = `⚡ SUÝT THẮNG! Hổ (${tiger.label}) chỉ hơn Long (${dragon.label}) đúng 1 nút!`;
    }
  } else {
    payout = Math.floor(betE * tieRate) + Math.floor(betD * 0.5) + Math.floor(betT * 0.5);
  }

  if (!entry.settled) {
    entry.settled = true;
    entry.payout = payout;
    entry.net = payout - totalBet;
    entry.nearMissMsg = nearMissMsg;
    await saveLongHoLedger(roundId, ledger, env);

    if (payout > 0) {
      const curBal = await deps.getUserBalance(userId, config, env);
      await deps.setUserBalance(userId, curBal + payout, env);

      if (payout >= BIG_WIN_THRESHOLD) {
        const safeUser = displayName || (String(userId).startsWith("guest") ? "Khách_VIP" : `Player_${String(userId).slice(-4)}`);
        await publishGlobalBigWin({
          id: `LH_REAL_${roundId}_${userId}`,
          game: "LONGHO",
          gameLabel: "LONG HỔ",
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
    payout: entry.payout ?? payout,
    net: entry.net ?? (payout - totalBet),
    comboMult: 1.0,
    nearMissMsg: entry.nearMissMsg || nearMissMsg,
  };
}

// Hàm chạy nền 24/24 (gọi trong Cloudflare Worker `scheduled` Cron Trigger hoặc chạy đồng bộ tự động)
export async function runLongHoBackgroundTick247(env, deps) {
  const clock = getLongHoClock();
  const prevRoundId = clock.roundId - 1;
  const targetRound = clock.phase === "RESULT" ? clock.roundId : prevRoundId;

  const { dragon, tiger } = await getDeterministicLongHoCards(targetRound, env);
  const winSide = dragon.value > tiger.value ? "DRAGON" : (tiger.value > dragon.value ? "TIGER" : "TIE");
  const act = getDeterministicRoundBotActivity(targetRound, LH_BET_WINDOW);
  let maxBot = "";
  let maxWon = 0;
  for (const b of act.bets) {
    let won = 0;
    if (winSide === "TIE") {
      won = b.side === "TIE" ? Math.floor(b.amount * 9.0) : Math.floor(b.amount * 0.5);
    } else if (b.side === winSide) {
      won = Math.floor(b.amount * 1.95);
    }
    if (won > maxWon) {
      maxWon = won;
      maxBot = b.name;
    }
  }
  if (maxBot && maxWon >= BIG_WIN_THRESHOLD) {
    await publishGlobalBigWin({
      id: `LH_${targetRound}_${maxBot}`,
      game: "LONGHO",
      gameLabel: "LONG HỔ",
      user: maxBot,
      amount: maxWon,
      roundId: targetRound,
      ts: Date.now(),
    }, env);
  }

  if (deps && typeof deps.loadBotConfig === "function") {
    const config = await deps.loadBotConfig(env);
    const ledger = await getLongHoLedger(prevRoundId, env);
    for (const uid of Object.keys(ledger.users || {})) {
      if (!ledger.users[uid].settled) {
        await settleLongHoUserIfNeeded(prevRoundId, uid, ledger, config, env, deps);
      }
    }
  }
}

async function buildLongHoClientState(userId, config, env, deps, preloaded = {}) {
  const clock = preloaded.clock || getLongHoClock();

  const prevLedger = await getLongHoLedger(clock.roundId - 1, env);
  if (prevLedger.users && prevLedger.users[userId] && !prevLedger.users[userId].settled) {
    await settleLongHoUserIfNeeded(clock.roundId - 1, userId, prevLedger, config, env, deps, preloaded.displayName || "");
  }

  const [ledger, history, balance, topWinners, globalBigWins] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getLongHoLedger(clock.roundId, env),
    getLongHoRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : deps.getUserBalance(userId, config, env),
    get247BotLeaderboard(clock.roundId, clock.phase === "RESULT", env),
    getGlobalBigWins(env, false),
  ]);

  const botAct = getDeterministicRoundBotActivity(clock.roundId, clock.elapsedInRound);
  const uEntry = ledger.users[userId] || { dragon: 0, tiger: 0, tie: 0 };

  let cards = null;
  let settlement = null;
  let finalBalance = balance;
  if (clock.phase === "RESULT") {
    cards = await getDeterministicLongHoCards(clock.roundId, env);
    const wasSettled = Boolean(uEntry.settled);
    settlement = await settleLongHoUserIfNeeded(clock.roundId, userId, ledger, config, env, deps, preloaded.displayName || "");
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
    poolDRAGON: botAct.poolDRAGON + ledger.totalDragon,
    poolTIGER: botAct.poolTIGER + ledger.totalTiger,
    poolTIE: botAct.poolTIE + ledger.totalTie,
    cntDRAGON: botAct.cntDRAGON + ledger.cntDragon,
    cntTIGER: botAct.cntTIGER + ledger.cntTiger,
    myBetDRAGON: Number(uEntry.dragon || 0),
    myBetTIGER: Number(uEntry.tiger || 0),
    myBetTIE: Number(uEntry.tie || 0),
    cards,
    settlement,
    history,
    topWinners,
    globalBigWins,
    balance: finalBalance,
  };
}

export async function handleSharedLongHoState(request, env, deps) {
  const [config, body] = await Promise.all([
    deps.loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = deps.extractVerifiedTelegramUserId(body);
  const state = await buildLongHoClientState(userId, config, env, deps);
  return new Response(JSON.stringify({ ok: true, state }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function handleSharedLongHoBet(request, env, deps) {
  const [config, body] = await Promise.all([
    deps.loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = deps.extractVerifiedTelegramUserId(body);
  const side = ["DRAGON", "TIGER", "TIE"].includes(body.side) ? body.side : "DRAGON";

  if (config.maintenance_mode && !deps.isAdmin(userId, env)) {
    return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const clock = getLongHoClock();
  if (!clock.canBet) {
    return new Response(
      JSON.stringify({ ok: false, error: "⛔ Đã khóa sổ đặt cược phiên này!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const [currentBalance, ledger] = await Promise.all([
    deps.getUserBalance(userId, config, env),
    getLongHoLedger(clock.roundId, env),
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
        JSON.stringify({ ok: false, error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!` }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const newBalance = Math.max(0, currentBalance - betAmount);
  if (!ledger.users[userId]) {
    ledger.users[userId] = { dragon: 0, tiger: 0, tie: 0, settled: false };
  }

  if (side === "DRAGON") {
    if (ledger.users[userId].dragon === 0) ledger.cntDragon += 1;
    ledger.users[userId].dragon += betAmount;
    ledger.totalDragon += betAmount;
  } else if (side === "TIGER") {
    if (ledger.users[userId].tiger === 0) ledger.cntTiger += 1;
    ledger.users[userId].tiger += betAmount;
    ledger.totalTiger += betAmount;
  } else {
    ledger.users[userId].tie += betAmount;
    ledger.totalTie += betAmount;
  }

  const [, , state] = await Promise.all([
    deps.setUserBalance(userId, newBalance, env),
    saveLongHoLedger(clock.roundId, ledger, env),
    buildLongHoClientState(userId, config, env, deps, { clock, ledger, balance: newBalance }),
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
