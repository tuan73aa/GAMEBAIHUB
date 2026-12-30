// =========================================================================
// MODULE GAME ĐÁ PENALTY 3D (WEBAPP CANVAS SÚT LUÂN LƯU 5 GÓC + THỦ MÔN 3D + API)
// =========================================================================

export const PENALTY_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Đá Penalty 3D - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg-deep: #04130d;
      --emerald: #10b981;
      --gold: #fde047;
      --gold-dark: #b45309;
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
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 50% 18%, rgba(16, 185, 129, 0.25), transparent 55%),
        radial-gradient(circle at 50% 85%, rgba(250, 204, 21, 0.14), transparent 55%),
        var(--bg-deep);
      color: var(--text);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      overflow-x: hidden;
      padding-bottom: 18px;
    }

    .cabinet-shell {
      position: relative;
      width: 100%;
      max-width: 416px;
      margin: 6px auto 0;
      padding: 10px 10px 14px;
      border-radius: 26px;
      background: linear-gradient(180deg, #065f46 0%, #064e3b 38%, #022c22 100%);
      border: 3px solid #6ee7b7;
      box-shadow:
        0 18px 38px rgba(0, 0, 0, 0.82),
        inset 0 2px 8px rgba(255, 255, 255, 0.55),
        inset 0 -8px 18px rgba(2, 44, 34, 0.9);
      overflow: hidden;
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
      margin-bottom: 9px;
    }
    .wallet-pill {
      display: flex;
      align-items: center;
      gap: 7px;
      background: linear-gradient(180deg, rgba(6, 78, 59, 0.9), rgba(2, 44, 34, 0.96));
      border: 2px solid #fde047;
      border-radius: 999px;
      padding: 4px 14px 4px 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.35);
      min-width: 148px;
    }
    .wallet-icon { font-size: 19px; }
    .wallet-val {
      font-size: 15px;
      font-weight: 950;
      color: #fde047;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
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
      font-size: 15px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 0 rgba(0, 0, 0, 0.35);
      transition: transform 0.1s ease;
    }
    .hud-btn:active { transform: translateY(2px) scale(0.95); }
    .hud-btn.help { background: linear-gradient(180deg, #fbbf24 0%, #d97706 100%); color: #fff; }
    .hud-btn.hist { background: linear-gradient(180deg, #fde047 0%, #eab308 100%); color: #78350f; }
    .hud-btn.sound { background: linear-gradient(180deg, #34d399 0%, #059669 100%); color: #fff; }
    .hud-btn.close { border-radius: 50%; background: linear-gradient(180deg, #f87171 0%, #dc2626 100%); color: #fff; }

    /* =====================================================================
       SÂN VẬN ĐỘNG 3D & KHUNG THÀNH PENALTY (CANVAS 3D + 5 ĐIỂM NGẮM SÚT)
       ===================================================================== */
    .stadium-stage {
      position: relative;
      width: 100%;
      height: 310px;
      border-radius: 20px;
      border: 2.5px solid #fde047;
      overflow: hidden;
      background: #0b132b;
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.6), inset 0 0 24px rgba(0, 0, 0, 0.45);
      touch-action: none;
    }
    #pitchCanvas {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* 5 BIA NGẮM GÓC KHUNG THÀNH TƯƠNG TÁC TRỰC TIẾP */
    .target-spot {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 58px;
      height: 42px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.50);
      border: 2px solid rgba(255, 255, 255, 0.78);
      backdrop-filter: blur(2px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 12;
      transition: transform 0.14s ease, border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
    }
    .target-spot:active { transform: translate(-50%, -50%) scale(0.92); }
    .target-spot.selected {
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.94), rgba(217, 119, 6, 0.96));
      border-color: #ffffff;
      box-shadow: 0 0 18px rgba(253, 224, 71, 0.95);
      transform: translate(-50%, -50%) scale(1.08);
    }
    .target-spot.selected .spot-lbl { color: #111827; }
    .target-spot.selected .spot-mult { color: #7f1d1d; }
    .target-spot.disabled {
      opacity: 0.25;
      pointer-events: none;
    }
    .spot-lbl {
      font-size: 9px;
      font-weight: 900;
      color: #f8fafc;
      letter-spacing: 0.2px;
      line-height: 1.1;
    }
    .spot-mult {
      font-size: 11.5px;
      font-weight: 950;
      color: #fde047;
      line-height: 1.15;
    }

    /* Tọa độ 5 góc trong khung thành khớp chính xác với khung thành trên Canvas */
    .spot-TL { left: 19%; top: 31%; }
    .spot-TR { left: 81%; top: 31%; }
    .spot-C  { left: 50%; top: 41%; }
    .spot-BL { left: 20%; top: 50%; }
    .spot-BR { left: 80%; top: 50%; }

    .swipe-hint-pill {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.62);
      border: 1px solid rgba(255, 255, 255, 0.35);
      color: #fef08a;
      font-size: 10.5px;
      font-weight: 850;
      padding: 3px 11px;
      border-radius: 999px;
      pointer-events: none;
      white-space: nowrap;
      z-index: 11;
    }

    /* BANNER THÔNG BÁO KẾT QUẢ */
    .result-toast {
      position: relative;
      z-index: 12;
      margin-top: 8px;
      min-height: 24px;
      text-align: center;
      font-size: 13px;
      font-weight: 950;
      color: #fef08a;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.8);
    }
    .result-toast.win {
      color: #fde047;
      animation: pulseWin 0.55s infinite alternate;
    }
    @keyframes pulseWin {
      from { transform: scale(0.98); }
      to   { transform: scale(1.05); }
    }

    /* BẢNG CHỌN MỨC CƯỢC & NÚT SÚT BÓNG */
    .bet-panel {
      position: relative;
      z-index: 10;
      margin-top: 8px;
      background: rgba(2, 44, 34, 0.82);
      border: 1.5px solid rgba(110, 231, 183, 0.45);
      border-radius: 18px;
      padding: 9px;
    }
    .bet-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11.5px;
      font-weight: 850;
      color: #a7f3d0;
      margin-bottom: 7px;
    }
    .bet-header strong {
      color: #fde047;
      font-size: 13px;
    }

    .chips-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      margin-bottom: 8px;
    }
    .chip-btn {
      border: 2px solid rgba(255, 255, 255, 0.45);
      border-radius: 11px;
      padding: 6px 4px;
      font-size: 12px;
      font-weight: 950;
      color: #ffffff;
      background: linear-gradient(180deg, #047857 0%, #065f46 100%);
      cursor: pointer;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.35);
      transition: transform 0.1s ease, border-color 0.15s ease, background 0.15s ease;
    }
    .chip-btn:active { transform: translateY(2px) scale(0.96); }
    .chip-btn.active {
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 100%);
      color: #111827;
      border-color: #ffffff;
      box-shadow: 0 0 12px rgba(253, 224, 71, 0.8);
    }
    .chip-btn.allin {
      background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
      color: #ffffff;
    }
    .chip-btn.allin.active {
      background: linear-gradient(180deg, #f87171 0%, #dc2626 100%);
      border-color: #fde047;
      box-shadow: 0 0 14px rgba(248, 113, 113, 0.9);
    }

    .shoot-btn {
      width: 100%;
      border: 2.5px solid #ffffff;
      border-radius: 15px;
      padding: 11px 12px;
      font-size: 15px;
      font-weight: 950;
      letter-spacing: 0.4px;
      color: #111827;
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 65%, #d97706 100%);
      box-shadow: 0 5px 0 #78350f, 0 8px 18px rgba(0, 0, 0, 0.45);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      transition: transform 0.1s ease, opacity 0.2s ease;
    }
    .shoot-btn:active { transform: translateY(3px) scale(0.98); }
    .shoot-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none;
    }

    /* MODAL HƯỚNG DẪN & LỊCH SỬ */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.74);
      backdrop-filter: blur(4px);
      z-index: 80;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: 100%;
      max-width: 360px;
      background: linear-gradient(180deg, #06281e 0%, #0f172a 100%);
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
      line-height: 1.5;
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
    .hist-lose { color: #f87171; font-weight: 800; }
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
        <button type="button" class="hud-btn hist" onclick="openModal('histModal')" title="Lịch sử sút">🕒</button>
        <button type="button" class="hud-btn close" onclick="closeWebApp()" title="Thoát">✕</button>
      </div>
    </div>

    <!-- SÂN CỎ & KHUNG THÀNH 3D -->
    <div class="stadium-stage" id="stadiumStage">
      <canvas id="pitchCanvas"></canvas>

      <!-- 5 ĐIỂM NGẮM SÚT TRONG KHUNG THÀNH -->
      <div class="target-spot spot-TL" id="spot_TL" onclick="selectZone('TL')">
        <span class="spot-lbl">TRÁI TRÊN</span>
        <span class="spot-mult" id="mult_TL">x2.2</span>
      </div>
      <div class="target-spot spot-TR selected" id="spot_TR" onclick="selectZone('TR')">
        <span class="spot-lbl">PHẢI TRÊN</span>
        <span class="spot-mult" id="mult_TR">x2.2</span>
      </div>
      <div class="target-spot spot-C" id="spot_C" onclick="selectZone('C')">
        <span class="spot-lbl">CHÍNH GIỮA</span>
        <span class="spot-mult" id="mult_C">x1.8</span>
      </div>
      <div class="target-spot spot-BL" id="spot_BL" onclick="selectZone('BL')">
        <span class="spot-lbl">TRÁI DƯỚI</span>
        <span class="spot-mult" id="mult_BL">x1.95</span>
      </div>
      <div class="target-spot spot-BR" id="spot_BR" onclick="selectZone('BR')">
        <span class="spot-lbl">PHẢI DƯỚI</span>
        <span class="spot-mult" id="mult_BR">x1.95</span>
      </div>

      <div class="swipe-hint-pill">⚽ Chạm góc khung thành hoặc vuốt bóng lên để sút!</div>
    </div>

    <div class="result-toast" id="resultToast">🎯 Chọn góc khung thành & mức cược rồi bấm SÚT BÓNG!</div>

    <!-- BẢNG CHỌN CƯỢC & SÚT -->
    <div class="bet-panel">
      <div class="bet-header">
        <span>Góc ngắm: <strong id="selectedZoneText">PHẢI TRÊN (x2.2)</strong></span>
        <span>Tiền cược: <strong id="selectedBetText">20.000đ</strong></span>
      </div>

      <div class="chips-grid">
        <button type="button" class="chip-btn" data-amt="10000" onclick="selectBetAmount(10000)">10K</button>
        <button type="button" class="chip-btn active" data-amt="20000" onclick="selectBetAmount(20000)">20K</button>
        <button type="button" class="chip-btn" data-amt="50000" onclick="selectBetAmount(50000)">50K</button>
        <button type="button" class="chip-btn" data-amt="100000" onclick="selectBetAmount(100000)">100K</button>
        <button type="button" class="chip-btn" data-amt="200000" onclick="selectBetAmount(200000)">200K</button>
        <button type="button" class="chip-btn" data-amt="500000" onclick="selectBetAmount(500000)">500K</button>
        <button type="button" class="chip-btn" data-amt="1000000" onclick="selectBetAmount(1000000)">1M</button>
        <button type="button" class="chip-btn allin" data-amt="ALL" onclick="selectBetAmount('ALL')">TẤT TAY</button>
      </div>

      <button type="button" class="shoot-btn" id="shootBtn" onclick="executePenaltyShot()">
        ⚽ SÚT PENALTY NGAY
      </button>
    </div>
  </div>

  <!-- MODAL HƯỚNG DẪN -->
  <div class="modal-backdrop" id="helpModal" onclick="closeModalOnBg(event, 'helpModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>📖 THỂ LỆ ĐÁ PENALTY 3D</span>
        <button type="button" class="modal-close" onclick="closeModal('helpModal')">✕</button>
      </div>
      <div class="modal-body">
        <p>• <b>Bước 1:</b> Chọn 1 trong <b>5 góc khung thành</b> bạn muốn sút bóng vào:</p>
        <p style="padding-left:10px;">
          - <b>Chính Giữa:</b> Tỷ lệ ăn <b>x1.80</b> (Cơ hội thắng <b>50%</b>)<br/>
          - <b>Trái Dưới / Phải Dưới:</b> Tỷ lệ ăn <b>x1.95</b> (Cơ hội thắng <b>50%</b>)<br/>
          - <b>Trái Trên / Phải Trên (Góc chữ A):</b> Tỷ lệ ăn <b>x2.20</b> (Cơ hội thắng <b>50%</b>)
        </p>
        <p>• <b>Bước 2:</b> Chọn mệnh giá tiền cược (từ <b>10K</b> đến <b>Tất Tay</b>).</p>
        <p>• <b>Bước 3:</b> Bấm nút <b>SÚT PENALTY NGAY</b> hoặc <b>vuốt ngón tay trực tiếp từ quả bóng</b> hướng về khung thành. Nếu đánh lừa được thủ môn và bóng bay vào lưới, bạn nhận ngay tiền thưởng nhân theo hệ số góc sút!</p>
      </div>
    </div>
  </div>

  <!-- MODAL LỊCH SỬ -->
  <div class="modal-backdrop" id="histModal" onclick="closeModalOnBg(event, 'histModal')">
    <div class="modal-card">
      <div class="modal-head">
        <span>🕒 LỊCH SỬ SÚT PENALTY</span>
        <button type="button" class="modal-close" onclick="closeModal('histModal')">✕</button>
      </div>
      <div class="modal-body" id="historyListBody">
        <div style="text-align:center;color:#94a3b8;">Chưa có cú sút nào trong phiên này.</div>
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

    // =====================================================================
    // ÂM THANH 3D WEB AUDIO
    // =====================================================================
    let soundOn = true;
    let audioCtx = null;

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
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.055);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    function playKickSound() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.18);
      g.gain.setValueAtTime(0.35, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    function playGoalFanfare() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        const t = ctx.currentTime + i * 0.075;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    }

    function playSaveThud() {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.24);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }

    // =====================================================================
    // PHÁO HOA & HẠT CỎ BAY KHI SÚT (CANVAS FX)
    // =====================================================================
    const particles = [];
    let fxRunning = false;

    function resizeFxCanvas() {
      const c = document.getElementById("fxCanvas");
      if (!c) return;
      c.width = window.innerWidth * (window.devicePixelRatio || 1);
      c.height = window.innerHeight * (window.devicePixelRatio || 1);
    }

    function spawnBurst(clientX, clientY, count = 28, colors = ["#fde047", "#34d399", "#ffffff", "#38bdf8"]) {
      const c = document.getElementById("fxCanvas");
      if (!c) return;
      const dpr = window.devicePixelRatio || 1;
      const x = clientX * dpr;
      const y = clientY * dpr;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = (2.2 + Math.random() * 4.8) * dpr;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4 * dpr,
          g: 0.13 * dpr,
          size: (3 + Math.random() * 3.2) * dpr,
          color: colors[i % colors.length],
          alpha: 1,
          decay: 0.018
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
      if (particles.length > 0) requestAnimationFrame(loopFx);
      else fxRunning = false;
    }

    // =====================================================================
    // ĐỒ HỌA SÂN VẬN ĐỘNG 3D MƯỢT MÀ + THỦ MÔN KHỚP ĐỘNG HỌC (IK) LINH HOẠT
    // =====================================================================
    const ZONE_META = {
      TL: { name: "TRÁI TRÊN", mult: 2.2, nx: 0.19, ny: 0.31 },
      TR: { name: "PHẢI TRÊN", mult: 2.2, nx: 0.81, ny: 0.31 },
      C:  { name: "CHÍNH GIỮA", mult: 1.8, nx: 0.50, ny: 0.41 },
      BL: { name: "TRÁI DƯỚI", mult: 1.95, nx: 0.20, ny: 0.50 },
      BR: { name: "PHẢI DƯỚI", mult: 1.95, nx: 0.80, ny: 0.50 }
    };

    let currentBalance = 0;
    let selectedZone = "TR";
    let selectedBet = 20000;
    let isShooting = false;
    const sessionHistory = [];

    const animState = {
      ballX: 0.50,
      ballY: 0.79,
      ballScale: 1.0,
      ballSpin: 0,
      trail: [],
      keeperX: 0.50,
      keeperY: 0.46,
      keeperPhase: "idle", // idle | dive | catch | land
      keeperDir: 0,        // -1 left, 0 center, 1 right
      keeperHeight: 0,     // 0 low, 1 high
      diveProgress: 0,     // 0 -> 1
      ballAttachedToGloves: false,
      gloveWorldX: 0.50,
      gloveWorldY: 0.44,
      netShake: 0,
      netImpactX: 0.50,
      netImpactY: 0.40,
      impactFlash: 0,
      impactX: 0.50,
      impactY: 0.40,
      idleTime: 0,
      camShake: 0,
      lastFrame: performance.now(),
      grassParticles: []
    };

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }

    function updateBalanceUI(val) {
      currentBalance = Number(val || 0);
      document.getElementById("balanceDisplay").textContent = fmtNum(currentBalance);
    }

    function selectZone(zone) {
      if (isShooting) return;
      selectedZone = zone;
      playClickTone();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();

      Object.keys(ZONE_META).forEach((z) => {
        const el = document.getElementById("spot_" + z);
        if (el) el.classList.toggle("selected", z === zone);
      });
      const meta = ZONE_META[zone];
      document.getElementById("selectedZoneText").textContent = \`\${meta.name} (x\${meta.mult})\`;
    }

    function selectBetAmount(amt) {
      if (isShooting) return;
      selectedBet = amt;
      playClickTone();
      document.querySelectorAll(".chip-btn").forEach((btn) => {
        btn.classList.toggle("active", String(btn.dataset.amt) === String(amt));
      });
      document.getElementById("selectedBetText").textContent =
        amt === "ALL" ? \`TẤT TAY (\${fmtNum(currentBalance)}đ)\` : \`\${fmtNum(amt)}đ\`;
    }

    function resizePitchCanvas() {
      const stage = document.getElementById("stadiumStage");
      const canvas = document.getElementById("pitchCanvas");
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
    }

    function spawnGrassDust(nx, ny, count = 14) {
      for (let i = 0; i < count; i++) {
        animState.grassParticles.push({
          x: nx,
          y: ny,
          vx: (Math.random() - 0.5) * 0.012,
          vy: -Math.random() * 0.014 - 0.004,
          life: 1.0,
          size: 0.006 + Math.random() * 0.008,
          color: Math.random() < 0.5 ? "#84cc16" : "#d9f99d"
        });
      }
    }

    function drawPitchScene() {
      const canvas = document.getElementById("pitchCanvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Rung nhẹ camera khi bóng đập lưới / găng tay
      const camX = animState.camShake > 0 ? (Math.random() - 0.5) * animState.camShake * W * 0.014 : 0;
      const camY = animState.camShake > 0 ? (Math.random() - 0.5) * animState.camShake * H * 0.014 : 0;

      ctx.save();
      ctx.translate(camX, camY);

      // 1. Bầu trời sân vận động đêm & mái vòm 3D
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.56);
      skyGrad.addColorStop(0, "#050b18");
      skyGrad.addColorStop(0.5, "#111f38");
      skyGrad.addColorStop(1, "#0b1426");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H * 0.58);

      // Mái vòm 3D cong có chiều sâu
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = H * 0.048;
      ctx.beginPath();
      ctx.ellipse(W * 0.50, H * 0.24, W * 0.68, H * 0.23, 0, Math.PI, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(224, 242, 254, 0.72)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(W * 0.50, H * 0.255, W * 0.64, H * 0.20, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Khán đài có ánh sáng cổ động viên lấp lánh
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(0, H * 0.15, W, H * 0.34);
      for (let i = 0; i < 110; i++) {
        const cx = ((i * 73) % 100) / 100 * W;
        const cy = H * (0.16 + ((i * 37) % 24) / 100);
        const twinkle = 0.2 + 0.18 * Math.sin(animState.idleTime * 3 + i * 1.7);
        ctx.fillStyle = i % 4 === 0 ? \`rgba(253,224,71,\${twinkle})\` : i % 3 === 0 ? \`rgba(255,255,255,\${twinkle})\` : \`rgba(56,189,248,\${twinkle * 0.85})\`;
        ctx.fillRect(cx, cy, 2.5, 2.5);
      }

      // 6 tia đèn pha chiếu xuống sân tạo ánh sáng volumetric
      [0.14, 0.28, 0.42, 0.58, 0.72, 0.86].forEach((lx) => {
        const beam = ctx.createRadialGradient(W * lx, H * 0.19, 2, W * lx, H * 0.26, W * 0.24);
        beam.addColorStop(0, "rgba(255, 255, 255, 0.75)");
        beam.addColorStop(0.35, "rgba(186, 230, 253, 0.16)");
        beam.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.arc(W * lx, H * 0.24, W * 0.24, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Bảng quảng cáo LED điện tử ma trận chạy mượt
      const ledTop = H * 0.415;
      const ledH = H * 0.14;
      const ledGrad = ctx.createLinearGradient(0, ledTop, W, ledTop);
      ledGrad.addColorStop(0, "#0b2239");
      ledGrad.addColorStop(0.5, "#193659");
      ledGrad.addColorStop(1, "#0b2239");
      ctx.fillStyle = ledGrad;
      ctx.fillRect(0, ledTop, W, ledH);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, ledTop, W, ledH);
      ctx.clip();
      const scrollOffset = (animState.idleTime * 55) % (W * 1.15);
      ctx.font = \`900 \${Math.floor(ledH * 0.66)}px "Arial Black", sans-serif\`;
      ctx.fillStyle = "rgba(224, 242, 254, 0.36)";
      ctx.textBaseline = "middle";
      const bannerText = "PENALTY 3D HUB  •  50/50 PRO  •  ";
      ctx.fillText(bannerText + bannerText, W * 0.05 - scrollOffset, ledTop + ledH * 0.52);

      ctx.fillStyle = "rgba(2, 6, 23, 0.36)";
      const dotStep = Math.max(3, Math.floor(W * 0.009));
      for (let y = ledTop; y < ledTop + ledH; y += dotStep) {
        ctx.fillRect(0, y, W, 1);
      }
      ctx.restore();

      // 3. Mặt cỏ sân vận động xanh mướt phối cảnh 3D
      const grassTop = H * 0.555;
      const grassGrad = ctx.createLinearGradient(0, grassTop, 0, H);
      grassGrad.addColorStop(0, "#3a8724");
      grassGrad.addColorStop(0.35, "#4ba82c");
      grassGrad.addColorStop(0.82, "#296319");
      grassGrad.addColorStop(1, "#12330a");
      ctx.fillStyle = grassGrad;
      ctx.fillRect(0, grassTop, W, H - grassTop);

      const numStripes = 10;
      for (let i = 0; i < numStripes; i++) {
        if (i % 2 === 0) {
          const t1 = i / numStripes;
          const t2 = (i + 1) / numStripes;
          const topX1 = W * (0.04 + t1 * 0.92);
          const topX2 = W * (0.04 + t2 * 0.92);
          const botX1 = W * (-0.18 + t1 * 1.36);
          const botX2 = W * (-0.18 + t2 * 1.36);

          ctx.fillStyle = "rgba(190, 242, 100, 0.14)";
          ctx.beginPath();
          ctx.moveTo(topX1, grassTop);
          ctx.lineTo(topX2, grassTop);
          ctx.lineTo(botX2, H);
          ctx.lineTo(botX1, H);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Vạch vôi sân 3D sắc nét
      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = Math.max(2, W * 0.0055);
      ctx.beginPath();
      ctx.moveTo(0, grassTop + 2);
      ctx.lineTo(W, grassTop + 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(W * 0.02, H * 0.65);
      ctx.lineTo(W * 0.12, grassTop + 2);
      ctx.moveTo(W * 0.98, H * 0.65);
      ctx.lineTo(W * 0.88, grassTop + 2);
      ctx.stroke();

      // Chấm phạt đền 11m
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.beginPath();
      ctx.ellipse(W * 0.50, H * 0.80, W * 0.024, H * 0.010, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cỏ mép dưới sân
      ctx.fillStyle = "#081a05";
      const bladeCount = 65;
      for (let b = 0; b <= bladeCount; b++) {
        const bx = (W * b) / bladeCount;
        const bh = H * (0.024 + ((b * 19) % 10) * 0.002);
        ctx.beginPath();
        ctx.moveTo(bx - 4, H);
        ctx.lineTo(bx, H - bh);
        ctx.lineTo(bx + 4, H);
        ctx.closePath();
        ctx.fill();
      }

      // 4. Khung thành 3D & Lưới tổ ong rung đàn hồi theo điểm bóng chạm
      const gLeft = W * 0.095;
      const gRight = W * 0.905;
      const gTop = H * 0.220;
      const gBottom = grassTop + 2;
      const gW = gRight - gLeft;
      const gH = gBottom - gTop;

      const depthX = gW * 0.045;
      const depthY = gH * 0.08;
      ctx.fillStyle = "rgba(15, 23, 42, 0.26)";
      ctx.fillRect(gLeft, gTop, gW, gH);

      ctx.strokeStyle = "rgba(203, 213, 225, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(gLeft + depthX, gTop + depthY, gW - depthX * 2, gH - depthY);
      ctx.beginPath();
      ctx.moveTo(gLeft, gTop);
      ctx.lineTo(gLeft + depthX, gTop + depthY);
      ctx.moveTo(gRight, gTop);
      ctx.lineTo(gRight - depthX, gTop + depthY);
      ctx.stroke();

      // Vẽ mắt lưới lục giác có độ võng (ripple wave) khi bóng găm vào lưới
      ctx.save();
      ctx.beginPath();
      ctx.rect(gLeft, gTop, gW, gH);
      ctx.clip();
      ctx.strokeStyle = "rgba(241, 245, 249, 0.45)";
      ctx.lineWidth = 1.05;
      const hexR = Math.max(5.5, W * 0.015);
      const dx = hexR * 1.732;
      const dy = hexR * 1.5;
      const impX = animState.netImpactX * W;
      const impY = animState.netImpactY * H;
      const shakeAmp = animState.netShake * W * 0.022;

      for (let row = 0; row * dy <= gH + dy; row++) {
        for (let col = 0; col * dx <= gW + dx; col++) {
          let cx = gLeft + col * dx + (row % 2 === 1 ? dx * 0.5 : 0);
          let cy = gTop + row * dy;
          if (shakeAmp > 0.1) {
            const dist = Math.hypot(cx - impX, cy - impY);
            const ripple = Math.max(0, 1 - dist / (W * 0.35)) * Math.sin(animState.netShake * 38 - dist * 0.12);
            cx += ripple * shakeAmp * ((cx - impX) / (dist + 1));
            cy += ripple * shakeAmp * ((cy - impY) / (dist + 1));
          }
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const ang = (Math.PI / 3) * k + Math.PI / 6;
            const px = cx + hexR * Math.cos(ang);
            const py = cy + hexR * Math.sin(ang);
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.restore();

      // Cột dọc & xà ngang 3D
      ctx.strokeStyle = "rgba(0, 0, 0, 0.42)";
      ctx.lineWidth = Math.max(7.5, W * 0.022);
      ctx.beginPath();
      ctx.moveTo(gLeft + 2.5, gBottom);
      ctx.lineTo(gLeft + 2.5, gTop + 2.5);
      ctx.lineTo(gRight + 2.5, gTop + 2.5);
      ctx.lineTo(gRight + 2.5, gBottom);
      ctx.stroke();

      const postGrad = ctx.createLinearGradient(gLeft, gTop, gRight, gTop);
      postGrad.addColorStop(0, "#e2e8f0");
      postGrad.addColorStop(0.5, "#ffffff");
      postGrad.addColorStop(1, "#cbd5e1");
      ctx.strokeStyle = postGrad;
      ctx.lineWidth = Math.max(6, W * 0.0185);
      ctx.beginPath();
      ctx.moveTo(gLeft, gBottom);
      ctx.lineTo(gLeft, gTop);
      ctx.lineTo(gRight, gTop);
      ctx.lineTo(gRight, gBottom);
      ctx.stroke();

      // 5. Hạt cỏ/bụi bay khi thủ môn dậm nhảy hoặc bóng sút
      animState.grassParticles.forEach((gp) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, gp.life);
        ctx.fillStyle = gp.color;
        ctx.beginPath();
        ctx.arc(gp.x * W, gp.y * H, gp.size * W, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 6. Thủ môn 3D khớp động học (IK) mượt mà, co duỗi tay chân tự nhiên
      drawArticulatedGoalkeeper3D(ctx, W, H);

      // 7. Sóng xung kích khi găng tay chạm bóng
      if (animState.impactFlash > 0) {
        const ix = animState.impactX * W;
        const iy = animState.impactY * H;
        const rad = (1.1 - animState.impactFlash) * W * 0.14;
        ctx.save();
        ctx.strokeStyle = \`rgba(253, 224, 71, \${animState.impactFlash})\`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(ix, iy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 8. Vệt sáng quỹ đạo bóng & Quả bóng 3D
      if (animState.trail.length > 1) {
        for (let i = 0; i < animState.trail.length; i++) {
          const pt = animState.trail[i];
          const alpha = ((i + 1) / animState.trail.length) * 0.45;
          ctx.fillStyle = \`rgba(255, 255, 255, \${alpha})\`;
          ctx.beginPath();
          ctx.arc(pt.x * W, pt.y * H, pt.r * W * 0.044, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawSoccerBall3D(ctx, W, H);

      ctx.restore();
    }

    // =====================================================================
    // VẼ THỦ MÔN 3D VỚI CÁC KHỚP VAI - KHUỶU - CỔ TAY, HÔNG - ĐẦU GỐI - MẮT CÁ ĐỘC LẬP
    // =====================================================================
    function drawArticulatedGoalkeeper3D(ctx, W, H) {
      const kx = animState.keeperX * W;
      const ky = animState.keeperY * H;
      const p = animState.diveProgress;
      const dir = animState.keeperDir;       // -1 trái, 0 giữa, 1 phải
      const isHigh = animState.keeperHeight > 0.5;
      const t = animState.idleTime;
      const u = W * 0.0102;

      // Chuyển động nhún lấy đà liên tục khi đứng chờ (Ready Stance)
      const idle = animState.keeperPhase === "idle";
      const bounce = idle ? Math.abs(Math.sin(t * 3.8)) * 0.85 * u : 0;
      const swayX = idle ? Math.sin(t * 2.1) * 1.15 * u : 0;
      const breath = idle ? Math.sin(t * 3.8) * 0.25 * u : 0;

      // Góc nghiêng thân trên (torsoTilt) tách biệt hoàn toàn với chân để không bị cứng như khúc gỗ
      let torsoTilt = 0;
      if (idle) {
        torsoTilt = Math.sin(t * 2.1) * 0.045;
      } else if (dir !== 0) {
        // Bay người theo đường cong parabol, hông kéo theo thân sau
        const diveArc = Math.sin(p * Math.PI * 0.6);
        torsoTilt = dir * (isHigh ? 1.18 : 1.38) * (p < 1 ? Math.pow(p, 0.72) : 1.0 + 0.06 * diveArc);
      } else {
        torsoTilt = Math.sin(p * Math.PI) * 0.06;
      }

      // 1. Bóng đổ mềm nhiều lớp co giãn theo độ cao thủ môn bay lên
      const heightOffGround = Math.max(0, H * 0.46 - ky);
      const shadowScale = Math.max(0.55, 1.0 - heightOffGround / (H * 0.28));
      ctx.save();
      const shadowW = W * (0.10 + (dir !== 0 ? p * 0.11 : 0)) * shadowScale;
      const shadowY = H * 0.562;
      const shGrad = ctx.createRadialGradient(kx + swayX, shadowY, 2, kx + swayX, shadowY, shadowW);
      shGrad.addColorStop(0, \`rgba(0, 0, 0, \${0.55 * shadowScale})\`);
      shGrad.addColorStop(0.6, \`rgba(0, 0, 0, \${0.24 * shadowScale})\`);
      shGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.ellipse(kx + swayX, shadowY, shadowW, H * 0.018 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(kx + swayX, ky + bounce);
      ctx.rotate(torsoTilt);

      // Hàm vẽ đoạn cơ thể 3D thuôn mượt với 2 đầu tròn & highlight khối
      const drawLimb3D = (x1, y1, r1, x2, y2, r2, cLight, cMid, cDark) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const perp = ang + Math.PI / 2;
        const dx1 = Math.cos(perp) * r1;
        const dy1 = Math.sin(perp) * r1;
        const dx2 = Math.cos(perp) * r2;
        const dy2 = Math.sin(perp) * r2;

        const grad = ctx.createLinearGradient(x1 - dx1, y1 - dy1, x1 + dx1, y1 + dy1);
        grad.addColorStop(0, cLight);
        grad.addColorStop(0.5, cMid);
        grad.addColorStop(1, cDark);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x1 + dx1, y1 + dy1);
        ctx.lineTo(x2 + dx2, y2 + dy2);
        ctx.arc(x2, y2, r2, perp, perp + Math.PI);
        ctx.lineTo(x1 - dx1, y1 - dy1);
        ctx.arc(x1, y1, r1, perp + Math.PI, perp);
        ctx.closePath();
        ctx.fill();
      };

      // ================================================================
      // 2. HAI CHÂN ĐỘNG HỌC (CHÂN DẬM NHẢY DUỖI CĂNG, CHÂN KIA CO TỰ NHIÊN)
      // ================================================================
      [-1, 1].forEach((side) => {
        const hipX = side * 1.7 * u;
        const hipY = 2.4 * u;

        let kneeX, kneeY, ankleX, ankleY;
        if (idle) {
          // Tư thế nhún gối chờ bóng: 2 gối khụy ra ngoài đàn hồi
          const squat = Math.abs(Math.sin(t * 3.8)) * 0.55 * u;
          kneeX = side * (3.1 + Math.sin(t * 2.1) * 0.2) * u;
          kneeY = (5.7 - squat) * u;
          ankleX = side * 3.3 * u;
          ankleY = (9.6 - squat * 0.7) * u;
        } else if (dir !== 0) {
          const isTrailingLeg = side === -dir;
          if (isTrailingLeg) {
            // Chân sau dậm nhảy đẩy duỗi thẳng ra phía sau tạo lực bay
            kneeX = side * (2.1 + p * 0.9) * u;
            kneeY = (6.3 + p * 1.6) * u;
            ankleX = side * (2.2 + p * 1.4) * u;
            ankleY = (10.5 + p * 2.2) * u;
          } else {
            // Chân trước co gối lên trên tạo dáng bay cực ngầu của thủ môn
            kneeX = side * (2.6 + p * 1.8) * u;
            kneeY = (4.8 - p * 0.9) * u;
            ankleX = side * (2.0 + p * 0.5) * u;
            ankleY = (8.6 - p * 0.8) * u;
          }
        } else {
          // Bắt giữa: bật nhún chân thu gọn
          const hop = Math.sin(p * Math.PI) * 1.4 * u;
          kneeX = side * 2.6 * u;
          kneeY = (5.8 - hop * 0.4) * u;
          ankleX = side * 2.7 * u;
          ankleY = (9.6 - hop * 0.7) * u;
        }

        // Đùi quần đùi đen khối cơ
        drawLimb3D(hipX, hipY, 1.55 * u, kneeX, kneeY, 1.15 * u, "#334155", "#0f172a", "#020617");
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 0.28 * u;
        ctx.beginPath();
        ctx.moveTo(hipX + side * 1.32 * u, hipY + 0.3 * u);
        ctx.lineTo(kneeX + side * 0.95 * u, kneeY - 0.3 * u);
        ctx.stroke();

        // Đầu gối nổi khối
        ctx.fillStyle = "#b87d50";
        ctx.beginPath();
        ctx.arc(kneeX, kneeY + 0.2 * u, 0.78 * u, 0, Math.PI * 2);
        ctx.fill();

        // Bắp chân tất đen có độ phình cơ bắp
        const calfX = (kneeX + ankleX) * 0.5 + side * 0.2 * u;
        const calfY = (kneeY + ankleY) * 0.5;
        drawLimb3D(kneeX, kneeY, 1.0 * u, calfX, calfY, 1.12 * u, "#475569", "#1e293b", "#090d16");
        drawLimb3D(calfX, calfY, 1.12 * u, ankleX, ankleY, 0.70 * u, "#475569", "#1e293b", "#090d16");

        // Giày đinh 3D xoay theo hướng bàn chân
        const footRot = Math.atan2(ankleY - kneeY, ankleX - kneeX) - Math.PI / 2;
        ctx.save();
        ctx.translate(ankleX + side * 0.45 * u, ankleY + 0.4 * u);
        ctx.rotate(footRot * 0.4 + side * 0.15);
        const shoeGrad = ctx.createLinearGradient(0, -0.8 * u, 0, 0.9 * u);
        shoeGrad.addColorStop(0, "#ffffff");
        shoeGrad.addColorStop(0.65, "#cbd5e1");
        shoeGrad.addColorStop(1, "#0f172a");
        ctx.fillStyle = shoeGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 1.65 * u, 0.85 * u, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // ================================================================
      // 3. THÂN TRÊN ÁO ĐẤU VẠM VỠ + NẾP GẤP VẢI CHUYỂN ĐỘNG THEO NHỊP THỞ
      // ================================================================
      const bodyGrad = ctx.createRadialGradient(-1.1 * u, -2.5 * u, 0.4 * u, 0, -0.8 * u, 5.5 * u);
      bodyGrad.addColorStop(0, "#fef9c3");
      bodyGrad.addColorStop(0.35, "#facc15");
      bodyGrad.addColorStop(0.78, "#eab308");
      bodyGrad.addColorStop(1, "#a16207");

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-4.0 * u, (-4.1 - breath) * u);
      ctx.quadraticCurveTo(0, (-5.1 - breath) * u, 4.0 * u, (-4.1 - breath) * u);
      ctx.bezierCurveTo(4.3 * u, -1.6 * u, 3.6 * u, 1.0 * u, 3.1 * u, 2.9 * u);
      ctx.quadraticCurveTo(0, 3.4 * u, -3.1 * u, 2.9 * u);
      ctx.bezierCurveTo(-3.6 * u, 1.0 * u, -4.3 * u, -1.6 * u, -4.0 * u, (-4.1 - breath) * u);
      ctx.closePath();
      ctx.fill();

      // Đường cơ ngực & nếp gấp áo
      ctx.strokeStyle = "rgba(133, 77, 14, 0.35)";
      ctx.lineWidth = 0.32 * u;
      ctx.beginPath();
      ctx.moveTo(-2.6 * u, -2.1 * u);
      ctx.quadraticCurveTo(-1.2 * u, -1.5 * u, -0.2 * u, -2.0 * u);
      ctx.moveTo(2.6 * u, -2.1 * u);
      ctx.quadraticCurveTo(1.2 * u, -1.5 * u, 0.2 * u, -2.0 * u);
      ctx.moveTo(-2.2 * u, 1.1 * u);
      ctx.quadraticCurveTo(0, 1.6 * u, 2.2 * u, 1.1 * u);
      ctx.stroke();

      // Cổ áo chữ V
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(-1.5 * u, (-4.6 - breath) * u);
      ctx.lineTo(0, (-3.0 - breath) * u);
      ctx.lineTo(1.5 * u, (-4.6 - breath) * u);
      ctx.closePath();
      ctx.fill();

      // ================================================================
      // 4. ĐẦU & CỔ TỰ QUAY NHẸ THEO HƯỚNG BÓNG BAY (COUNTER-ROTATION)
      // ================================================================
      ctx.save();
      ctx.translate(0, -breath * u);
      // Giữ đầu hơi cân bằng lại để thủ môn luôn nhìn chằm chằm về phía quả bóng
      const headCounterRot = -torsoTilt * 0.42;
      ctx.rotate(headCounterRot);

      const neckGrad = ctx.createLinearGradient(-1.0 * u, -5.0 * u, 1.0 * u, -5.0 * u);
      neckGrad.addColorStop(0, "#854d0e");
      neckGrad.addColorStop(0.5, "#d49a6a");
      neckGrad.addColorStop(1, "#713f12");
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.roundRect(-1.05 * u, -5.8 * u, 2.1 * u, 1.7 * u, 0.5 * u);
      ctx.fill();

      ctx.fillStyle = "#b87d50";
      ctx.beginPath();
      ctx.ellipse(-2.12 * u, -7.0 * u, 0.36 * u, 0.65 * u, 0, 0, Math.PI * 2);
      ctx.ellipse(2.12 * u, -7.0 * u, 0.36 * u, 0.65 * u, 0, 0, Math.PI * 2);
      ctx.fill();

      const faceGrad = ctx.createRadialGradient(-0.6 * u, -7.6 * u, 0.3 * u, 0, -7.1 * u, 2.4 * u);
      faceGrad.addColorStop(0, "#f3c69f");
      faceGrad.addColorStop(0.65, "#d49a6a");
      faceGrad.addColorStop(1, "#8c5832");
      ctx.fillStyle = faceGrad;
      ctx.beginPath();
      ctx.ellipse(0, -7.1 * u, 2.1 * u, 2.35 * u, 0, 0, Math.PI * 2);
      ctx.fill();

      const hairGrad = ctx.createLinearGradient(0, -9.6 * u, 0, -7.5 * u);
      hairGrad.addColorStop(0, "#334155");
      hairGrad.addColorStop(1, "#090d16");
      ctx.fillStyle = hairGrad;
      ctx.beginPath();
      ctx.arc(0, -7.55 * u, 2.18 * u, Math.PI * 0.94, Math.PI * 2.06);
      ctx.quadraticCurveTo(0, -8.3 * u, -2.15 * u, -7.4 * u);
      ctx.fill();

      // Mắt liếc theo hướng bóng
      const eyeLookX = Math.max(-0.25, Math.min(0.25, (animState.ballX - animState.keeperX) * 0.8)) * u;
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 0.26 * u;
      ctx.beginPath();
      ctx.moveTo(-1.15 * u, -7.35 * u);
      ctx.lineTo(-0.4 * u, -7.2 * u);
      ctx.moveTo(1.15 * u, -7.35 * u);
      ctx.lineTo(0.4 * u, -7.2 * u);
      ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(-0.72 * u + eyeLookX, -6.92 * u, 0.24 * u, 0, Math.PI * 2);
      ctx.arc(0.72 * u + eyeLookX, -6.92 * u, 0.24 * u, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(120, 53, 15, 0.55)";
      ctx.lineWidth = 0.22 * u;
      ctx.beginPath();
      ctx.moveTo(0, -6.95 * u);
      ctx.lineTo(-0.12 * u, -6.32 * u);
      ctx.moveTo(-0.55 * u, -5.85 * u);
      ctx.lineTo(0.55 * u, -5.85 * u);
      ctx.stroke();
      ctx.restore();

      // ================================================================
      // 5. HAI CÁNH TAY KHỚP KHUỶU ĐỘC LẬP + GĂNG TAY 3D VƯƠN ĐÓN BÓNG
      // ================================================================
      let leftElbow, leftHand, rightElbow, rightHand;

      if (idle) {
        const wave = Math.sin(t * 3.8) * 0.55 * u;
        leftElbow = { x: -5.6 * u, y: -1.8 * u + wave * 0.5 };
        leftHand = { x: -7.6 * u, y: 0.2 * u + wave };
        rightElbow = { x: 5.6 * u, y: -1.8 * u - wave * 0.5 };
        rightHand = { x: 7.6 * u, y: 0.2 * u - wave };
      } else if (dir !== 0) {
        // Cánh tay vươn dài cực đại về phía bóng bay
        const reach = p * (isHigh ? 5.2 : 4.2) * u;
        leftElbow = { x: -2.2 * u, y: (-6.8 - reach * 0.45) * u * 0.96 };
        leftHand = { x: -1.55 * u, y: -9.8 * u - reach };
        rightElbow = { x: 2.2 * u, y: (-6.8 - reach * 0.45) * u * 0.96 };
        rightHand = { x: 1.55 * u, y: -9.8 * u - reach };
      } else {
        // Bắt chính giữa: 2 tay khép lại ôm gọn bóng trước ngực
        const catchLift = Math.sin(p * Math.PI) * 2.8 * u;
        leftElbow = { x: -3.5 * u, y: -2.8 * u - catchLift * 0.5 };
        leftHand = { x: -1.35 * u, y: -4.2 * u - catchLift };
        rightElbow = { x: 3.5 * u, y: -2.8 * u - catchLift * 0.5 };
        rightHand = { x: 1.35 * u, y: -4.2 * u - catchLift };
      }

      const drawArm3D = (sx, sy, elbow, hand, sideSign) => {
        drawLimb3D(sx, sy, 1.25 * u, elbow.x, elbow.y, 0.98 * u, "#fef08a", "#facc15", "#a16207");
        drawLimb3D(elbow.x, elbow.y, 0.95 * u, hand.x, hand.y, 0.72 * u, "#fef08a", "#facc15", "#a16207");

        // Băng cổ tay đen
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(hand.x, hand.y, 0.85 * u, 0, Math.PI * 2);
        ctx.fill();

        // Găng tay thủ môn 3D xoay theo hướng cẳng tay
        const armAng = Math.atan2(hand.y - elbow.y, hand.x - elbow.x);
        ctx.save();
        ctx.translate(hand.x, hand.y);
        ctx.rotate(armAng + Math.PI / 2);

        const gGrad = ctx.createRadialGradient(-0.3 * u, -0.8 * u, 0.2 * u, 0, -0.6 * u, 2.2 * u);
        gGrad.addColorStop(0, "#ffffff");
        gGrad.addColorStop(0.65, "#e2e8f0");
        gGrad.addColorStop(1, "#64748b");

        ctx.fillStyle = gGrad;
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 0.24 * u;
        ctx.beginPath();
        ctx.ellipse(0, -0.75 * u, 1.48 * u, 1.88 * u, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(-sideSign * 1.38 * u, -0.35 * u, 0.48 * u, 0.82 * u, -sideSign * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(51, 65, 85, 0.45)";
        ctx.lineWidth = 0.18 * u;
        [-0.65 * u, 0, 0.65 * u].forEach((fx) => {
          ctx.beginPath();
          ctx.moveTo(fx, -1.1 * u);
          ctx.lineTo(fx, -2.35 * u);
          ctx.stroke();
        });
        ctx.restore();
      };

      drawArm3D(-3.6 * u, (-3.65 - breath) * u, leftElbow, leftHand, -1);
      drawArm3D(3.6 * u, (-3.65 - breath) * u, rightElbow, rightHand, 1);

      // Cập nhật tọa độ trung điểm 2 găng tay để gắn chặt quả bóng khi bắt dính
      const midHandX = (leftHand.x + rightHand.x) * 0.5;
      const midHandY = (leftHand.y + rightHand.y) * 0.5 - 0.35 * u;
      const cosT = Math.cos(torsoTilt);
      const sinT = Math.sin(torsoTilt);
      animState.gloveWorldX = (kx + swayX + (midHandX * cosT - midHandY * sinT)) / W;
      animState.gloveWorldY = (ky + bounce + (midHandX * sinT + midHandY * cosT)) / H;

      ctx.restore();
    }

    function drawSoccerBall3D(ctx, W, H) {
      const bx = (animState.ballAttachedToGloves ? animState.gloveWorldX : animState.ballX) * W;
      const by = (animState.ballAttachedToGloves ? animState.gloveWorldY : animState.ballY) * H;
      const r = W * 0.068 * animState.ballScale;

      if (!animState.ballAttachedToGloves) {
        const groundBias = Math.min(1, Math.max(0, (animState.ballY - 0.3) / 0.5));
        ctx.fillStyle = \`rgba(0, 0, 0, \${0.44 * groundBias + 0.15})\`;
        ctx.beginPath();
        ctx.ellipse(bx, by + r * 0.96, r * 0.95, r * 0.33, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(animState.ballSpin);

      const ballGrad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.72, "#e2e8f0");
      ballGrad.addColorStop(1, "#475569");
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      const drawPentagon = (px, py, pr) => {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
          const x = px + Math.cos(a) * pr;
          const y = py + Math.sin(a) * pr;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
      };
      drawPentagon(0, 0, r * 0.36);
      drawPentagon(-r * 0.62, -r * 0.35, r * 0.24);
      drawPentagon(r * 0.62, -r * 0.35, r * 0.24);
      drawPentagon(-r * 0.42, r * 0.58, r * 0.24);
      drawPentagon(r * 0.42, r * 0.58, r * 0.24);

      ctx.restore();
    }

    function startSceneLoop() {
      const tick = (now) => {
        const dt = Math.min(0.05, (now - animState.lastFrame) / 1000);
        animState.lastFrame = now;
        animState.idleTime += dt;

        if (animState.netShake > 0) animState.netShake = Math.max(0, animState.netShake - dt * 1.4);
        if (animState.impactFlash > 0) animState.impactFlash = Math.max(0, animState.impactFlash - dt * 2.8);
        if (animState.camShake > 0) animState.camShake = Math.max(0, animState.camShake - dt * 3.5);

        for (let i = animState.grassParticles.length - 1; i >= 0; i--) {
          const gp = animState.grassParticles[i];
          gp.x += gp.vx;
          gp.y += gp.vy;
          gp.vy += 0.0007;
          gp.life -= dt * 1.9;
          if (gp.life <= 0) animState.grassParticles.splice(i, 1);
        }

        drawPitchScene();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    function resetBallAndKeeper() {
      animState.ballX = 0.50;
      animState.ballY = 0.79;
      animState.ballScale = 1.0;
      animState.ballSpin = 0;
      animState.trail = [];
      animState.ballAttachedToGloves = false;
      animState.keeperX = 0.50;
      animState.keeperY = 0.46;
      animState.keeperPhase = "idle";
      animState.keeperDir = 0;
      animState.keeperHeight = 0;
      animState.diveProgress = 0;
      animState.impactFlash = 0;
    }

    // =====================================================================
    // HOẠT ẢNH 3 GIAI ĐOẠN SIÊU MƯỢT (BẮT BÓNG ĐỘNG HỌC + RUNG LƯỚI ĐÀN HỒI)
    // =====================================================================
    function animateShotTrajectory(targetZone, keeperZone, isGoal) {
      return new Promise((resolve) => {
        const target = ZONE_META[targetZone] || ZONE_META.TR;
        const keeper = ZONE_META[keeperZone] || ZONE_META.C;
        const flightDuration = 520;
        const landDuration = 430;
        const start = performance.now();

        const curveSign = target.nx < 0.5 ? -1 : target.nx > 0.5 ? 1 : 0;
        const dir = keeper.nx < 0.45 ? -1 : keeper.nx > 0.55 ? 1 : 0;
        const isHighShot = keeperZone === "TL" || keeperZone === "TR";
        const isCleanCatch = !isGoal && !isHighShot;

        animState.keeperPhase = "dive";
        animState.keeperDir = dir;
        animState.keeperHeight = isHighShot ? 1 : 0;
        spawnGrassDust(0.50, 0.79, 12); // Bụi cỏ tại điểm sút
        if (dir !== 0) spawnGrassDust(0.50, 0.55, 10); // Bụi cỏ khi thủ môn dậm nhảy

        const stepFlight = (now) => {
          const t = Math.min(1, (now - start) / flightDuration);
          const ease = 1 - Math.pow(1 - t, 2.25);

          // Bóng bay xoáy parabol 3D
          const arcX = Math.sin(t * Math.PI) * 0.062 * curveSign;
          const arcY = -Math.sin(t * Math.PI) * 0.092;
          animState.ballX = 0.50 + (target.nx - 0.50) * ease + arcX;
          animState.ballY = 0.79 + (target.ny - 0.79) * ease + arcY;
          animState.ballScale = 1.0 - 0.55 * ease;
          animState.ballSpin += 0.44 * (curveSign || 1);

          animState.trail.push({ x: animState.ballX, y: animState.ballY, r: animState.ballScale });
          if (animState.trail.length > 12) animState.trail.shift();

          // Quỹ đạo bay người parabol tự nhiên của thủ môn
          const diveEase = 1 - Math.pow(1 - t, 2.5);
          animState.diveProgress = diveEase;

          if (dir !== 0) {
            const bodyCenterTargetX = keeper.nx - dir * 0.115;
            const bodyCenterTargetY = isHighShot ? keeper.ny + 0.06 : keeper.ny + 0.025;
            const jumpArcY = -Math.sin(t * Math.PI) * (isHighShot ? 0.08 : 0.045);
            animState.keeperX = 0.50 + (bodyCenterTargetX - 0.50) * diveEase;
            animState.keeperY = 0.46 + (bodyCenterTargetY - 0.46) * diveEase + jumpArcY;
          } else {
            animState.keeperX = 0.50;
            animState.keeperY = 0.46 - Math.sin(t * Math.PI) * 0.05;
          }

          if (t < 1) {
            requestAnimationFrame(stepFlight);
          } else {
            animState.trail = [];
            animState.camShake = 1.0;

            if (isGoal) {
              animState.netShake = 1.0;
              animState.netImpactX = target.nx;
              animState.netImpactY = target.ny;
              animState.ballY = Math.min(0.54, target.ny + 0.05);
              runLandingPhase(now, isGoal, isCleanCatch, dir, resolve);
            } else {
              animState.impactFlash = 1.0;
              animState.impactX = target.nx;
              animState.impactY = target.ny;
              if (isCleanCatch) {
                animState.ballAttachedToGloves = true;
                animState.ballScale = 0.45;
              }
              runLandingPhase(now, isGoal, isCleanCatch, dir, resolve);
            }
          }
        };

        const runLandingPhase = (phaseStart, isGoalFlag, cleanCatchFlag, diveDir, done) => {
          const startBodyY = animState.keeperY;
          const groundY = 0.515;
          const startBallX = animState.ballX;
          const startBallY = animState.ballY;
          const bounceDirX = diveDir !== 0 ? diveDir : (Math.random() < 0.5 ? -1 : 1);
          animState.keeperPhase = "land";

          const stepLand = (now) => {
            const lt = Math.min(1, (now - phaseStart) / landDuration);
            const fallEase = lt * lt;

            if (diveDir !== 0) {
              animState.keeperY = startBodyY + (groundY - startBodyY) * fallEase;
            } else {
              animState.keeperY = 0.46;
            }

            if (!isGoalFlag && !cleanCatchFlag) {
              animState.ballX = startBallX + bounceDirX * 0.24 * lt;
              animState.ballY = startBallY + 0.19 * lt - Math.sin(lt * Math.PI) * 0.095;
              animState.ballScale = 0.45 + 0.15 * lt;
              animState.ballSpin += bounceDirX * 0.3;
            }

            if (lt < 1) {
              requestAnimationFrame(stepLand);
            } else {
              if (diveDir !== 0) spawnGrassDust(animState.keeperX, 0.55, 8);
              done();
            }
          };
          requestAnimationFrame(stepLand);
        };

        requestAnimationFrame(stepFlight);
      });
    }

    // =====================================================================
    // HỖ TRỢ VUỐT NGÓN TAY TRỰC TIẾP TRÊN SÂN ĐỂ CHỌN GÓC & SÚT BÓNG
    // =====================================================================
    function initSwipeKickGesture() {
      const stage = document.getElementById("stadiumStage");
      if (!stage) return;
      let startPt = null;

      stage.addEventListener("pointerdown", (e) => {
        if (isShooting) return;
        if (e.target && e.target.closest(".target-spot")) return;
        const rect = stage.getBoundingClientRect();
        startPt = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        };
      });

      stage.addEventListener("pointerup", (e) => {
        if (!startPt || isShooting) return;
        const rect = stage.getBoundingClientRect();
        const endX = (e.clientX - rect.left) / rect.width;
        const endY = (e.clientY - rect.top) / rect.height;
        const dy = startPt.y - endY;
        startPt = null;

        if (dy > 0.14) {
          let bestZone = "C";
          let bestDist = 999;
          Object.entries(ZONE_META).forEach(([z, meta]) => {
            const d = Math.hypot(endX - meta.nx, endY - meta.ny);
            if (d < bestDist) {
              bestDist = d;
              bestZone = z;
            }
          });
          selectZone(bestZone);
          executePenaltyShot();
        }
      });
    }

    // =====================================================================
    // GỌI API SERVER THỰC HIỆN CÚ SÚT PENALTY
    // =====================================================================
    async function executePenaltyShot() {
      if (isShooting) return;
      isShooting = true;

      const shootBtn = document.getElementById("shootBtn");
      shootBtn.disabled = true;
      document.querySelectorAll(".target-spot").forEach((el) => el.classList.add("disabled"));

      resetBallAndKeeper();
      playKickSound();

      try {
        const res = await fetch("/api/penalty/shoot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
            zone: selectedZone,
            amount: selectedBet
          })
        });
        const data = await res.json();
        if (!data.ok) {
          document.getElementById("resultToast").textContent = "⚠️ " + (data.error || "Không thể đặt cược!");
          finishShotUnlock();
          return;
        }

        await animateShotTrajectory(data.shotZone, data.keeperZone, data.isGoal);

        updateBalanceUI(data.newBalance);
        if (selectedBet === "ALL") {
          document.getElementById("selectedBetText").textContent = \`TẤT TAY (\${fmtNum(data.newBalance)}đ)\`;
        }

        const toast = document.getElementById("resultToast");
        const stageRect = document.getElementById("stadiumStage").getBoundingClientRect();

        if (data.isGoal) {
          toast.className = "result-toast win";
          toast.textContent = \`⚽ VÀO LƯỚI! BẠN THẮNG +\${fmtNum(data.winAmount)}Đ (x\${data.multiplier})!\`;
          playGoalFanfare();
          spawnBurst(stageRect.left + stageRect.width * 0.5, stageRect.top + stageRect.height * 0.42, 42);
          if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        } else {
          toast.className = "result-toast";
          const isCatchSave = data.keeperZone === "C" || data.keeperZone === "BL" || data.keeperZone === "BR";
          toast.textContent = isCatchSave
            ? \`🧤 THỦ MÔN BẮT DÍNH BÓNG GỌN GÀNG! (-\${fmtNum(data.betAmount)}đ)\`
            : \`🧤 THỦ MÔN BAY NGƯỜI ĐẨY BÓNG XUẤT THẦN! (-\${fmtNum(data.betAmount)}đ)\`;
          playSaveThud();
          if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("error");
        }

        sessionHistory.unshift({
          zoneName: ZONE_META[data.shotZone]?.name || data.shotZone,
          bet: data.betAmount,
          win: data.winAmount,
          isGoal: data.isGoal
        });
        if (sessionHistory.length > 20) sessionHistory.pop();
        renderHistoryModal();

        setTimeout(() => {
          resetBallAndKeeper();
          finishShotUnlock();
        }, 1250);
      } catch (e) {
        document.getElementById("resultToast").textContent = "⚠️ Lỗi kết nối máy chủ, thử lại!";
        finishShotUnlock();
      }
    }

    function finishShotUnlock() {
      isShooting = false;
      document.getElementById("shootBtn").disabled = false;
      document.querySelectorAll(".target-spot").forEach((el) => el.classList.remove("disabled"));
    }

    function renderHistoryModal() {
      const body = document.getElementById("historyListBody");
      if (!body) return;
      if (!sessionHistory.length) {
        body.innerHTML = '<div style="text-align:center;color:#94a3b8;">Chưa có cú sút nào trong phiên này.</div>';
        return;
      }
      body.innerHTML = sessionHistory
        .map(
          (item) => \`
          <div class="hist-item">
            <span>⚽ Góc <b>\${item.zoneName}</b> (Cược \${fmtNum(item.bet)}đ)</span>
            <span class="\${item.isGoal ? "hist-win" : "hist-lose"}">
              \${item.isGoal ? "+" + fmtNum(item.win) + "đ" : "-" + fmtNum(item.bet) + "đ"}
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
          if (selectedBet === "ALL") {
            document.getElementById("selectedBetText").textContent = \`TẤT TAY (\${fmtNum(data.balance)}đ)\`;
          }
        }
      } catch (e) {}
    }

    function initGame() {
      resizeFxCanvas();
      resizePitchCanvas();
      window.addEventListener("resize", () => {
        resizeFxCanvas();
        resizePitchCanvas();
      });
      initSwipeKickGesture();
      startSceneLoop();
      loadInitialBalance();
    }

    initGame();
  </script>
</body>
</html>`;

// =========================================================================
// API SERVER XỬ LÝ SÚT PENALTY & TÍNH THƯỞNG BẢO MẬT TRÊN CLOUDFLARE (TỶ LỆ 50/50)
// =========================================================================
const PENALTY_ZONES = {
  TL: { mult: 2.2, winChance: 0.50 },   // Trái trên (Góc chữ A) - 50%
  TR: { mult: 2.2, winChance: 0.50 },   // Phải trên (Góc chữ A) - 50%
  C:  { mult: 1.8, winChance: 0.50 },   // Chính giữa - 50%
  BL: { mult: 1.95, winChance: 0.50 },  // Trái dưới - 50%
  BR: { mult: 1.95, winChance: 0.50 },  // Phải dưới - 50%
};

export async function handlePenaltyShoot(request, env, deps) {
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

  const zone = String(body.zone || "TR").toUpperCase();
  const zoneCfg = PENALTY_ZONES[zone];
  if (!zoneCfg) {
    return new Response(
      JSON.stringify({ ok: false, error: "Góc sút không hợp lệ!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const currentBalance = await getUserBalance(userId, config, env);
  let betAmount = 0;
  if (String(body.amount) === "ALL") {
    betAmount = currentBalance;
  } else {
    betAmount = parseInt(body.amount, 10) || 0;
  }

  if (betAmount < 1000) {
    return new Response(
      JSON.stringify({ ok: false, error: "Số tiền cược tối thiểu là 1.000đ!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
  if (currentBalance < betAmount) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const isGoal = Math.random() < zoneCfg.winChance;
  const allZoneKeys = Object.keys(PENALTY_ZONES);
  let keeperZone = zone;

  if (isGoal) {
    const otherZones = allZoneKeys.filter((z) => z !== zone);
    keeperZone = otherZones[Math.floor(Math.random() * otherZones.length)];
  } else {
    keeperZone = zone;
  }

  const multiplier = zoneCfg.mult;
  const winAmount = isGoal ? Math.floor(betAmount * multiplier) : 0;
  const netDelta = isGoal ? winAmount - betAmount : -betAmount;
  const newBalance = Math.max(0, currentBalance + netDelta);

  await setUserBalance(userId, newBalance, env);

  return new Response(
    JSON.stringify({
      ok: true,
      shotZone: zone,
      keeperZone,
      isGoal,
      multiplier,
      betAmount,
      winAmount,
      newBalance,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
