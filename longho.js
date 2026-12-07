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
      <span class="fomo-badge">🔥 HOT</span>
      <span class="fomo-text" id="fomoTickerText">Đang chờ kết quả phiên...</span>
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
    let hasClockSync = false;
    let lastMonotonicTimerKey = "";
    let lastMonotonicTimeLeft = 999;
    let isSyncingNow = false;

    function calibrateServerClock(serverNowMs, reqStartMs, reqEndMs) {
      if (typeof serverNowMs !== "number" || !isFinite(serverNowMs)) return;
      const rtt = Math.max(0, reqEndMs - reqStartMs);
      const clientMidMs = reqStartMs + Math.floor(rtt / 2);
      const sampleOffset = serverNowMs - clientMidMs;
      if (!hasClockSync) {
        serverTimeOffsetMs = sampleOffset;
        hasClockSync = true;
        return;
      }
      // Bỏ qua các gói tin bị lag mạng bất thường (> 1.5s) để đồng hồ không bị giật
      if (rtt > 1500) return;
      const diff = sampleOffset - serverTimeOffsetMs;
      if (Math.abs(diff) > 1500) {
        serverTimeOffsetMs = sampleOffset;
      } else {
        // Làm mượt nhẹ độ lệch đồng hồ, tránh nhảy số giây qua lại ở ranh giới giây
        serverTimeOffsetMs = Math.round(serverTimeOffsetMs + diff * 0.2);
      }
    }

    function computeAlignedClockState() {
      const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
      const roundId = 1950000 + Math.floor(estServerSec / 35);
      const elapsed = ((estServerSec % 35) + 35) % 35;
      const isBetting = elapsed < 25;
      const phase = isBetting ? "BETTING" : "RESULT";
      let timeLeft = isBetting ? (25 - elapsed) : (35 - elapsed);

      // Chống nhảy ngược giây (ví dụ 14 -> 15) trong cùng một pha của phiên
      const phaseKey = \`\${roundId}:\${phase}\`;
      if (lastMonotonicTimerKey === phaseKey) {
        if (timeLeft > lastMonotonicTimeLeft) {
          timeLeft = lastMonotonicTimeLeft;
        }
      } else {
        lastMonotonicTimerKey = phaseKey;
      }
      lastMonotonicTimeLeft = timeLeft;

      const canBet = isBetting && timeLeft > 4;
      return { roundId, elapsedInRound: elapsed, phase, timeLeft, canBet };
    }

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
      const betReqStart = Date.now();
      try {
        const res = await fetch("/api/longho/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
            displayName: (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && (tg.initDataUnsafe.user.username || tg.initDataUnsafe.user.first_name)) || "",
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
            calibrateServerClock(data.state.serverNow, betReqStart, Date.now());
          }
          serverState = data.state;
          if (hasClockSync && serverState) {
            Object.assign(serverState, computeAlignedClockState());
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
            calibrateServerClock(data.state.serverNow, reqStart, Date.now());
          }
          serverState = data.state;
          if (hasClockSync) {
            const aligned = computeAlignedClockState();
            // Nếu client vừa sang phiên mới nhưng gói tin server trả về còn ở phiên cũ, giữ nguyên đồng hồ mượt của client
            if (aligned.roundId >= serverState.roundId) {
              Object.assign(serverState, aligned);
            }
          }
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState || !hasClockSync) return;
      const aligned = computeAlignedClockState();
      if (
        serverState.roundId !== aligned.roundId ||
        serverState.phase !== aligned.phase ||
        serverState.timeLeft !== aligned.timeLeft ||
        serverState.canBet !== aligned.canBet
      ) {
        Object.assign(serverState, aligned);
        updateUI();
      }
    }

    const SHARED_BOT_POOL = [
      { name: "Tay666668", bank: 4850000, style: "high" },
      { name: "vuaphom99", bank: 4620000, style: "high" },
      { name: "dragon888", bank: 4390000, style: "high" },
      { name: "hổ_chúa", bank: 4180000, style: "high" },
      { name: "quang_vip", bank: 3960000, style: "high" },
      { name: "thần_bài", bank: 3790000, style: "high" },
      { name: "đại_gia_hn", bank: 3610000, style: "high" },
      { name: "minh_tuan", bank: 3440000, style: "mid" },
      { name: "nam_sg68", bank: 3280000, style: "mid" },
      { name: "phong_pro", bank: 3120000, style: "mid" },
      { name: "thanh_79", bank: 2980000, style: "mid" },
      { name: "hoang_long", bank: 2840000, style: "mid" },
      { name: "duy_88", bank: 2710000, style: "mid" },
      { name: "khanh_vip", bank: 2590000, style: "mid" },
      { name: "tu_999", bank: 2470000, style: "mid" },
      { name: "son_tuyet", bank: 2350000, style: "mid" },
      { name: "huy_casino", bank: 2240000, style: "mid" },
      { name: "anh_ba_sg", bank: 2130000, style: "mid" },
      { name: "cuong_77", bank: 2020000, style: "mid" },
      { name: "dat_6868", bank: 1920000, style: "low" },
      { name: "linh_xinh", bank: 1830000, style: "low" },
      { name: "trang_99", bank: 1740000, style: "low" },
      { name: "phuong_68", bank: 1650000, style: "low" },
      { name: "ngoc_anh", bank: 1570000, style: "low" },
      { name: "bao_tram", bank: 1490000, style: "low" },
      { name: "hai_dang", bank: 1410000, style: "low" },
      { name: "duc_anh", bank: 1340000, style: "low" },
      { name: "trung_kien", bank: 1270000, style: "low" },
      { name: "viet_hoang", bank: 1200000, style: "low" },
      { name: "tuan_kiet", bank: 1140000, style: "low" },
      { name: "gia_huy", bank: 1080000, style: "low" },
      { name: "minh_khoi", bank: 1020000, style: "low" },
      { name: "quoc_bao", bank: 960000, style: "low" },
      { name: "anh_tu", bank: 910000, style: "low" },
      { name: "hoang_nam", bank: 860000, style: "low" },
      { name: "thanh_tung", bank: 810000, style: "low" },
      { name: "xuan_truong", bank: 770000, style: "low" },
      { name: "van_toan", bank: 730000, style: "low" },
      { name: "cong_phuong", bank: 690000, style: "low" },
      { name: "quang_hai", bank: 650000, style: "low" },
      { name: "tien_linh", bank: 620000, style: "low" },
      { name: "hung_dung", bank: 590000, style: "low" },
      { name: "van_hau", bank: 560000, style: "low" },
      { name: "duy_manh", bank: 530000, style: "low" },
      { name: "que_ngoc", bank: 500000, style: "low" },
      { name: "bui_tien", bank: 475000, style: "low" },
      { name: "dang_lam", bank: 450000, style: "low" },
      { name: "nguyen_filip", bank: 425000, style: "low" },
      { name: "hoang_duc", bank: 400000, style: "low" },
      { name: "tuan_hai", bank: 380000, style: "low" },
      { name: "van_khang", bank: 360000, style: "low" },
      { name: "thai_son", bank: 340000, style: "low" },
      { name: "dinh_bac", bank: 320000, style: "low" },
      { name: "vi_hao", bank: 300000, style: "low" },
      { name: "hai_long", bank: 285000, style: "low" },
      { name: "ngoc_quang", bank: 270000, style: "low" },
      { name: "van_thanh", bank: 255000, style: "low" },
      { name: "xuan_manh", bank: 240000, style: "low" },
      { name: "thanh_chung", bank: 225000, style: "low" },
      { name: "viet_anh", bank: 210000, style: "low" },
      { name: "tan_tai", bank: 198000, style: "low" },
      { name: "hong_duy", bank: 186000, style: "low" },
      { name: "van_duc", bank: 175000, style: "low" },
      { name: "tuan_anh", bank: 164000, style: "low" },
      { name: "duc_chinh", bank: 154000, style: "low" },
      { name: "tien_dung", bank: 145000, style: "low" },
      { name: "van_lam", bank: 136000, style: "low" },
      { name: "trong_hoang", bank: 128000, style: "low" },
      { name: "anh_duc", bank: 120000, style: "low" },
      { name: "van_quyet", bank: 112000, style: "low" },
      { name: "thanh_luong", bank: 105000, style: "low" },
      { name: "cong_vinh", bank: 98000, style: "low" },
      { name: "minh_phuong", bank: 92000, style: "low" },
      { name: "tai_em", bank: 86000, style: "low" },
      { name: "tan_truong", bank: 80000, style: "low" },
      { name: "phuoc_tu", bank: 75000, style: "low" },
      { name: "nhu_thanh", bank: 70000, style: "low" },
      { name: "viet_thang", bank: 65000, style: "low" },
      { name: "quang_thanh", bank: 60000, style: "low" },
      { name: "bao_khanh", bank: 56000, style: "low" },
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
    const BOT_USERS = SHARED_BOT_POOL.map(b => b.name);
    let topWinners = SHARED_BOT_POOL.slice(0, 15).map((b) => ({
      name: b.name,
      amount: b.bank
    }));
    let lastAnnouncedTopSessionRound = -1;
    let lastRenderedLeaderboardRound = -1;

    function getTopWinnerNamesSet() {
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      return new Set(sorted.map(w => w.name));
    }

    function pickRandomChatBot(excludeName = "") {
      const topSet = getTopWinnerNamesSet();
      const pool = BOT_USERS.filter(u => u !== excludeName && !topSet.has(u));
      const finalPool = pool.length ? pool : BOT_USERS.filter(u => u !== excludeName);
      return finalPool[Math.floor(Math.random() * finalPool.length)];
    }

    function announceSessionTopWinner(roundId, name, amountVal) {
      if (!name || Number(amountVal || 0) <= 0) return;
      if (lastAnnouncedTopSessionRound === roundId) return;
      lastAnnouncedTopSessionRound = roundId;
      const amtStr = Number(amountVal || 0).toLocaleString("vi-VN") + "đ";
      const line = \`\${name} thắng +\${amtStr}\`;
      const el = document.getElementById("fomoTickerText");
      if (el) {
        el.style.opacity = "0.35";
        setTimeout(() => {
          el.textContent = line;
          el.style.opacity = "1";
        }, 160);
      }
    }

    function escapeHtml(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function appendChat(user, text, isMe = false) {
      const feed = document.getElementById("chatFeed");
      if (!feed) return;
      const div = document.createElement("div");
      div.className = "chat-msg" + (isMe ? " me" : "");
      div.innerHTML = \`<span class="chat-user">\${escapeHtml(user)}:</span><span class="chat-text">\${escapeHtml(text)}</span>\`;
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
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      el.innerHTML = sorted.map((w, i) => \`
        <div class="top-win-item rank-\${i + 1}">
          <div class="top-win-top">
            <span class="rank-badge">\${i === 0 ? "👑" : i + 1}</span>
            <span class="top-win-name">\${escapeHtml(w.name)}</span>
          </div>
          <div class="top-win-amount">+\${(w.amount / 1000000).toFixed(1).replace(".0", "")}M</div>
        </div>
      \`).join("");
    }
    function syncSharedFomoFromServerState() {
      if (!serverState) return;
      if (Array.isArray(serverState.topWinners) && serverState.topWinners.length > 0) {
        topWinners = serverState.topWinners.map((item) => ({
          name: String(item.name || "Người chơi"),
          amount: Number(item.amount || 0)
        }));
        if (lastRenderedLeaderboardRound !== serverState.roundId) {
          lastRenderedLeaderboardRound = serverState.roundId;
          renderTopWinners();
        }
      }
      if (
        serverState.phase === "RESULT" &&
        serverState.roundWinner &&
        serverState.roundWinner.name &&
        Number(serverState.roundWinner.amount || 0) > 0
      ) {
        const winRoundId = Number(serverState.roundWinner.roundId || serverState.roundId);
        announceSessionTopWinner(winRoundId, serverState.roundWinner.name, serverState.roundWinner.amount);
        spawnVirtualChat();
      }
    }
    function spawnVirtualChat() {
      const lines = [
        "vã Long 200k tay này sáng cửa",
        "bệt Long 3 tay rồi theo tiếp ae",
        "lót nhẹ Hòa 20k kiếm x8 nào",
        "Hổ vừa ra K át vía thật sự",
        "cầu 1-1 đẹp quá chốt Hổ 100k",
        "húp ngọt tay trước rồi ae ơi",
        "cầu đẹp ae cứ đều tay mà đi",
        "tay này nghiêng Hổ hơn ae ơi"
      ];
      const u = pickRandomChatBot();
      const t = lines[Math.floor(Math.random() * lines.length)];
      appendChat(u, t, false);
    }

    function initGame() {
      renderChips();
      renderBeads();
      renderTopWinners();
      spawnVirtualChat();
      spawnVirtualChat();
      syncServerState(true).then(() => syncSharedFomoFromServerState());

      let lastBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 35;
        if ((mod === 25 || mod === 0) && lastBoundarySec !== estServerSec) {
          lastBoundarySec = estServerSec;
          syncServerState(true).then(() => syncSharedFomoFromServerState());
        }
      }, 120);
      setInterval(() => syncServerState().then(() => syncSharedFomoFromServerState()), 650);
      setInterval(spawnVirtualChat, 3800);
    }

    initGame();
  </script>
</body>
</html>`;

// =========================================================================
// LOGIC SERVER ĐỒNG BỘ CHO GAME LONG HỔ 3D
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
  const seedStr = `LH:${roundId}:${env.ADMIN_SECRET || "GAME_BAI_HUB_2026"}`;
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

const LH_SHARED_BOTS = [
  { name: "Tay666668", base: 4850000, tier: 3 },
  { name: "vuaphom99", base: 4620000, tier: 3 },
  { name: "dragon888", base: 4390000, tier: 3 },
  { name: "hổ_chúa", base: 4180000, tier: 3 },
  { name: "quang_vip", base: 3960000, tier: 3 },
  { name: "thần_bài", base: 3790000, tier: 3 },
  { name: "đại_gia_hn", base: 3610000, tier: 3 },
  { name: "minh_tuan", base: 3440000, tier: 2 },
  { name: "nam_sg68", base: 3280000, tier: 2 },
  { name: "phong_pro", base: 3120000, tier: 2 },
  { name: "thanh_79", base: 2980000, tier: 2 },
  { name: "hoang_long", base: 2840000, tier: 2 },
  { name: "duy_88", base: 2710000, tier: 2 },
  { name: "khanh_vip", base: 2590000, tier: 2 },
  { name: "tu_999", base: 2470000, tier: 2 },
  { name: "son_tuyet", base: 2350000, tier: 2 },
  { name: "huy_casino", base: 2240000, tier: 2 },
  { name: "anh_ba_sg", base: 2130000, tier: 2 },
  { name: "cuong_77", base: 2020000, tier: 2 },
  { name: "dat_6868", base: 1920000, tier: 1 },
  { name: "linh_xinh", base: 1830000, tier: 1 },
  { name: "trang_99", base: 1740000, tier: 1 },
  { name: "phuong_68", base: 1650000, tier: 1 },
  { name: "ngoc_anh", base: 1570000, tier: 1 },
  { name: "bao_tram", base: 1490000, tier: 1 },
  { name: "hai_dang", base: 1410000, tier: 1 },
  { name: "duc_anh", base: 1340000, tier: 1 },
  { name: "trung_kien", base: 1270000, tier: 1 },
  { name: "viet_hoang", base: 1200000, tier: 1 },
  { name: "tuan_kiet", base: 1140000, tier: 1 },
  { name: "gia_huy", base: 1080000, tier: 1 },
  { name: "minh_khoi", base: 1020000, tier: 1 },
  { name: "quoc_bao", base: 960000, tier: 1 },
  { name: "anh_tu", base: 910000, tier: 1 },
  { name: "hoang_nam", base: 860000, tier: 1 },
  { name: "thanh_tung", base: 810000, tier: 1 },
  { name: "xuan_truong", base: 770000, tier: 1 },
  { name: "van_toan", base: 730000, tier: 1 },
  { name: "cong_phuong", base: 690000, tier: 1 },
  { name: "quang_hai", base: 650000, tier: 1 },
  { name: "sattrung88", base: 600000, tier: 2 },
  { name: "hoangkim99", base: 575000, tier: 3 },
  { name: "kimcuong68", base: 550000, tier: 2 },
  { name: "bachkim79", base: 525000, tier: 2 },
  { name: "rongvang999", base: 480000, tier: 3 },
  { name: "hoduong68", base: 460000, tier: 2 },
  { name: "macao_vip", base: 440000, tier: 3 },
  { name: "lasvegas88", base: 420000, tier: 3 },
  { name: "hongkong79", base: 400000, tier: 2 },
  { name: "haiphong_vip", base: 335000, tier: 3 }
];

function getDeterministicRoundSim(roundId, elapsedInRound, winSide = null) {
  const sec = Math.max(0, Math.min(elapsedInRound, LH_BET_WINDOW - LH_LOCK_LAST));
  let poolDRAGON = 0;
  let poolTIGER = 0;
  let poolTIE = 0;
  let cntDRAGON = 0;
  let cntTIGER = 0;

  let bestBotName = LH_SHARED_BOTS[0].name;
  let bestBotGrossWin = 0;

  // Deterministic pseudo-random helper so every user sees the EXACT same pools, winner & top 5
  const h = (n) => {
    let x = Math.imul(roundId ^ (n * 374761393), 668265263);
    x = (x ^ (x >>> 13)) >>> 0;
    return x;
  };

  const highChips = [2000000, 3500000, 5000000, 7500000, 9500000];
  const midChips = [500000, 1000000, 1500000, 2500000];
  const lowChips = [100000, 200000, 300000, 500000];
  const tieChips = [50000, 100000, 200000, 300000];

  const activeCount = 26 + (h(99) % 10); // 26..35 bots active in this round
  for (let i = 0; i < activeCount; i++) {
    const botIdx = h(i * 17 + 3) % LH_SHARED_BOTS.length;
    const bot = LH_SHARED_BOTS[botIdx];
    const joinSec = h(i * 31 + 7) % (LH_BET_WINDOW - LH_LOCK_LAST);
    if (joinSec > sec) continue;

    const sideRoll = h(i * 53 + 11) % 13;
    const side = sideRoll < 6 ? "DRAGON" : (sideRoll < 12 ? "TIGER" : "TIE");
    const chipArr = side === "TIE"
      ? tieChips
      : (bot.tier === 3 ? highChips : (bot.tier === 2 ? midChips : lowChips));
    const amt = chipArr[h(i * 71 + 19) % chipArr.length];

    if (side === "DRAGON") {
      poolDRAGON += amt;
      cntDRAGON += 1;
    } else if (side === "TIGER") {
      poolTIGER += amt;
      cntTIGER += 1;
    } else {
      poolTIE += amt;
    }

    if (winSide) {
      let grossWin = 0;
      if (winSide === "TIE") {
        grossWin = side === "TIE" ? Math.floor(amt * 9.0) : Math.floor(amt * 0.5);
      } else if (side === winSide) {
        grossWin = Math.floor(amt * 1.95);
      }
      if (grossWin > bestBotGrossWin) {
        bestBotGrossWin = grossWin;
        bestBotName = bot.name;
      }
    }
  }

  return {
    poolDRAGON,
    poolTIGER,
    poolTIE,
    cntDRAGON,
    cntTIGER,
    bestBotName,
    bestBotGrossWin,
  };
}

function getDeterministicTopLeaderboard(refRoundId) {
  // Compute deterministic rolling 12-round scores so Top 5 rotates naturally and matches across ALL users
  const scores = new Map();
  LH_SHARED_BOTS.slice(0, 20).forEach((b) => {
    scores.set(b.name, b.base);
  });

  const h = (r, n) => {
    let x = Math.imul(r ^ (n * 2654435761), 2246822519);
    x = (x ^ (x >>> 15)) >>> 0;
    return x;
  };

  for (let r = refRoundId - 11; r <= refRoundId; r++) {
    for (let k = 0; k < 6; k++) {
      const idx = h(r, k * 13 + 5) % 20;
      const bot = LH_SHARED_BOTS[idx];
      const delta = ((h(r, k * 29 + 9) % 19) - 7) * 280000;
      const cur = scores.get(bot.name) || bot.base;
      scores.set(bot.name, Math.max(450000, cur + delta));
    }
  }

  return Array.from(scores.entries())
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
}

const MEMORY_LH_ROUNDS = new Map();

async function getLongHoLedger(roundId, env) {
  const key = `LH_ROUND_${roundId}`;
  if (MEMORY_LH_ROUNDS.has(key)) return MEMORY_LH_ROUNDS.get(key);
  if (env.BOT_KV) {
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
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), { expirationTtl: 600 });
  } catch (e) {}
}

