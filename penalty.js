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
      height: 295px;
      border-radius: 20px;
      border: 2.5px solid #fde047;
      overflow: hidden;
      background: #064e3b;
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
      height: 44px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.58);
      border: 2px solid rgba(255, 255, 255, 0.72);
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
      background: linear-gradient(180deg, rgba(250, 204, 21, 0.92), rgba(217, 119, 6, 0.95));
      border-color: #ffffff;
      box-shadow: 0 0 18px rgba(253, 224, 71, 0.95);
      transform: translate(-50%, -50%) scale(1.08);
    }
    .target-spot.selected .spot-lbl { color: #111827; }
    .target-spot.selected .spot-mult { color: #7f1d1d; }
    .target-spot.disabled {
      opacity: 0.32;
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

    /* Tọa độ 5 góc trong khung thành (tính theo % kích thước stadium-stage) */
    .spot-TL { left: 22%; top: 34%; }
    .spot-TR { left: 78%; top: 34%; }
    .spot-C  { left: 50%; top: 43%; }
    .spot-BL { left: 23%; top: 55%; }
    .spot-BR { left: 77%; top: 55%; }

    .swipe-hint-pill {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.58);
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
          - <b>Chính Giữa:</b> Tỷ lệ ăn <b>x1.80</b><br/>
          - <b>Trái Dưới / Phải Dưới:</b> Tỷ lệ ăn <b>x1.95</b><br/>
          - <b>Trái Trên / Phải Trên (Góc chữ A):</b> Tỷ lệ ăn <b>x2.20</b>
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
    // ÂM THANH 3D WEB AUDIO (TIẾNG CÒI, TIẾNG SÚT BÓNG, TIẾNG HÒ REO VÀO LƯỚI)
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
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
      g.gain.setValueAtTime(0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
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
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.22);
      g.gain.setValueAtTime(0.15, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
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
    // ĐỒ HỌA SÂN VẬN ĐỘNG 3D, KHUNG THÀNH, THỦ MÔN & QUỸ ĐẠO BÓNG XOÁY
    // =====================================================================
    const ZONE_META = {
      TL: { name: "TRÁI TRÊN", mult: 2.2, nx: 0.22, ny: 0.34 },
      TR: { name: "PHẢI TRÊN", mult: 2.2, nx: 0.78, ny: 0.34 },
      C:  { name: "CHÍNH GIỮA", mult: 1.8, nx: 0.50, ny: 0.43 },
      BL: { name: "TRÁI DƯỚI", mult: 1.95, nx: 0.23, ny: 0.55 },
      BR: { name: "PHẢI DƯỚI", mult: 1.95, nx: 0.77, ny: 0.55 }
    };

    let currentBalance = 0;
    let selectedZone = "TR";
    let selectedBet = 20000;
    let isShooting = false;
    const sessionHistory = [];

    // Trạng thái hoạt ảnh 3D trên sân
    const animState = {
      ballX: 0.50,
      ballY: 0.86,
      ballZ: 0,
      ballScale: 1.0,
      ballSpin: 0,
      trail: [],
      keeperX: 0.50,
      keeperY: 0.50,
      keeperTilt: 0,
      keeperDiveProgress: 0, // 0: đứng nhún chuẩn bị -> 1: duỗi ngang người bay hết cỡ
      keeperDir: 0,          // -1: bay trái, 0: đứng giữa bắt, 1: bay phải
      keeperPose: "idle",    // "idle" | "dive" | "catch" | "parry" | "land"
      ballAttachedToGloves: false,
      gloveWorldX: 0.50,
      gloveWorldY: 0.45,
      netShake: 0,
      impactFlash: 0,
      impactX: 0.50,
      impactY: 0.40,
      idlePhase: 0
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
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
    }

    function drawPitchScene() {
      const canvas = document.getElementById("pitchCanvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // 1. Bầu trời đêm sân vận động & ánh đèn pha
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.62);
      skyGrad.addColorStop(0, "#020617");
      skyGrad.addColorStop(0.55, "#0f172a");
      skyGrad.addColorStop(1, "#064e3b");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H * 0.62);

      // Khán đài & biển quảng cáo LED
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(0, H * 0.24, W, H * 0.34);

      const ledGrad = ctx.createLinearGradient(0, H * 0.54, W, H * 0.54);
      ledGrad.addColorStop(0, "#059669");
      ledGrad.addColorStop(0.5, "#10b981");
      ledGrad.addColorStop(1, "#059669");
      ctx.fillStyle = ledGrad;
      ctx.fillRect(0, H * 0.555, W, H * 0.025);

      // 2 đèn pha sân vận động 2 góc trên
      [0.14, 0.86].forEach((lx) => {
        const beam = ctx.createRadialGradient(W * lx, H * 0.14, 4, W * lx, H * 0.14, W * 0.44);
        beam.addColorStop(0, "rgba(255, 255, 255, 0.58)");
        beam.addColorStop(0.35, "rgba(186, 230, 253, 0.16)");
        beam.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.arc(W * lx, H * 0.14, W * 0.44, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Mặt cỏ sân vận động phối cảnh 3D
      const grassTop = H * 0.58;
      const grassGrad = ctx.createLinearGradient(0, grassTop, 0, H);
      grassGrad.addColorStop(0, "#059669");
      grassGrad.addColorStop(0.45, "#10b981");
      grassGrad.addColorStop(1, "#047857");
      ctx.fillStyle = grassGrad;
      ctx.fillRect(0, grassTop, W, H - grassTop);

      // Sọc cỏ ngang 3D
      ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
      const stripeCount = 5;
      const stripeH = (H - grassTop) / stripeCount;
      for (let i = 0; i < stripeCount; i += 2) {
        ctx.fillRect(0, grassTop + i * stripeH, W, stripeH);
      }

      // Vạch vôi vòng cấm địa & chấm phạt đền 11m
      ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      ctx.lineWidth = Math.max(2, W * 0.006);
      ctx.beginPath();
      ctx.moveTo(W * 0.05, H * 0.77);
      ctx.lineTo(W * 0.14, grassTop + 2);
      ctx.lineTo(W * 0.86, grassTop + 2);
      ctx.lineTo(W * 0.95, H * 0.77);
      ctx.stroke();

      // Chấm phạt đền trắng
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.beginPath();
      ctx.ellipse(W * 0.50, H * 0.88, W * 0.024, H * 0.011, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. Khung thành 3D & Lưới rung thực tế
      const shakeX = Math.sin(animState.netShake * 32) * animState.netShake * W * 0.014;
      const gLeft = W * 0.14 + shakeX;
      const gRight = W * 0.86 + shakeX;
      const gTop = H * 0.24;
      const gBottom = H * 0.61;
      const gW = gRight - gLeft;
      const gH = gBottom - gTop;

      // Khung phụ chiều sâu bên trong lưới (3D depth)
      const innerInsetX = gW * 0.06;
      const innerInsetY = gH * 0.08;
      ctx.fillStyle = "rgba(2, 6, 23, 0.45)";
      ctx.fillRect(gLeft, gTop, gW, gH);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(gLeft + innerInsetX, gTop + innerInsetY, gW - innerInsetX * 2, gH - innerInsetY);

      // Mắt lưới khung thành
      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 1;
      const cols = 16;
      const rows = 8;
      for (let c = 1; c < cols; c++) {
        const x = gLeft + (gW * c) / cols;
        ctx.beginPath();
        ctx.moveTo(x, gTop);
        ctx.lineTo(x, gBottom);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = gTop + (gH * r) / rows;
        ctx.beginPath();
        ctx.moveTo(gLeft, y);
        ctx.lineTo(gRight, y);
        ctx.stroke();
      }

      // Cột dọc & Xà ngang 3D trắng bóng có đổ bóng
      ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
      ctx.lineWidth = Math.max(7, W * 0.02);
      ctx.beginPath();
      ctx.moveTo(gLeft + 2, gBottom);
      ctx.lineTo(gLeft + 2, gTop + 2);
      ctx.lineTo(gRight + 2, gTop + 2);
      ctx.lineTo(gRight + 2, gBottom);
      ctx.stroke();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(5.5, W * 0.017);
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(gLeft, gBottom);
      ctx.lineTo(gLeft, gTop);
      ctx.lineTo(gRight, gTop);
      ctx.lineTo(gRight, gBottom);
      ctx.stroke();

      // 4. Thủ môn 3D khớp nối chuyển động tự nhiên
      drawRealisticGoalkeeper(ctx, W, H);

      // 5. Hiệu ứng sóng xung kích khi găng tay thủ môn chạm bóng
      if (animState.impactFlash > 0) {
        const ix = animState.impactX * W;
        const iy = animState.impactY * H;
        const rad = (1.1 - animState.impactFlash) * W * 0.14;
        ctx.save();
        ctx.strokeStyle = \`rgba(253, 224, 71, \${animState.impactFlash})\`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ix, iy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 6. Vệt sáng quỹ đạo bóng & Quả bóng 3D
      if (animState.trail.length > 1) {
        for (let i = 0; i < animState.trail.length; i++) {
          const pt = animState.trail[i];
          const alpha = ((i + 1) / animState.trail.length) * 0.45;
          ctx.fillStyle = \`rgba(253, 224, 71, \${alpha})\`;
          ctx.beginPath();
          ctx.arc(pt.x * W, pt.y * H, pt.r * W * 0.04, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawSoccerBall3D(ctx, W, H);
    }

    // =====================================================================
    // VẼ THỦ MÔN 3D KHỚP NỐI CHUYỂN ĐỘNG THẬT (NHÚN CHÂN, BAY NGANG, ÔM/ĐẨY BÓNG)
    // =====================================================================
    function drawRealisticGoalkeeper(ctx, W, H) {
      const kx = animState.keeperX * W;
      const ky = animState.keeperY * H;
      const p = animState.keeperDiveProgress; // 0 -> 1
      const dir = animState.keeperDir;        // -1 trái, 0 giữa, 1 phải

      // Nhún chân & lắc lư người khi chờ sút
      const idleBounceY = isShooting ? 0 : Math.abs(Math.sin(animState.idlePhase * 1.4)) * 4.5;
      const idleSwayX = isShooting ? 0 : Math.sin(animState.idlePhase * 0.9) * 5;

      // Bóng đổ thủ môn dưới mặt cỏ (dài ra khi bay ngang người)
      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
      const shadowW = W * (0.068 + p * 0.085);
      const shadowY = H * 0.605;
      ctx.beginPath();
      ctx.ellipse(kx + idleSwayX, shadowY, shadowW, H * 0.017, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(kx + idleSwayX, ky + idleBounceY);
      ctx.rotate(animState.keeperTilt);

      const u = W * 0.01; // đơn vị tỉ lệ cơ thể thủ môn

      // 1. HAI CHÂN (Đùi + Đầu gối + Tất + Giày đinh)
      const legSpread = isShooting ? (0.8 + p * 1.1) : (1.5 + Math.sin(animState.idlePhase * 1.4) * 0.25);
      const kneeBend = isShooting ? (1.0 - p * 0.7) : 1.2;

      [-1, 1].forEach((side) => {
        const hipX = side * 1.7 * u;
        const hipY = 2.6 * u;
        const kneeX = side * (1.7 + legSpread) * u;
        const kneeY = (6.4 - kneeBend * 0.6) * u;
        const footX = side * (1.9 + legSpread * 0.85) * u;
        const footY = (10.4 - kneeBend * 0.8) * u;

        // Đùi (quần đùi đen)
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2.1 * u;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hipX, hipY);
        ctx.lineTo(kneeX, kneeY);
        ctx.stroke();

        // Ống đồng (tất neon cam-đen)
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 1.65 * u;
        ctx.beginPath();
        ctx.moveTo(kneeX, kneeY);
        ctx.lineTo(footX, footY);
        ctx.stroke();

        // Giày đinh trắng-vàng
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.ellipse(footX + side * 0.4 * u, footY + 0.4 * u, 1.3 * u, 0.75 * u, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. THÂN TRÊN (Áo thủ môn dài tay có đổ bóng & cổ áo thể thao)
      const torsoGrad = ctx.createLinearGradient(-3.5 * u, -4.5 * u, 3.5 * u, 3.5 * u);
      torsoGrad.addColorStop(0, "#fb923c");
      torsoGrad.addColorStop(0.55, "#ea580c");
      torsoGrad.addColorStop(1, "#9a3412");
      ctx.fillStyle = torsoGrad;
      ctx.beginPath();
      ctx.roundRect(-3.3 * u, -4.6 * u, 6.6 * u, 7.6 * u, 1.4 * u);
      ctx.fill();

      // Viền cổ áo
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 0.45 * u;
      ctx.beginPath();
      ctx.moveTo(-1.5 * u, -4.5 * u);
      ctx.lineTo(0, -3.2 * u);
      ctx.lineTo(1.5 * u, -4.5 * u);
      ctx.stroke();

      // 3. ĐẦU & TÓC THỦ MÔN
      ctx.fillStyle = "#fdba74";
      ctx.fillRect(-0.9 * u, -5.6 * u, 1.8 * u, 1.3 * u);

      ctx.fillStyle = "#fed7aa";
      ctx.beginPath();
      ctx.arc(0, -7.2 * u, 2.25 * u, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(0, -7.6 * u, 2.3 * u, Math.PI * 0.92, Math.PI * 2.08);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(-0.75 * u, -7.0 * u, 0.28 * u, 0, Math.PI * 2);
      ctx.arc(0.75 * u, -7.0 * u, 0.28 * u, 0, Math.PI * 2);
      ctx.fill();

      // 4. HAI CÁNH TAY & ĐÔI GĂNG TAY BẮT BÓNG CHUYÊN NGHIỆP
      let leftArmEnd = { x: -5.4 * u, y: -1.2 * u };
      let rightArmEnd = { x: 5.4 * u, y: -1.2 * u };
      let leftElbow = { x: -4.6 * u, y: -2.8 * u };
      let rightElbow = { x: 4.6 * u, y: -2.8 * u };

      if (!isShooting) {
        // Tư thế thủ môn nhún người, 2 tay giơ trước ngực sẵn sàng bắt bóng
        const handWave = Math.sin(animState.idlePhase * 1.4) * 0.4 * u;
        leftElbow = { x: -4.4 * u, y: -2.2 * u };
        rightElbow = { x: 4.4 * u, y: -2.2 * u };
        leftArmEnd = { x: -4.8 * u, y: -3.6 * u + handWave };
        rightArmEnd = { x: 4.8 * u, y: -3.6 * u - handWave };
      } else if (dir !== 0) {
        // Bay người sang trái hoặc phải: 2 tay duỗi thẳng về hướng đỉnh đầu để với/ôm bóng
        const reachBoost = p * 4.8 * u;
        leftElbow = { x: -2.4 * u, y: -6.8 * u - reachBoost * 0.45 };
        rightElbow = { x: 2.4 * u, y: -6.8 * u - reachBoost * 0.45 };
        leftArmEnd = { x: -1.7 * u, y: -9.6 * u - reachBoost };
        rightArmEnd = { x: 1.7 * u, y: -9.6 * u - reachBoost };
      } else {
        // Bắt bóng chính giữa: 2 tay khép vào trước ngực/trên đầu ôm gọn bóng
        const reachUp = p * 3.2 * u;
        leftElbow = { x: -3.4 * u, y: -3.5 * u - reachUp * 0.4 };
        rightElbow = { x: 3.4 * u, y: -3.5 * u - reachUp * 0.4 };
        leftArmEnd = { x: -1.6 * u, y: -5.2 * u - reachUp };
        rightArmEnd = { x: 1.6 * u, y: -5.2 * u - reachUp };
      }

      const drawArm = (shoulderX, shoulderY, elbow, hand) => {
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 1.65 * u;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(shoulderX, shoulderY);
        ctx.lineTo(elbow.x, elbow.y);
        ctx.lineTo(hand.x, hand.y);
        ctx.stroke();

        // Cổ tay băng cuốn trắng
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(hand.x, hand.y, 0.95 * u, 0, Math.PI * 2);
        ctx.fill();

        // Găng tay thủ môn bản lớn (vàng neon viền đen)
        ctx.fillStyle = "#fde047";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 0.35 * u;
        ctx.beginPath();
        ctx.ellipse(hand.x, hand.y - 0.5 * u, 1.45 * u, 1.85 * u, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };

      drawArm(-3.1 * u, -3.8 * u, leftElbow, leftArmEnd);
      drawArm(3.1 * u, -3.8 * u, rightElbow, rightArmEnd);

      // Tính tọa độ trung điểm 2 găng tay trên màn hình để gắn chặt bóng khi bắt dính!
      const midHandX = (leftArmEnd.x + rightArmEnd.x) * 0.5;
      const midHandY = (leftArmEnd.y + rightArmEnd.y) * 0.5 - 0.5 * u;
      const cosT = Math.cos(animState.keeperTilt);
      const sinT = Math.sin(animState.keeperTilt);
      const worldHandX = kx + idleSwayX + (midHandX * cosT - midHandY * sinT);
      const worldHandY = ky + idleBounceY + (midHandX * sinT + midHandY * cosT);
      animState.gloveWorldX = worldHandX / W;
      animState.gloveWorldY = worldHandY / H;

      ctx.restore();
    }

    function drawSoccerBall3D(ctx, W, H) {
      const bx = (animState.ballAttachedToGloves ? animState.gloveWorldX : animState.ballX) * W;
      const by = (animState.ballAttachedToGloves ? animState.gloveWorldY : animState.ballY) * H;
      const r = W * 0.052 * animState.ballScale;

      if (!animState.ballAttachedToGloves) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
        ctx.beginPath();
        ctx.ellipse(bx, by + r * 0.95, r * 0.92, r * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(animState.ballSpin);

      const ballGrad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      ballGrad.addColorStop(0, "#ffffff");
      ballGrad.addColorStop(0.75, "#e2e8f0");
      ballGrad.addColorStop(1, "#64748b");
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
      const tick = () => {
        animState.idlePhase += 0.085;
        if (animState.netShake > 0) {
          animState.netShake = Math.max(0, animState.netShake - 0.025);
        }
        if (animState.impactFlash > 0) {
          animState.impactFlash = Math.max(0, animState.impactFlash - 0.045);
        }
        drawPitchScene();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    function resetBallAndKeeper() {
      animState.ballX = 0.50;
      animState.ballY = 0.86;
      animState.ballScale = 1.0;
      animState.ballSpin = 0;
      animState.trail = [];
      animState.ballAttachedToGloves = false;
      animState.keeperX = 0.50;
      animState.keeperY = 0.50;
      animState.keeperTilt = 0;
      animState.keeperDiveProgress = 0;
      animState.keeperDir = 0;
      animState.keeperPose = "idle";
      animState.impactFlash = 0;
    }

    // =====================================================================
    // HOẠT ẢNH 3 GIAI ĐOẠN THỰC TẾ:
    // 1. BÓNG BAY XOÁY + THỦ MÔN DẬM NHẢY BAY NGANG NGƯỜI
    // 2. VA CHẠM GĂNG TAY (BẮT DÍNH BÓNG HOẶC ĐẤM BÓNG BẬT RA)
    // 3. THỦ MÔN TIẾP ĐẤT ÔM CHẶT BÓNG / NẰM TRÊN CỎ
    // =====================================================================
    function animateShotTrajectory(targetZone, keeperZone, isGoal) {
      return new Promise((resolve) => {
        const target = ZONE_META[targetZone] || ZONE_META.TR;
        const keeper = ZONE_META[keeperZone] || ZONE_META.C;
        const flightDuration = 540; // ms giai đoạn bay trên không
        const landDuration = 420;   // ms giai đoạn tiếp đất / bóng nảy
        const start = performance.now();

        const curveSign = target.nx < 0.5 ? -1 : target.nx > 0.5 ? 1 : 0;
        const dir = keeper.nx < 0.45 ? -1 : keeper.nx > 0.55 ? 1 : 0;
        const isHighShot = keeperZone === "TL" || keeperZone === "TR";
        // Nếu sút sệt hoặc chính giữa -> thủ môn bắt dính ôm gọn bóng; nếu sút góc cao chữ A -> đấm bóng văng ra!
        const isCleanCatch = !isGoal && !isHighShot;

        animState.keeperDir = dir;
        animState.keeperPose = "dive";

        const stepFlight = (now) => {
          const t = Math.min(1, (now - start) / flightDuration);
          const ease = 1 - Math.pow(1 - t, 2.1);

          // 1. Quỹ đạo bóng bay xoáy từ chấm 11m tới điểm đích
          const arcX = Math.sin(t * Math.PI) * 0.055 * curveSign;
          const arcY = -Math.sin(t * Math.PI) * 0.075;
          animState.ballX = 0.50 + (target.nx - 0.50) * ease + arcX;
          animState.ballY = 0.86 + (target.ny - 0.86) * ease + arcY;
          animState.ballScale = 1.0 - 0.46 * ease;
          animState.ballSpin += 0.38;

          animState.trail.push({ x: animState.ballX, y: animState.ballY, r: animState.ballScale });
          if (animState.trail.length > 10) animState.trail.shift();

          // 2. Thủ môn dậm nhảy & bay ngang người sao cho đôi găng tay chạm đúng điểm cản phá
          const diveEase = 1 - Math.pow(1 - t, 2.4);
          animState.keeperDiveProgress = diveEase;

          if (dir !== 0) {
            const targetTilt = dir * (isHighShot ? 1.28 : 1.42);
            animState.keeperTilt = targetTilt * diveEase;
            const bodyCenterTargetX = keeper.nx - dir * 0.115;
            const bodyCenterTargetY = isHighShot ? keeper.ny + 0.06 : keeper.ny + 0.02;
            animState.keeperX = 0.50 + (bodyCenterTargetX - 0.50) * diveEase;
            animState.keeperY = 0.50 + (bodyCenterTargetY - 0.50) * diveEase;
          } else {
            animState.keeperTilt = 0;
            animState.keeperX = 0.50;
            animState.keeperY = 0.50 - Math.sin(t * Math.PI) * 0.04;
          }

          if (t < 1) {
            requestAnimationFrame(stepFlight);
          } else {
            animState.trail = [];
            if (isGoal) {
              animState.netShake = 1.0;
              animState.ballY = Math.min(0.58, target.ny + 0.06);
              runLandingPhase(now, isGoal, isCleanCatch, dir, resolve);
            } else {
              animState.impactFlash = 1.0;
              animState.impactX = target.nx;
              animState.impactY = target.ny;
              if (isCleanCatch) {
                animState.ballAttachedToGloves = true;
                animState.ballScale = 0.54;
              }
              runLandingPhase(now, isGoal, isCleanCatch, dir, resolve);
            }
          }
        };

        const runLandingPhase = (phaseStart, isGoalFlag, cleanCatchFlag, diveDir, done) => {
          const startBodyY = animState.keeperY;
          const groundY = 0.555;
          const startBallX = animState.ballX;
          const startBallY = animState.ballY;
          const bounceDirX = diveDir !== 0 ? diveDir : (Math.random() < 0.5 ? -1 : 1);

          const stepLand = (now) => {
            const lt = Math.min(1, (now - phaseStart) / landDuration);
            const fallEase = lt * lt;

            if (diveDir !== 0) {
              animState.keeperY = startBodyY + (groundY - startBodyY) * fallEase;
              animState.keeperTilt = diveDir * (1.35 + 0.16 * fallEase);
            } else {
              animState.keeperY = 0.50;
            }

            if (!isGoalFlag && !cleanCatchFlag) {
              animState.ballX = startBallX + bounceDirX * 0.22 * lt;
              animState.ballY = startBallY + 0.18 * lt - Math.sin(lt * Math.PI) * 0.09;
              animState.ballScale = 0.54 + 0.14 * lt;
              animState.ballSpin += bounceDirX * 0.28;
            }

            if (lt < 1) {
              requestAnimationFrame(stepLand);
            } else {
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

        // Vuốt hướng lên khung thành đủ khoảng cách -> tự động chọn góc gần điểm vuốt và sút!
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

        // Chạy hoạt ảnh 3D bóng bay + thủ môn đổ người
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
          spawnBurst(stageRect.left + stageRect.width * 0.5, stageRect.top + stageRect.height * 0.42, 38);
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
// API SERVER XỬ LÝ SÚT PENALTY & TÍNH THƯỞNG BẢO MẬT TRÊN CLOUDFLARE
// =========================================================================
const PENALTY_ZONES = {
  TL: { mult: 2.2, winChance: 0.42 },   // Trái trên (Góc chữ A)
  TR: { mult: 2.2, winChance: 0.42 },   // Phải trên (Góc chữ A)
  C:  { mult: 1.8, winChance: 0.51 },   // Chính giữa
  BL: { mult: 1.95, winChance: 0.47 },  // Trái dưới
  BR: { mult: 1.95, winChance: 0.47 },  // Phải dưới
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
    // Nếu vào lưới -> thủ môn bay sang 1 trong 4 góc còn lại
    const otherZones = allZoneKeys.filter((z) => z !== zone);
    keeperZone = otherZones[Math.floor(Math.random() * otherZones.length)];
  } else {
    // Nếu bị cản phá -> thủ môn bay đúng góc người chơi sút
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
