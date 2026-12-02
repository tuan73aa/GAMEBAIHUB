// =========================================================================
// MODULE MINI APP LÔ ĐỀ 3 MIỀN BẮC - TRUNG - NAM (lode.js)
// Liên kết đồng bộ số dư người chơi trực tiếp với index.js (USER_BAL_<uid>)
// =========================================================================

export const LODE_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Lô Đề 3 Miền - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #07090e;
      --panel: #12151e;
      --panel-2: #1a1f2d;
      --gold: #f6c453;
      --gold-bright: #ffe699;
      --text: #f9fafb;
      --muted: #9ca3af;
      --green: #10b981;
      --red: #ef4444;
    }
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
    body {
      margin: 0; padding: 0 0 28px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 50% 12%, rgba(245, 158, 11, 0.16), transparent 48%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
    }
    .top-bar {
      position: sticky; top: 0; z-index: 30;
      background: rgba(10, 12, 18, 0.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.22);
      padding: 10px 14px;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .brand-title { font-size: 14px; font-weight: 900; color: var(--gold-bright); }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.2), rgba(156, 107, 20, 0.16));
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px; padding: 5px 11px;
      font-size: 13px; font-weight: 800; color: var(--gold-bright);
      display: flex; align-items: center; gap: 5px;
    }
    .app-wrap { max-width: 440px; margin: 0 auto; padding: 10px 10px 0; }
    .hero-title {
      text-align: center; font-size: 23px; font-weight: 950; letter-spacing: 1px;
      background: linear-gradient(180deg, #fff6c2 0%, #f7c948 50%, #b4690e 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      margin: 2px 0 8px;
    }

    /* TABS 3 MIỀN */
    .region-tabs {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 8px;
    }
    .region-tab {
      background: var(--panel); border: 1.5px solid rgba(255, 255, 255, 0.14);
      color: #d1d5db; border-radius: 12px; padding: 8px 4px;
      font-size: 12px; font-weight: 900; cursor: pointer; text-align: center;
      transition: all 0.15s ease;
    }
    .region-tab.active {
      background: linear-gradient(135deg, #fde047 0%, #d97706 100%);
      color: #111827; border-color: #fef08a;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.35);
    }

    /* LOẠI CƯỢC LÔ / ĐỀ / 3 CÀNG / XIÊN */
    .mode-tabs {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-bottom: 10px;
    }
    .mode-tab {
      background: var(--panel-2); border: 1px solid rgba(246, 196, 83, 0.25);
      color: #e5e7eb; border-radius: 10px; padding: 7px 3px;
      font-size: 11px; font-weight: 800; cursor: pointer; text-align: center;
    }
    .mode-tab.active {
      background: rgba(246, 196, 83, 0.22);
      border-color: #fde047; color: #ffe699;
    }
    .mode-rate { display: block; font-size: 9.5px; color: #34d399; font-weight: 900; margin-top: 2px; }

    /* CARD GHI SỐ */
    .board-card {
      background: var(--panel); border: 1.5px solid rgba(246, 196, 83, 0.45);
      border-radius: 18px; padding: 10px; box-shadow: 0 10px 26px rgba(0, 0, 0, 0.65);
    }
    .board-head {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 8px; font-size: 11.5px; font-weight: 800; color: var(--gold-bright);
    }
    .selected-preview {
      background: #0b0e15; border: 1px dashed rgba(246, 196, 83, 0.4);
      border-radius: 10px; padding: 7px 10px; margin-bottom: 8px;
      font-size: 12px; color: #e5e7eb; min-height: 36px;
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .clear-btn {
      background: rgba(239, 68, 68, 0.2); border: 1px solid rgba(239, 68, 68, 0.5);
      color: #fca5a5; border-radius: 8px; padding: 3px 8px; font-size: 11px; font-weight: 800; cursor: pointer;
    }

    /* LƯỚI 00 - 99 */
    .num-grid {
      display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px;
      margin-bottom: 10px;
    }
    .num-cell {
      aspect-ratio: 1 / 1; background: var(--panel-2);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 7px; color: #f3f4f6;
      font-size: 11.5px; font-weight: 800;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: transform 0.1s ease, background 0.15s ease;
    }
    .num-cell:active { transform: scale(0.92); }
    .num-cell.picked {
      background: linear-gradient(135deg, #fde047 0%, #d97706 100%);
      color: #111827; border-color: #fef08a; font-weight: 950;
    }

    /* Ô NHẬP NHANH SỐ (CHO 3 CÀNG / XIÊN HOẶC NHẬP TAY) */
    .quick-input-row {
      display: flex; gap: 6px; margin-bottom: 10px;
    }
    .quick-input {
      flex: 1; background: #0b0e15; border: 1px solid rgba(246, 196, 83, 0.35);
      border-radius: 10px; padding: 8px 10px; color: #fff; font-size: 13px;
      outline: none; user-select: text;
    }
    .add-num-btn {
      background: var(--panel-2); border: 1px solid rgba(246, 196, 83, 0.55);
      color: var(--gold-bright); border-radius: 10px; padding: 0 12px;
      font-size: 12px; font-weight: 900; cursor: pointer;
    }

    /* CHỌN MỆNH GIÁ CƯỢC */
    .chip-row {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px;
    }
    .chip-btn {
      background: var(--panel-2); border: 1px solid rgba(255, 255, 255, 0.14);
      color: var(--text); padding: 8px 4px; border-radius: 10px;
      font-size: 12px; font-weight: 800; cursor: pointer;
    }
    .chip-btn.active {
      background: linear-gradient(135deg, #fde047 0%, #d97706 100%);
      color: #111827; border-color: #fef08a;
    }

    .submit-btn {
      width: 100%; border: none; border-radius: 12px; padding: 12px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff; font-size: 14px; font-weight: 950; letter-spacing: 0.4px;
      cursor: pointer; box-shadow: 0 6px 16px rgba(16, 185, 129, 0.35);
    }
    .submit-btn:active { transform: scale(0.98); }
    .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; }

    .toast-box {
      margin-top: 10px; text-align: center; font-size: 12.5px; font-weight: 800;
      min-height: 20px; color: var(--gold-bright);
    }
    .toast-box.win { color: #34d399; }
    .toast-box.lose { color: #f87171; }

    /* LỊCH SỬ VÉ ĐÃ GHI */
    .history-card {
      margin-top: 12px; background: var(--panel);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px; padding: 10px;
    }
    .history-title {
      font-size: 12px; font-weight: 900; color: var(--gold-bright); margin-bottom: 6px;
    }
    .ticket-item {
      background: rgba(255, 255, 255, 0.04); border-radius: 9px;
      padding: 7px 9px; margin-bottom: 6px; font-size: 11.5px; line-height: 1.4;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-title">🔢 LÔ ĐỀ 3 MIỀN HUB</div>
    <div class="balance-chip">
      <span>💰</span>
      <span id="balanceDisplay">...</span>
    </div>
  </div>

  <div class="app-wrap">
    <div class="hero-title">LÔ ĐỀ 3 MIỀN BẮC - TRUNG - NAM</div>

    <!-- CHỌN MIỀN -->
    <div class="region-tabs">
      <button type="button" class="region-tab active" data-region="MB" onclick="setRegion('MB')">🏛️ Miền Bắc</button>
      <button type="button" class="region-tab" data-region="MT" onclick="setRegion('MT')">🏖️ Miền Trung</button>
      <button type="button" class="region-tab" data-region="MN" onclick="setRegion('MN')">🌴 Miền Nam</button>
    </div>

    <!-- CHỌN LOẠI CƯỢC -->
    <div class="mode-tabs">
      <button type="button" class="mode-tab active" data-mode="DE" onclick="setMode('DE')">
        Đề 2 Số<span class="mode-rate">1 ăn 99</span>
      </button>
      <button type="button" class="mode-tab" data-mode="LO" onclick="setMode('LO')">
        Bao Lô<span class="mode-rate">23k ăn 80</span>
      </button>
      <button type="button" class="mode-tab" data-mode="XIEN2" onclick="setMode('XIEN2')">
        Xiên 2<span class="mode-rate">1 ăn 17</span>
      </button>
      <button type="button" class="mode-tab" data-mode="3CANG" onclick="setMode('3CANG')">
        3 Càng<span class="mode-rate">1 ăn 900</span>
      </button>
    </div>

    <div class="board-card">
      <div class="board-head">
        <span id="regionLabel">🏛️ Đài Miền Bắc • Đề 2 Số</span>
        <span id="pickedCount">Đã chọn: 0 số</span>
      </div>

      <div class="selected-preview">
        <span id="pickedText">Chạm bảng số bên dưới hoặc nhập số...</span>
        <button type="button" class="clear-btn" onclick="clearPicked()">Xóa</button>
      </div>

      <div class="quick-input-row">
        <input type="text" class="quick-input" id="manualNumInput" placeholder="Nhập nhanh (VD: 68, 86, 779)..." />
        <button type="button" class="add-num-btn" onclick="addManualNumbers()">+ Thêm</button>
      </div>

      <div class="num-grid" id="numGrid"></div>

      <div class="chip-row" id="chipRow"></div>

      <button type="button" class="submit-btn" id="submitBtn" onclick="submitTicket()">
        ✅ XÁC NHẬN GHI SỐ (0đ)
      </button>
    </div>

    <div class="toast-box" id="toastBox"></div>

    <div class="history-card">
      <div class="history-title">🎫 VÉ ĐÃ GHI GẦN ĐÂY</div>
      <div id="ticketList"><div style="font-size:11px;color:#9ca3af;">Chưa có vé nào trong phiên.</div></div>
    </div>
  </div>

  <script>
    const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
    if (tg) { tg.ready(); tg.expand(); }

    const urlParams = new URLSearchParams(window.location.search);
    function resolveUserId() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) {
        return String(tg.initDataUnsafe.user.id);
      }
      const q = urlParams.get("uid");
      if (q && q !== "undefined" && q !== "null") return String(q);
      return "guest_demo";
    }
    function getInitDataRaw() {
      return (tg && tg.initData) ? tg.initData : "";
    }

    let currentRegion = "MB";
    let currentMode = "DE";
    let selectedChip = 10000;
    let pickedNumbers = [];
    let userBalance = 0;

    const REGION_NAMES = { MB: "🏛️ Đài Miền Bắc", MT: "🏖️ Đài Miền Trung", MN: "🌴 Đài Miền Nam" };
    const MODE_INFO = {
      DE: { name: "Đề 2 Số", unitCost: 1, rate: 99 },
      LO: { name: "Bao Lô", unitCost: 23, rate: 80 },
      XIEN2: { name: "Xiên 2", unitCost: 1, rate: 17 },
      "3CANG": { name: "3 Càng", unitCost: 1, rate: 900 }
    };
    const CHIPS = [
      { value: 10000, label: "10K" },
      { value: 20000, label: "20K" },
      { value: 50000, label: "50K" },
      { value: 100000, label: "100K" },
      { value: 200000, label: "200K" },
      { value: 500000, label: "500K" },
      { value: 1000000, label: "1M" },
      { value: 2000000, label: "2M" }
    ];

    function fmtMoney(n) {
      return Number(n || 0).toLocaleString("vi-VN") + "đ";
    }

    function renderGrid() {
      const grid = document.getElementById("numGrid");
      let html = "";
      for (let i = 0; i < 100; i++) {
        const s = String(i).padStart(2, "0");
        const active = pickedNumbers.includes(s) ? "picked" : "";
        html += \`<div class="num-cell \${active}" onclick="toggleNum('\${s}')">\${s}</div>\`;
      }
      grid.innerHTML = html;
    }

    function renderChips() {
      const row = document.getElementById("chipRow");
      row.innerHTML = CHIPS.map(c => \`
        <button type="button" class="chip-btn \${selectedChip === c.value ? "active" : ""}"
          onclick="selectChip(\${c.value})">\${c.label}</button>
      \`).join("");
    }

    function updateSummary() {
      const info = MODE_INFO[currentMode];
      document.getElementById("regionLabel").textContent = \`\${REGION_NAMES[currentRegion]} • \${info.name}\`;
      document.getElementById("pickedCount").textContent = \`Đã chọn: \${pickedNumbers.length} số\`;
      document.getElementById("pickedText").textContent = pickedNumbers.length
        ? pickedNumbers.join(", ")
        : "Chạm bảng số bên dưới hoặc nhập số...";

      const totalCost = pickedNumbers.length * selectedChip * info.unitCost;
      document.getElementById("submitBtn").textContent = \`✅ XÁC NHẬN GHI SỐ (\${fmtMoney(totalCost)})\`;
    }

    function setRegion(r) {
      currentRegion = r;
      document.querySelectorAll(".region-tab").forEach(el => {
        el.classList.toggle("active", el.dataset.region === r);
      });
      updateSummary();
    }

    function setMode(m) {
      currentMode = m;
      document.querySelectorAll(".mode-tab").forEach(el => {
        el.classList.toggle("active", el.dataset.mode === m);
      });
      updateSummary();
    }

    function toggleNum(numStr) {
      const idx = pickedNumbers.indexOf(numStr);
      if (idx >= 0) pickedNumbers.splice(idx, 1);
      else pickedNumbers.push(numStr);
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderGrid();
      updateSummary();
    }

    function addManualNumbers() {
      const input = document.getElementById("manualNumInput");
      const raw = (input.value || "").trim();
      if (!raw) return;
      const parts = raw.split(/[^0-9]+/).filter(Boolean);
      parts.forEach(p => {
        const clean = currentMode === "3CANG" ? p.slice(-3).padStart(3, "0") : p.slice(-2).padStart(2, "0");
        if (!pickedNumbers.includes(clean)) pickedNumbers.push(clean);
      });
      input.value = "";
      renderGrid();
      updateSummary();
    }

    function clearPicked() {
      pickedNumbers = [];
      renderGrid();
      updateSummary();
    }

    function selectChip(val) {
      selectedChip = val;
      renderChips();
      updateSummary();
    }

    function setToast(msg, cls = "") {
      const box = document.getElementById("toastBox");
      box.className = "toast-box" + (cls ? " " + cls : "");
      box.textContent = msg;
    }

    function renderTickets(tickets) {
      const list = document.getElementById("ticketList");
      if (!Array.isArray(tickets) || !tickets.length) {
        list.innerHTML = '<div style="font-size:11px;color:#9ca3af;">Chưa có vé nào trong phiên.</div>';
        return;
      }
      list.innerHTML = tickets.map(t => \`
        <div class="ticket-item">
          <div><b>\${t.regionName}</b> • <b>\${t.modeName}</b> | Số: <b>\${t.numbers.join(", ")}</b></div>
          <div style="color:#fde68a;">Cược: <b>\${fmtMoney(t.totalCost)}</b> • <span style="color:#6ee7b7;">\${t.status}</span></div>
        </div>
      \`).join("");
    }

    async function loadState() {
      try {
        const res = await fetch("/api/lode/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (data.ok) {
          userBalance = Number(data.balance || 0);
          document.getElementById("balanceDisplay").textContent = fmtMoney(userBalance);
          renderTickets(data.tickets || []);
        }
      } catch (e) {}
    }

    async function submitTicket() {
      if (!pickedNumbers.length) {
        setToast("⚠️ Vui lòng chọn ít nhất 1 con số!", "lose");
        return;
      }
      const btn = document.getElementById("submitBtn");
      btn.disabled = true;
      try {
        const res = await fetch("/api/lode/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveUserId(),
            initData: getInitDataRaw(),
            region: currentRegion,
            mode: currentMode,
            numbers: pickedNumbers,
            chip: selectedChip
          })
        });
        const data = await res.json();
        if (!data.ok) {
          setToast(data.error || "Không thể ghi số!", "lose");
        } else {
          userBalance = Number(data.balance || 0);
          document.getElementById("balanceDisplay").textContent = fmtMoney(userBalance);
          renderTickets(data.tickets || []);
          pickedNumbers = [];
          renderGrid();
          updateSummary();
          setToast(\`✅ Ghi vé thành công (-\${fmtMoney(data.totalCost)})!\`, "win");
          if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        }
      } catch (e) {
        setToast("Lỗi kết nối server!", "lose");
      } finally {
        btn.disabled = false;
      }
    }

    renderGrid();
    renderChips();
    updateSummary();
    loadState();
  </script>
</body>
</html>`;

const MEMORY_LODE_TICKETS = new Map();

async function getUserLodeTickets(uid, env) {
  const key = `LODE_TICKETS_${uid}`;
  if (env.BOT_KV) {
    try {
      const saved = await env.BOT_KV.get(key, { type: "json" });
      if (Array.isArray(saved)) return saved;
    } catch (e) {}
  }
  return MEMORY_LODE_TICKETS.get(key) || [];
}

async function saveUserLodeTickets(uid, tickets, env) {
  const key = `LODE_TICKETS_${uid}`;
  const trimmed = tickets.slice(0, 20);
  MEMORY_LODE_TICKETS.set(key, trimmed);
  if (env.BOT_KV) {
    try {
      await env.BOT_KV.put(key, JSON.stringify(trimmed), { expirationTtl: 86400 * 3 });
    } catch (e) {}
  }
}

export async function handleLodeApi(pathname, request, env, deps) {
  const { loadBotConfig, getUserBalance, setUserBalance, extractVerifiedTelegramUserId, isAdmin } = deps;
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);

  if (pathname === "/api/lode/state") {
    const [balance, tickets] = await Promise.all([
      getUserBalance(userId, config, env),
      getUserLodeTickets(userId, env),
    ]);
    return new Response(JSON.stringify({ ok: true, balance, tickets }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (pathname === "/api/lode/bet") {
    if (config.maintenance_mode && !isAdmin(userId, env)) {
      return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const region = ["MB", "MT", "MN"].includes(body.region) ? body.region : "MB";
    const mode = ["DE", "LO", "XIEN2", "3CANG"].includes(body.mode) ? body.mode : "DE";
    const numbers = Array.isArray(body.numbers) ? body.numbers.map(String).slice(0, 50) : [];
    const chip = Math.max(1000, parseInt(body.chip, 10) || 10000);

    if (!numbers.length) {
      return new Response(JSON.stringify({ ok: false, error: "Chưa chọn số nào!" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (mode === "XIEN2" && numbers.length < 2) {
      return new Response(JSON.stringify({ ok: false, error: "Xiên 2 cần chọn tối thiểu 2 số!" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const unitCost = mode === "LO" ? 23 : 1;
    const totalCost = numbers.length * chip * unitCost;
    const currentBalance = await getUserBalance(userId, config, env);

    if (currentBalance < totalCost) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const newBalance = Math.max(0, currentBalance - totalCost);
    await setUserBalance(userId, newBalance, env);

    const regionNames = { MB: "Miền Bắc", MT: "Miền Trung", MN: "Miền Nam" };
    const modeNames = { DE: "Đề 2 Số", LO: "Bao Lô", XIEN2: "Xiên 2", "3CANG": "3 Càng" };

    const tickets = await getUserLodeTickets(userId, env);
    tickets.unshift({
      id: "LD" + Date.now().toString().slice(-7),
      region,
      regionName: regionNames[region],
      mode,
      modeName: modeNames[mode],
      numbers,
      chip,
      totalCost,
      status: "⏳ Chờ quay thưởng 18h30",
      createdAt: Date.now(),
    });
    await saveUserLodeTickets(userId, tickets, env);

    return new Response(
      JSON.stringify({
        ok: true,
        totalCost,
        balance: newBalance,
        tickets,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(JSON.stringify({ ok: false, error: "Not found" }), {
    status: 404,
    headers: { "Content-Type": "application/json" },
  });
}