async function settleLongHoUserIfNeeded(roundId, userId, ledger, config, env, deps) {
  const entry = ledger.users[userId];
  if (!entry) return null;
  const betD = Number(entry.dragon || 0);
  const betT = Number(entry.tiger || 0);
  const betE = Number(entry.tie || 0);
  const totalBet = betD + betT + betE;
  if (totalBet <= 0) return null;

  const { dragon, tiger } = await getDeterministicLongHoCards(roundId, env);
  const mainRate = config.longho_payout_rate || 1.95;
  const tieRate = config.longho_tie_rate || 9.0; // 1 ăn 8 (nhận cả gốc x9)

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
    // Hòa: Cửa Hòa ăn x9 (1:8), cửa Long/Hổ hoàn 50% tiền cược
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

async function buildLongHoClientState(userId, config, env, deps, preloaded = {}) {
  const clock = preloaded.clock || getLongHoClock();
  const [ledger, history, balance] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getLongHoLedger(clock.roundId, env),
    getLongHoRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : deps.getUserBalance(userId, config, env),
  ]);
  const uEntry = ledger.users[userId] || { dragon: 0, tiger: 0, tie: 0 };

  let cards = null;
  let settlement = null;
  let finalBalance = balance;
  let winSide = null;

  if (clock.phase === "RESULT") {
    cards = await getDeterministicLongHoCards(clock.roundId, env);
    winSide = cards.dragon.value > cards.tiger.value ? "DRAGON" : (cards.tiger.value > cards.dragon.value ? "TIGER" : "TIE");
    const wasSettled = Boolean(uEntry.settled);
    settlement = await settleLongHoUserIfNeeded(clock.roundId, userId, ledger, config, env, deps);
    if (!wasSettled && settlement && settlement.payout > 0) {
      finalBalance = balance + settlement.payout;
    }
  }

  const sim = getDeterministicRoundSim(clock.roundId, clock.elapsedInRound, winSide);
  const leaderboardRound = clock.phase === "RESULT" ? clock.roundId : clock.roundId - 1;
  const topWinners = getDeterministicTopLeaderboard(leaderboardRound);

  // Determine the single highest winner for this round (real player if higher, else shared deterministic bot winner)
  let roundWinner = null;
  if (clock.phase === "RESULT" && winSide) {
    let bestName = sim.bestBotName;
    let bestAmount = sim.bestBotGrossWin;
    const mainRate = config.longho_payout_rate || 1.95;
    const tieRate = config.longho_tie_rate || 9.0;

    for (const [uid, entry] of Object.entries(ledger.users || {})) {
      if (!entry) continue;
      const bD = Number(entry.dragon || 0);
      const bT = Number(entry.tiger || 0);
      const bE = Number(entry.tie || 0);
      let uWin = 0;
      if (winSide === "TIE") {
        uWin = Math.floor(bE * tieRate) + Math.floor(bD * 0.5) + Math.floor(bT * 0.5);
      } else if (winSide === "DRAGON") {
        uWin = Math.floor(bD * mainRate);
      } else {
        uWin = Math.floor(bT * mainRate);
      }
      if (uWin > bestAmount) {
        bestAmount = uWin;
        bestName = entry.displayName || `Player_${String(uid).slice(-4)}`;
      }
    }

    if (bestName && bestAmount > 0) {
      roundWinner = {
        roundId: clock.roundId,
        name: bestName,
        amount: bestAmount,
      };
    }
  }

  return {
    serverNow: Date.now(),
    roundId: clock.roundId,
    elapsedInRound: clock.elapsedInRound,
    phase: clock.phase,
    timeLeft: clock.timeLeft,
    canBet: clock.canBet,
    poolDRAGON: sim.poolDRAGON + ledger.totalDragon,
    poolTIGER: sim.poolTIGER + ledger.totalTiger,
    poolTIE: sim.poolTIE + ledger.totalTie,
    cntDRAGON: sim.cntDRAGON + ledger.cntDragon,
    cntTIGER: sim.cntTIGER + ledger.cntTiger,
    myBetDRAGON: Number(uEntry.dragon || 0),
    myBetTIGER: Number(uEntry.tiger || 0),
    myBetTIE: Number(uEntry.tie || 0),
    cards,
    settlement,
    history,
    balance: finalBalance,
    topWinners,
    roundWinner,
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
  if (body.displayName && typeof body.displayName === "string") {
    ledger.users[userId].displayName = body.displayName.trim().slice(0, 24);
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
