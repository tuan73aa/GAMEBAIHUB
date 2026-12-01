// =========================================================================
// CẤU HÌNH MẶC ĐỊNH (Dùng làm dự phòng khi chưa thiết lập qua Bot Admin / KV)
// =========================================================================
const DEFAULT_CONFIG = {
  banner_url: "https://cdn.upanhlaylink.com/i/RyqRBuwO.jpeg",
  welcome_caption: [
    "♠️ <b>CHÀO MỪNG BẠN ĐẾN VỚI GAME BÀI HUB!</b> ♠️",
    "",
    "✨ Trải nghiệm phong cách chơi mới tại Game Bài Hub ✨",
    "",
    "🎮 Chơi game trực tiếp trên bot",
    "⚡ Không cần tải app – Nhanh, tiện, cực dễ chơi!",
  ].join("\n"),
  menu_prompt: "⚡ Chọn trò chơi hoặc chức năng bên dưới:",
  // 1. Nút các trò chơi gắn liền ngay dưới tin nhắn (Inline Keyboard)
  inline_keyboard: [
    [
      { text: "🎲 Tài Xỉu", callback_data: "game_taixiu" },
      { text: "⚪ Xóc Đĩa", callback_data: "game_xocdia" },
    ],
    [
      { text: "⚽ Đá Bóng", callback_data: "game_dabong" },
      { text: "🎯 Bắn Bia", callback_data: "game_banbia" },
    ],
    [
      { text: "🏀 Bóng Rổ", callback_data: "game_bongro" },
      { text: "🎲 Sicbo 1 viên", callback_data: "game_sicbo1" },
    ],
    [{ text: "💰 Lắc Tiền Tỷ", callback_data: "game_lactienty" }],
    [{ text: "🎳 Bowling", callback_data: "game_bowling" }],
    [{ text: "🎰 777 Slot Machine", callback_data: "game_slot777" }],
  ],
  // 2. Bàn phím chức năng dưới khung nhập chat (Reply Keyboard - 6 nút)
  reply_keyboard: [
    [{ text: "💳 Nạp Tiền" }, { text: "💸 Rút Tiền" }],
    [{ text: "👤 Tài Khoản" }, { text: "🏦 Ngân Hàng" }],
    [{ text: "📜 Lịch Sử" }, { text: "🎧 Hỗ Trợ" }],
  ],
  // Số dư mặc định cho người chơi mới (khi có KV sẽ lưu số dư thực từng người)
  default_balance: 1000000,

  // =========================================================================
  // CẤU HÌNH QUAY NGẦM & TỶ LỆ THẮNG CỦA NGƯỜI CHƠI (0.0 -> 1.0)
  // Ví dụ: 0.35 = người chơi thắng 35%, nhà cái thắng 65%
  // (Bot Admin có thể chỉnh trực tiếp các thông số này qua /admin/api)
  // =========================================================================
  hidden_channel_id: "-5325621455",          // ID kênh trung gian ẩn (VD: "-1001234567890") - Bắt buộc để quay ngầm sendDice
  taixiu_win_chance: 0.35,        // Tỷ lệ người chơi thắng Tài Xỉu (35%)
  taixiu_bao_chance: 0.03,        // Tỷ lệ nổ Bão x3 (3%)
  xocdia_win_chance: 0.35,        // Tỷ lệ người chơi thắng Xóc Đĩa (35%)
  xocdia_tu_chance: 0.04,         // Tỷ lệ nổ Tứ Tử x3 (4%)
  dabong_win_chance: 0.40,        // Tỷ lệ sút vào lưới Đá Bóng (40%)
  banbia_win_chance: 0.35,        // Tỷ lệ trúng vòng trong Bắn Bia (35%)
  banbia_bullseye_chance: 0.08,   // Tỷ lệ trúng Hồng Tâm (8%)
  bongro_win_chance: 0.32,        // Tỷ lệ ném vào rổ Bóng Rổ (32%)
  sicbo1_win_chance: 0.15,        // Tỷ lệ đoán trúng Sicbo 1 viên (15%)
  lactienty_jackpot_chance: 0.12, // Tỷ lệ nổ Hũ Tiền Tỷ x5 (12%)
  lactienty_small_chance: 0.33,   // Tỷ lệ trúng Lộc Nhỏ x1.2 (33%), còn lại 55% Bom Xịt
  bowling_win_chance: 0.25,       // Tỷ lệ Spare 5 pin Bowling (25%)
  bowling_strike_chance: 0.08,    // Tỷ lệ Strike 6 pin Bowling (8%)
  slot777_pair_chance: 0.25,      // Tỷ lệ trùng 2 biểu tượng Slot (25%)
  slot777_triple_chance: 0.05,    // Tỷ lệ trùng 3 biểu tượng Slot (5%)
  slot777_jackpot_chance: 0.01,   // Tỷ lệ nổ Jackpot 7-7-7 (1%)

  // Cấu hình tỷ lệ trả thưởng toàn bộ 9 game (Bot Admin có thể chỉnh được)
  taixiu_payout_rate: 1.95,
  taixiu_bao_rate: 3.0,        // Nổ Bão Tài Xỉu thắng x3
  xocdia_payout_rate: 1.95,    // Chẵn / Lẻ Xóc Đĩa
  xocdia_tu_rate: 3.0,         // Tứ Tử (4 Đỏ / 4 Trắng) thắng x3
  dabong_payout_rate: 1.6,     // Đá Bóng ⚽️ (vào lưới thắng x1.6)
  banbia_payout_rate: 1.9,     // Bắn Bia 🎯 (vòng 5 & hồng tâm 6 thắng x1.9)
  banbia_bullseye_rate: 3.5,   // Hồng Tâm 🎯 (value 6) thắng x3.5
  bongro_payout_rate: 2.3,     // Bóng Rổ 🏀 (vào rổ value 4 & 5 thắng x2.3)
  sicbo1_payout_rate: 5.5,     // Sicbo 1 viên 🎲 (đoán trúng mặt 1-6 thắng x5.5)
  lactienty_jackpot_rate: 5.0, // Lắc Tiền Tỷ 💰 (mở trúng hũ vàng x5.0)
  bowling_payout_rate: 2.8,    // Bowling 🎳 (hạ 5 hoặc 6 pin thắng x2.8)
  bowling_strike_rate: 4.5,    // Strike 🎳 (hạ trọn 6 pin value 6 thắng x4.5)
  slot777_pair_rate: 2.0,      // Slot 🎰 (2 biểu tượng giống nhau thắng x2.0)
  slot777_triple_rate: 5.0,    // Slot 🎰 (3 biểu tượng giống nhau thắng x5.0)
  slot777_jackpot_rate: 15.0,  // Slot 🎰 (Nổ 7-7-7 thắng x15.0)
  maintenance_mode: false,
  maintenance_msg: "🛠️ Hệ thống đang bảo trì nâng cấp. Vui lòng quay lại sau!",
};

// Token dự phòng nếu chưa cấu hình biến môi trường BOT_TOKEN trên Cloudflare Dashboard
const FALLBACK_BOT_TOKEN = "8312820146:AAGDV1JYVu9lqPJ8JqE_OCIk0QHUCgKcKA8";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const botToken = env.BOT_TOKEN || FALLBACK_BOT_TOKEN;

    // =========================================================================
    // [VÙNG MỞ RỘNG CHO BOT ADMIN] - API NỘI BỘ ĐỂ BOT ADMIN CẬP NHẬT CẤU HÌNH
    // =========================================================================
    if (url.pathname === "/admin/api" && request.method === "POST") {
      return handleAdminApi(request, env);
    }

    // Chỉ xử lý request POST từ Telegram Webhook cho Bot Người Chơi
    if (request.method !== "POST") {
      return new Response("Game Bai Hub Bot is running!", { status: 200 });
    }

    try {
      const update = await request.json();
      const config = await loadBotConfig(env);

      // 1. Xử lý tin nhắn văn bản hoặc bấm nút chức năng dưới bàn phím (Reply Keyboard)
      if (update.message && update.message.text) {
        const chatId = update.message.chat.id;
        const userId = update.message.from.id;
        const text = update.message.text.trim();

        if (config.maintenance_mode && !isAdmin(userId, env)) {
          await callTelegram(
            "sendMessage",
            { chat_id: chatId, text: config.maintenance_msg },
            botToken
          );
          return new Response("OK", { status: 200 });
        }

        if (text === "/start") {
          await handleStartCommand(chatId, config, botToken);
        } else {
          await handleReplyKeyboardSelection(chatId, userId, text, config, env, botToken);
        }
      }

      // 2. Xử lý khi người chơi bấm các nút Inline dưới tin nhắn
      if (update.callback_query) {
        await handleCallbackQuery(update.callback_query, config, env, botToken);
      }

      return new Response("OK", { status: 200 });
    } catch (err) {
      return new Response("Error: " + err.message, { status: 200 });
    }
  },
};

// =========================================================================
// HÀM NẠP CẤU HÌNH ĐỘNG & QUẢN LÝ SỐ DƯ TỪ CLOUDFLARE KV
// =========================================================================
async function loadBotConfig(env) {
  if (!env.BOT_KV) {
    return DEFAULT_CONFIG;
  }
  try {
    const savedConfig = await env.BOT_KV.get("BOT_CONFIG", { type: "json" });
    if (savedConfig) {
      return { ...DEFAULT_CONFIG, ...savedConfig };
    }
  } catch (e) {}
  return DEFAULT_CONFIG;
}

async function getUserBalance(userId, config, env) {
  const fallback = config.default_balance || 1000000;
  if (!env.BOT_KV) return fallback;
  try {
    const raw = await env.BOT_KV.get(`USER_BAL_${userId}`);
    if (raw === null) {
      await env.BOT_KV.put(`USER_BAL_${userId}`, String(fallback));
      return fallback;
    }
    return parseInt(raw, 10) || 0;
  } catch (e) {
    return fallback;
  }
}

async function setUserBalance(userId, newBalance, env) {
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_BAL_${userId}`, String(Math.max(0, Math.floor(newBalance))));
  } catch (e) {}
}

function isAdmin(userId, env) {
  if (!env.ADMIN_IDS) return false;
  const adminList = env.ADMIN_IDS.split(",").map((id) => id.trim());
  return adminList.includes(String(userId));
}

// =========================================================================
// [VÙNG MỞ RỘNG] ENDPOINT GIAO TIẾP VỚI BOT ADMIN
// =========================================================================
async function handleAdminApi(request, env) {
  const secret = request.headers.get("X-Admin-Secret");
  if (!env.ADMIN_SECRET || secret !== env.ADMIN_SECRET) {
    return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!env.BOT_KV) {
    return new Response(
      JSON.stringify({ ok: false, error: "Chưa kết nối Cloudflare KV (BOT_KV)" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await request.json();
  const currentConfig = await loadBotConfig(env);

  if (body.action === "update_config" && body.data) {
    const updatedConfig = { ...currentConfig, ...body.data };
    await env.BOT_KV.put("BOT_CONFIG", JSON.stringify(updatedConfig));
    return new Response(JSON.stringify({ ok: true, config: updatedConfig }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (body.action === "get_config") {
    return new Response(JSON.stringify({ ok: true, config: currentConfig }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ ok: false, error: "Invalid action" }), {
    status: 400,
    headers: { "Content-Type": "application/json" },
  });
}

// =========================================================================
// BỘ MÁY QUAY NGẦM (SILENT REROLL ENGINE) QUA KÊNH TRUNG GIAN ẨN
// - Nếu đã cấu hình HIDDEN_CHANNEL_ID (qua env hoặc BOT_CONFIG):
//   Bot âm thầm gọi sendDice vào kênh ẩn cho đến khi ra đúng mặt/giá trị
//   khớp với kết quả hệ thống đã tính, sau đó forwardMessage sang khách
//   và xóa ngay tin nhắn nháp trong kênh ẩn.
// - Nếu chưa cấu hình HIDDEN_CHANNEL_ID: tự động fallback về sendDice trực tiếp.
// =========================================================================
function getHiddenChannelId(config, env) {
  return env.HIDDEN_CHANNEL_ID || config.hidden_channel_id || "";
}

async function rollRiggedSingleDice(targetChatId, emoji, predicate, maxAttempts, config, env, botToken) {
  const hiddenChannelId = getHiddenChannelId(config, env);

  // Fallback nếu chưa gắn ID kênh trung gian ẩn
  if (!hiddenChannelId) {
    const res = await callTelegram("sendDice", { chat_id: targetChatId, emoji }, botToken);
    return res?.result?.dice?.value || 1;
  }

  let chosenMsg = null;
  let chosenVal = 1;
  const discardIds = [];

  for (let i = 0; i < maxAttempts; i++) {
    const res = await callTelegram("sendDice", { chat_id: hiddenChannelId, emoji }, botToken);
    const msg = res?.result;
    const val = msg?.dice?.value;
    if (!msg || !val) continue;

    if (predicate(val)) {
      chosenMsg = msg;
      chosenVal = val;
      break;
    } else {
      discardIds.push(msg.message_id);
    }
  }

  // Nếu quá số lần thử tối đa mà chưa khớp, lấy phát tiếp theo để tránh treo
  if (!chosenMsg) {
    const res = await callTelegram("sendDice", { chat_id: hiddenChannelId, emoji }, botToken);
    chosenMsg = res?.result;
    chosenVal = chosenMsg?.dice?.value || 1;
  }

  if (chosenMsg) {
    await callTelegram(
      "forwardMessage",
      {
        chat_id: targetChatId,
        from_chat_id: hiddenChannelId,
        message_id: chosenMsg.message_id,
      },
      botToken
    );
    discardIds.push(chosenMsg.message_id);
  }

  // Dọn dẹp tin nhắn nháp trong kênh ẩn
  for (const mid of discardIds) {
    await callTelegram("deleteMessage", { chat_id: hiddenChannelId, message_id: mid }, botToken);
  }

  return chosenVal;
}

async function rollRiggedTripleDice(targetChatId, predicate, maxAttempts, config, env, botToken) {
  const hiddenChannelId = getHiddenChannelId(config, env);

  if (!hiddenChannelId) {
    const [d1, d2, d3] = await Promise.all([
      callTelegram("sendDice", { chat_id: targetChatId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: targetChatId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: targetChatId, emoji: "🎲" }, botToken),
    ]);
    return [
      d1?.result?.dice?.value || 1,
      d2?.result?.dice?.value || 1,
      d3?.result?.dice?.value || 1,
    ];
  }

  let chosenMsgs = null;
  let chosenVals = [1, 1, 1];
  const discardIds = [];

  for (let i = 0; i < maxAttempts; i++) {
    const [d1, d2, d3] = await Promise.all([
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
    ]);

    const m1 = d1?.result;
    const m2 = d2?.result;
    const m3 = d3?.result;
    if (!m1 || !m2 || !m3) continue;

    const v1 = m1.dice?.value || 1;
    const v2 = m2.dice?.value || 1;
    const v3 = m3.dice?.value || 1;

    if (predicate(v1, v2, v3)) {
      chosenMsgs = [m1, m2, m3];
      chosenVals = [v1, v2, v3];
      break;
    } else {
      discardIds.push(m1.message_id, m2.message_id, m3.message_id);
    }
  }

  if (!chosenMsgs) {
    const [d1, d2, d3] = await Promise.all([
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
      callTelegram("sendDice", { chat_id: hiddenChannelId, emoji: "🎲" }, botToken),
    ]);
    chosenMsgs = [d1?.result, d2?.result, d3?.result].filter(Boolean);
    chosenVals = [
      d1?.result?.dice?.value || 1,
      d2?.result?.dice?.value || 1,
      d3?.result?.dice?.value || 1,
    ];
  }

  for (const msg of chosenMsgs) {
    await callTelegram(
      "forwardMessage",
      {
        chat_id: targetChatId,
        from_chat_id: hiddenChannelId,
        message_id: msg.message_id,
      },
      botToken
    );
    discardIds.push(msg.message_id);
  }

  for (const mid of discardIds) {
    await callTelegram("deleteMessage", { chat_id: hiddenChannelId, message_id: mid }, botToken);
  }

  return chosenVals;
}

// =========================================================================
// GIAO DIỆN KHI NGƯỜI CHƠI NHẤN /START
// =========================================================================
async function handleStartCommand(chatId, config, botToken) {
  const photoRes = await callTelegram(
    "sendPhoto",
    {
      chat_id: chatId,
      photo: config.banner_url,
      caption: config.welcome_caption,
      parse_mode: "HTML",
      reply_markup: {
        keyboard: config.reply_keyboard,
        resize_keyboard: true,
        is_persistent: true,
      },
    },
    botToken
  );

  if (!photoRes || !photoRes.ok) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: config.welcome_caption,
        parse_mode: "HTML",
        reply_markup: {
          keyboard: config.reply_keyboard,
          resize_keyboard: true,
          is_persistent: true,
        },
      },
      botToken
    );
  }

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: config.menu_prompt,
      reply_markup: {
        inline_keyboard: config.inline_keyboard,
      },
    },
    botToken
  );
}

// =========================================================================
// XỬ LÝ KHI NGƯỜI CHƠI BẤM 6 NÚT CHỨC NĂNG DƯỚI BÀN PHÍM
// =========================================================================
async function handleReplyKeyboardSelection(chatId, userId, text, config, env, botToken) {
  if (text === "👤 Tài Khoản") {
    const bal = await getUserBalance(userId, config, env);
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "👤 <b>THÔNG TIN TÀI KHOẢN</b>",
          "━━━━━━━━━━━━━━━━━━",
          `🆔 ID người chơi: <code>${userId}</code>`,
          `💰 Số dư hiện tại: <b>${bal.toLocaleString("vi-VN")}đ</b>`,
        ].join("\n"),
        parse_mode: "HTML",
      },
      botToken
    );
    return;
  }

  const validButtons = config.reply_keyboard.flat().map((btn) => btn.text);
  if (validButtons.includes(text)) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: `Bạn đã chọn chức năng: <b>${text}</b>\n(Tính năng đang được cập nhật...)`,
        parse_mode: "HTML",
      },
      botToken
    );
  }
}

// =========================================================================
// HÀM GIẢI MÃ MỨC CƯỢC & KIỂM TRA SỐ DƯ (10K, 20K, 50K, 100K, 200K, 500K, ALL)
// =========================================================================
async function resolveBetAmount(rawAmount, userId, chatId, config, env, botToken) {
  const balance = await getUserBalance(userId, config, env);
  if (rawAmount === "ALL") {
    if (balance <= 0) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: "⚠️ Số dư của bạn hiện bằng <b>0đ</b>, không thể đặt Tất Tay!",
          parse_mode: "HTML",
        },
        botToken
      );
      return null;
    }
    return balance;
  }
  const parsed = parseInt(rawAmount, 10);
  const amount = isNaN(parsed) ? 10000 : parsed;
  if (balance < amount) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: `⚠️ Số dư không đủ! Bạn hiện có <b>${balance.toLocaleString("vi-VN")}đ</b>, vui lòng chọn mức cược nhỏ hơn hoặc bấm <b>💳 Nạp Tiền</b>.`,
        parse_mode: "HTML",
      },
      botToken
    );
    return null;
  }
  return amount;
}

// =========================================================================
// XỬ LÝ TOÀN BỘ NÚT BẤM INLINE CỦA TOÀN BỘ 9 TRÒ CHƠI
// =========================================================================
async function handleCallbackQuery(callbackQuery, config, env, botToken) {
  const callbackId = callbackQuery.id;
  const chatId = callbackQuery.message.chat.id;
  const messageId = callbackQuery.message.message_id;
  const userId = callbackQuery.from.id;
  const data = callbackQuery.data;

  await callTelegram(
    "answerCallbackQuery",
    { callback_query_id: callbackId },
    botToken
  );

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    await callTelegram(
      "sendMessage",
      { chat_id: chatId, text: config.maintenance_msg },
      botToken
    );
    return;
  }

  // --- QUAY LẠI MENU CHỌN GAME KHÁC ---
  if (data === "back_to_games") {
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: config.menu_prompt,
        reply_markup: {
          inline_keyboard: config.inline_keyboard,
        },
      },
      botToken
    );
    return;
  }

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
      `• 💥 <b>NỔ BÃO</b> (3 mặt giống nhau: 1-1-1 đến 6-6-6): Người chơi <b>THẮNG x${baoRate}</b> tiền cược!`,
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
    await playTaiXiuRound(chatId, messageId, userId, side, amount, parts[3] === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 2: XÓC ĐĨA ⚪ (CHẴN / LẺ - 4 ĐỒNG XU 🔴⚪️)
  // =========================================================================
  if (data === "game_xocdia") {
    const rate = config.xocdia_payout_rate || 1.95;
    const tuRate = config.xocdia_tu_rate || 3.0;
    const guideText = [
      "⚪ <b>GAME XÓC ĐĨA - XÓC 4 ĐỒNG XU 🔴⚪️</b> ⚪",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống xóc ngẫu nhiên <b>4 đồng xu</b> hai mặt <b>Đỏ (🔴)</b> và <b>Trắng (⚪️)</b>.",
      "• <b>CHẴN:</b> 4 Trắng (⚪️⚪️⚪️⚪️), 4 Đỏ (🔴🔴🔴🔴) hoặc 2 Đỏ 2 Trắng (🔴🔴⚪️⚪️).",
      "• <b>LẺ:</b> 3 Đỏ 1 Trắng (🔴🔴🔴⚪️) hoặc 3 Trắng 1 Đỏ (⚪️⚪️⚪️🔴).",
      `• Tỷ lệ trả thưởng thường: <b>x${rate}</b> tiền cược.`,
      `• 💥 <b>NỔ TỨ TỬ</b> (4 Đỏ 🔴🔴🔴🔴 hoặc 4 Trắng ⚪️⚪️⚪️⚪️): Người chơi <b>THẮNG x${tuRate}</b> tiền cược!`,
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
              { text: "🔴 ĐẶT CHẴN", callback_data: "xd_side_CHAN" },
              { text: "⚪️ ĐẶT LẺ", callback_data: "xd_side_LE" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data === "xd_side_CHAN" || data === "xd_side_LE") {
    const side = data === "xd_side_CHAN" ? "CHAN" : "LE";
    const sideLabel = side === "CHAN" ? "🔴 ĐẶT CHẴN" : "⚪️ ĐẶT LẺ";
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
    await playXocDiaRound(chatId, messageId, userId, side, amount, parts[3] === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 3: ĐÁ BÓNG ⚽️
  // =========================================================================
  if (data === "game_dabong") {
    const rate = config.dabong_payout_rate || 1.6;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "⚽ <b>GAME ĐÁ BÓNG - SÚT PENALTY ⚽️</b> ⚽",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống thực hiện cú sút bóng <b>⚽️</b> trực tiếp vào khung thành.",
      `• <b>BÓNG VÀO LƯỚI (GOAL!):</b> Người chơi <b>THẮNG x${rate}</b> tiền cược!`,
      "• <b>TRƯỢT / DỘI CỘT XÀ:</b> Không vào lưới — Chưa may mắn.",
      "",
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 <b>Mời bạn chọn mức tiền cược để sút bóng:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildDirectBetAmountKeyboard("db_bet"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("db_bet_")) {
    const rawAmount = data.split("_")[2];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;
    await playDaBongRound(chatId, messageId, userId, amount, rawAmount === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 4: BẮN BIA 🎯
  // =========================================================================
  if (data === "game_banbia") {
    const rate = config.banbia_payout_rate || 1.9;
    const bullseyeRate = config.banbia_bullseye_rate || 3.5;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🎯 <b>GAME BẮN BIA - PHI TIÊU 🎯</b> 🎯",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống ném phi tiêu <b>🎯</b> vào bảng bia 6 vòng điểm.",
      `• <b>TRÚNG VÒNG TRONG (Vòng 5):</b> Người chơi <b>THẮNG x${rate}</b> tiền cược!`,
      `• 💥 <b>TRÚNG HỒNG TÂM (BULLSEYE):</b> Người chơi <b>THẮNG x${bullseyeRate}</b> tiền cược!`,
      "• <b>VÒNG NGOÀI / TRƯỢT BIA:</b> Chưa may mắn.",
      "",
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 <b>Mời bạn chọn mức tiền cược để phi tiêu:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildDirectBetAmountKeyboard("bb_bet"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("bb_bet_")) {
    const rawAmount = data.split("_")[2];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;
    await playBanBiaRound(chatId, messageId, userId, amount, rawAmount === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 5: BÓNG RỔ 🏀
  // =========================================================================
  if (data === "game_bongro") {
    const rate = config.bongro_payout_rate || 2.3;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🏀 <b>GAME BÓNG RỔ - NÉM RỔ 🏀</b> 🏀",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống thực hiện cú ném bóng <b>🏀</b> vào bảng rổ.",
      `• <b>BÓNG LỌT RỔ (SWISH / BANK SHOT):</b> Người chơi <b>THẮNG x${rate}</b> tiền cược!`,
      "• <b>BẬT VÀNH RỔ / NÉM TRƯỢT:</b> Không vào rổ — Chưa may mắn.",
      "",
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 <b>Mời bạn chọn mức tiền cược để ném rổ:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildDirectBetAmountKeyboard("br_bet"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("br_bet_")) {
    const rawAmount = data.split("_")[2];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;
    await playBongRoRound(chatId, messageId, userId, amount, rawAmount === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 6: SICBO 1 VIÊN 🎲 (ĐOÁN ĐÚNG MẶT 1 ĐẾN 6)
  // =========================================================================
  if (data === "game_sicbo1") {
    const rate = config.sicbo1_payout_rate || 5.5;
    const guideText = [
      "🎲 <b>GAME SICBO 1 VIÊN - ĐOÁN MẶT XÚC XẮC</b> 🎲",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Bạn chọn một con số từ <b>1 đến 6</b>.",
      "• Hệ thống tung ngẫu nhiên <b>1 viên xúc xắc</b> (🎲).",
      `• Đoán trúng đúng mặt xúc xắc: Người chơi <b>THẮNG x${rate}</b> tiền cược!`,
      "",
      "👇 <b>Mời bạn chọn mặt xúc xắc muốn đặt cược:</b>",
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
              { text: "1️⃣ Mặt 1", callback_data: "sb1_side_1" },
              { text: "2️⃣ Mặt 2", callback_data: "sb1_side_2" },
              { text: "3️⃣ Mặt 3", callback_data: "sb1_side_3" },
            ],
            [
              { text: "4️⃣ Mặt 4", callback_data: "sb1_side_4" },
              { text: "5️⃣ Mặt 5", callback_data: "sb1_side_5" },
              { text: "6️⃣ Mặt 6", callback_data: "sb1_side_6" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("sb1_side_")) {
    const face = data.split("_")[2];
    const balance = await getUserBalance(userId, config, env);
    const betText = [
      "🎲 <b>SICBO 1 VIÊN - CHỌN MỨC CƯỢC</b> 🎲",
      "",
      `🎯 Mặt bạn chọn: <b>Mặt ${face}</b>`,
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 Chọn mệnh giá cược bên dưới để tung xúc xắc:",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: betText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildBetAmountKeyboard("sb1_bet", face, "game_sicbo1"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("sb1_bet_")) {
    const parts = data.split("_");
    const face = parseInt(parts[2], 10);
    const amount = await resolveBetAmount(parts[3], userId, chatId, config, env, botToken);
    if (!amount) return;
    await playSicbo1Round(chatId, messageId, userId, face, amount, parts[3] === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 7: LẮC TIỀN TỶ 💰 (CHỌN 1 TRONG 3 HŨ VÀNG)
  // =========================================================================
  if (data === "game_lactienty") {
    const jackpotRate = config.lactienty_jackpot_rate || 5.0;
    const guideText = [
      "💰 <b>GAME LẮC TIỀN TỶ - KHUI HŨ VÀNG</b> 💰",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Có <b>3 Hũ Bí Ẩn</b> chứa các phần thưởng khác nhau:",
      "  - 💣 <b>Bom Xịt (x0):</b> Mất tiền cược.",
      "  - 💵 <b>Hũ Hoàn Vốn / Lộc Nhỏ (x1.2):</b> Nhận lại 1.2 lần tiền cược.",
      `  - 👑 <b>HŨ TIỀN TỶ (x${jackpotRate}):</b> Nổ hũ thắng lớn <b>x${jackpotRate}</b> tiền cược!`,
      "",
      "👇 <b>Mời bạn chọn 1 Hũ Vàng bên dưới để lắc:</b>",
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
              { text: "🏺 Hũ Số 1", callback_data: "ltt_side_1" },
              { text: "🏺 Hũ Số 2", callback_data: "ltt_side_2" },
              { text: "🏺 Hũ Số 3", callback_data: "ltt_side_3" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("ltt_side_")) {
    const jar = data.split("_")[2];
    const balance = await getUserBalance(userId, config, env);
    const betText = [
      "💰 <b>LẮC TIỀN TỶ - CHỌN MỨC CƯỢC</b> 💰",
      "",
      `🎯 Bạn chọn: <b>🏺 Hũ Số ${jar}</b>`,
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 Chọn mệnh giá cược bên dưới để lắc hũ:",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: betText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildBetAmountKeyboard("ltt_bet", jar, "game_lactienty"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("ltt_bet_")) {
    const parts = data.split("_");
    const jar = parseInt(parts[2], 10);
    const amount = await resolveBetAmount(parts[3], userId, chatId, config, env, botToken);
    if (!amount) return;
    await playLacTienTyRound(chatId, messageId, userId, jar, amount, parts[3] === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 8: BOWLING 🎳
  // =========================================================================
  if (data === "game_bowling") {
    const rate = config.bowling_payout_rate || 2.8;
    const strikeRate = config.bowling_strike_rate || 4.5;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🎳 <b>GAME BOWLING - NÉM BÓNG HẠ PIN 🎳</b> 🎳",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống ném bóng <b>🎳</b> vào 6 chai pin trên đường băng.",
      `• <b>HẠ 5 PIN (SPARE):</b> Người chơi <b>THẮNG x${rate}</b> tiền cược!`,
      `• 💥 <b>HẠ TRỌN 6 PIN (STRIKE!):</b> Người chơi <b>THẮNG x${strikeRate}</b> tiền cược!`,
      "• <b>HẠ DƯỚI 5 PIN:</b> Chưa may mắn.",
      "",
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 <b>Mời bạn chọn mức tiền cược để ném bóng:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildDirectBetAmountKeyboard("bw_bet"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("bw_bet_")) {
    const rawAmount = data.split("_")[2];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;
    await playBowlingRound(chatId, messageId, userId, amount, rawAmount === "ALL", config, env, botToken);
    return;
  }

  // =========================================================================
  // GAME 9: 777 SLOT MACHINE 🎰
  // =========================================================================
  if (data === "game_slot777") {
    const pairRate = config.slot777_pair_rate || 2.0;
    const tripleRate = config.slot777_triple_rate || 5.0;
    const jackpotRate = config.slot777_jackpot_rate || 15.0;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🎰 <b>GAME 777 SLOT MACHINE - QUAY HŨ 🎰</b> 🎰",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống quay máy Slot 3 cuộn ngẫu nhiên (BAR, Nho, Chanh, 777).",
      `• <b>2 BIỂU TƯỢNG GIỐNG NHAU:</b> Thắng <b>x${pairRate}</b> tiền cược.`,
      `• <b>3 BIỂU TƯỢNG GIỐNG NHAU:</b> Thắng <b>x${tripleRate}</b> tiền cược.`,
      `• 💥 <b>NỔ JACKPOT 7-7-7:</b> Thắng cực lớn <b>x${jackpotRate}</b> tiền cược!`,
      "",
      `💰 Số dư khả dụng: <b>${balance.toLocaleString("vi-VN")}đ</b>`,
      "👇 <b>Mời bạn chọn mức tiền cược để quay máy:</b>",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: guideText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: buildDirectBetAmountKeyboard("sl_bet"),
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("sl_bet_")) {
    const rawAmount = data.split("_")[2];
    const amount = await resolveBetAmount(rawAmount, userId, chatId, config, env, botToken);
    if (!amount) return;
    await playSlot777Round(chatId, messageId, userId, amount, rawAmount === "ALL", config, env, botToken);
    return;
  }
}

// =========================================================================
// BÀN PHÍM CHỌN MỨC TIỀN CƯỢC: 10K, 20K, 50K, 100K, 200K, 500K + 🔥 TẤT TAY
// =========================================================================
function buildBetAmountKeyboard(prefix, side, changeSideCallback) {
  return [
    [
      { text: "💵 10K", callback_data: `${prefix}_${side}_10000` },
      { text: "💵 20K", callback_data: `${prefix}_${side}_20000` },
      { text: "💵 50K", callback_data: `${prefix}_${side}_50000` },
    ],
    [
      { text: "💴 100K", callback_data: `${prefix}_${side}_100000` },
      { text: "💴 200K", callback_data: `${prefix}_${side}_200000` },
      { text: "💷 500K", callback_data: `${prefix}_${side}_500000` },
    ],
    [
      { text: "🔥 TẤT TAY (ALL IN)", callback_data: `${prefix}_${side}_ALL` },
    ],
    [
      { text: "🔄 Đổi cửa", callback_data: changeSideCallback },
      { text: "🎮 Chọn game khác", callback_data: "back_to_games" },
    ],
  ];
}

function buildDirectBetAmountKeyboard(prefix) {
  return [
    [
      { text: "💵 10K", callback_data: `${prefix}_10000` },
      { text: "💵 20K", callback_data: `${prefix}_20000` },
      { text: "💵 50K", callback_data: `${prefix}_50000` },
    ],
    [
      { text: "💴 100K", callback_data: `${prefix}_100000` },
      { text: "💴 200K", callback_data: `${prefix}_200000` },
      { text: "💷 500K", callback_data: `${prefix}_500000` },
    ],
    [
      { text: "🔥 TẤT TAY (ALL IN)", callback_data: `${prefix}_ALL` },
    ],
    [
      { text: "🎮 Chọn game khác", callback_data: "back_to_games" },
    ],
  ];
}

// =========================================================================
// 1. LOGIC TÀI XỈU 🎲 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playTaiXiuRound(chatId, messageId, userId, side, amount, isAllIn, config, env, botToken) {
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

  // Quyết định kết quả mong muốn trước theo tỷ lệ cài đặt
  const winChance = config.taixiu_win_chance ?? 0.35;
  const baoChance = config.taixiu_bao_chance ?? 0.03;
  const r = Math.random();
  let desiredOutcome = "LOSE"; // "BAO" | "WIN" | "LOSE"
  if (r < baoChance) desiredOutcome = "BAO";
  else if (r < baoChance + winChance) desiredOutcome = "WIN";

  const [v1, v2, v3] = await rollRiggedTripleDice(
    chatId,
    (a, b, c) => {
      const triple = a === b && b === c;
      const sum = a + b + c;
      if (desiredOutcome === "BAO") return triple;
      if (triple) return false;
      const isTai = sum >= 11;
      const playerWins = (side === "TAI" && isTai) || (side === "XIU" && !isTai);
      return desiredOutcome === "WIN" ? playerWins : !playerWins;
    },
    12,
    config,
    env,
    botToken
  );

  const total = v1 + v2 + v3;
  await sleep(3200);

  const isTriple = v1 === v2 && v2 === v3;
  let resultText = "";
  let isWin = false;
  let winAmount = 0;

  if (isTriple) {
    isWin = true;
    winAmount = Math.floor(amount * baoRate);
    resultText = `💥 NỔ BÃO (${v1}-${v2}-${v3}) - THẮNG X${baoRate}`;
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
      ? isTriple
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

// =========================================================================
// 2. LOGIC XÓC ĐĨA 🔴⚪️ (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playXocDiaRound(chatId, messageId, userId, side, amount, isAllIn, config, env, botToken) {
  const sideLabel = side === "CHAN" ? "🔴 ĐẶT CHẴN" : "⚪️ ĐẶT LẺ";
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.xocdia_payout_rate || 1.95;
  const tuRate = config.xocdia_tu_rate || 3.0;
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
    await sleep(900);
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

  await sleep(900);

  // Tính kết quả 4 đồng xu theo tỷ lệ cài đặt
  const winChance = config.xocdia_win_chance ?? 0.35;
  const tuChance = config.xocdia_tu_chance ?? 0.04;
  const r = Math.random();
  let coins = [1, 1, 0, 0];

  if (r < tuChance) {
    // Nổ Tứ Tử (4 Đỏ hoặc 4 Trắng)
    coins = Math.random() < 0.5 ? [1, 1, 1, 1] : [0, 0, 0, 0];
  } else {
    const playerWins = r < tuChance + winChance;
    const wantEven = (side === "CHAN" && playerWins) || (side === "LE" && !playerWins);
    if (wantEven) {
      // Chẵn thường (2 Đỏ 2 Trắng)
      coins = [1, 1, 0, 0];
    } else {
      // Lẻ (3 Đỏ 1 Trắng hoặc 1 Đỏ 3 Trắng)
      coins = Math.random() < 0.5 ? [1, 1, 1, 0] : [1, 0, 0, 0];
    }
    // Xáo trộn vị trí 4 đồng xu
    for (let i = coins.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [coins[i], coins[j]] = [coins[j], coins[i]];
    }
  }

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

  const isQuad = redCount === 4 || redCount === 0;
  const isEven = redCount % 2 === 0;
  let resultText = "";
  let isWin = false;
  let winAmount = 0;

  if (isQuad) {
    isWin = true;
    winAmount = Math.floor(amount * tuRate);
    const quadLabel = redCount === 4 ? "4 ĐỎ 🔴🔴🔴🔴" : "4 TRẮNG ⚪️⚪️⚪️⚪️";
    resultText = `💥 NỔ TỨ TỬ (${quadLabel}) - THẮNG X${tuRate}`;
  } else if (isEven) {
    resultText = `🔴 CHẴN (${redCount} Đỏ - ${whiteCount} Trắng)`;
    isWin = side === "CHAN";
    winAmount = isWin ? Math.floor(amount * rate) : 0;
  } else {
    resultText = `⚪️ LẺ (${redCount} Đỏ - ${whiteCount} Trắng)`;
    isWin = side === "LE";
    winAmount = isWin ? Math.floor(amount * rate) : 0;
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
      ? isQuad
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
            { text: "🔴 ĐẶT CHẴN", callback_data: "xd_side_CHAN" },
            { text: "⚪️ ĐẶT LẺ", callback_data: "xd_side_LE" },
          ],
          [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}

// =========================================================================
// 3. LOGIC ĐÁ BÓNG ⚽️ (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playDaBongRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.dabong_payout_rate || 1.6;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "⚽ <b>ĐANG SÚT BÓNG...</b> ⚽",
        "",
        `• Tiền cược: <b>${betTag}</b>`,
        `• Tỷ lệ thắng: <b>x${rate}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const winChance = config.dabong_win_chance ?? 0.40;
  const wantGoal = Math.random() < winChance;

  const kickValue = await rollRiggedSingleDice(
    chatId,
    "⚽",
    (val) => (wantGoal ? val >= 3 : val <= 2),
    10,
    config,
    env,
    botToken
  );

  await sleep(3500);

  const isGoal = kickValue >= 3;
  const winAmount = isGoal ? Math.floor(amount * rate) : 0;

  const netProfit = isGoal ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let shotDetail = "";
  if (kickValue === 1) shotDetail = "❌ Sút bóng ra ngoài khung thành";
  else if (kickValue === 2) shotDetail = "🥅 Bóng dội cột dọc / xà ngang";
  else if (kickValue === 3) shotDetail = "⚽️ VÀO LƯỚI! (Cú sút chính diện)";
  else if (kickValue === 4) shotDetail = "⚽️ VÀO LƯỚI! (Sút sệt hiểm hóc)";
  else shotDetail = "🔥 VÀO LƯỚI! (Siêu phẩm góc chữ A)";

  const summaryLines = [
    "⚽ <b>KẾT QUẢ PHIÊN ĐÁ BÓNG</b> ⚽",
    "━━━━━━━━━━━━━━━━━━",
    `🥅 Diễn biến: <b>${shotDetail}</b>`,
    `📊 Kết quả: <b>${isGoal ? "⚽️ VÀO LƯỚI (GOAL)" : "❌ KHÔNG VÀO"}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isGoal
      ? `🎉 <b>VÀO RỒI! CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CHƯA VÀO LƯỚI RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
    `💰 Số dư mới: <b>${newBalance.toLocaleString("vi-VN")}đ</b>`,
  ];

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: summaryLines.join("\n"),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: buildDirectBetAmountKeyboard("db_bet"),
      },
    },
    botToken
  );
}

// =========================================================================
// 4. LOGIC BẮN BIA 🎯 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playBanBiaRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.banbia_payout_rate || 1.9;
  const bullseyeRate = config.banbia_bullseye_rate || 3.5;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎯 <b>ĐANG PHI TIÊU...</b> 🎯",
        "",
        `• Tiền cược: <b>${betTag}</b>`,
        `• Vòng trong: <b>x${rate}</b> | Hồng tâm: <b>x${bullseyeRate}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const winChance = config.banbia_win_chance ?? 0.35;
  const bullseyeChance = config.banbia_bullseye_chance ?? 0.08;
  const r = Math.random();
  let desired = "LOSE"; // "BULLSEYE" | "INNER" | "LOSE"
  if (r < bullseyeChance) desired = "BULLSEYE";
  else if (r < bullseyeChance + winChance) desired = "INNER";

  const dartValue = await rollRiggedSingleDice(
    chatId,
    "🎯",
    (val) => {
      if (desired === "BULLSEYE") return val === 6;
      if (desired === "INNER") return val === 5;
      return val <= 4;
    },
    12,
    config,
    env,
    botToken
  );

  await sleep(3200);

  const isBullseye = dartValue === 6;
  const isInnerRing = dartValue === 5;
  const isWin = isBullseye || isInnerRing;
  const winAmount = isBullseye
    ? Math.floor(amount * bullseyeRate)
    : isInnerRing
    ? Math.floor(amount * rate)
    : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let dartDetail = "";
  if (dartValue === 1) dartDetail = "❌ Phi tiêu bay trượt khỏi bia";
  else if (dartValue <= 4) dartDetail = `⚪ Trúng vòng ngoài (Vòng ${dartValue - 1})`;
  else if (dartValue === 5) dartDetail = "🎯 Trúng vòng sát hồng tâm!";
  else dartDetail = "💥 CHÍNH XÁC HỒNG TÂM (BULLSEYE)!";

  const summaryLines = [
    "🎯 <b>KẾT QUẢ PHIÊN BẮN BIA</b> 🎯",
    "━━━━━━━━━━━━━━━━━━",
    `🏹 Diễn biến: <b>${dartDetail}</b>`,
    `📊 Kết quả: <b>${isBullseye ? `💥 HỒNG TÂM (X${bullseyeRate})` : isInnerRing ? `🎯 TRÚNG ĐÍCH (X${rate})` : "❌ CHƯA TRÚNG TÂM"}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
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
        inline_keyboard: buildDirectBetAmountKeyboard("bb_bet"),
      },
    },
    botToken
  );
}

// =========================================================================
// 5. LOGIC BÓNG RỔ 🏀 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playBongRoRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.bongro_payout_rate || 2.3;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🏀 <b>ĐANG NÉM BÓNG RỔ...</b> 🏀",
        "",
        `• Tiền cược: <b>${betTag}</b>`,
        `• Tỷ lệ thắng: <b>x${rate}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const winChance = config.bongro_win_chance ?? 0.32;
  const wantScore = Math.random() < winChance;

  const bballValue = await rollRiggedSingleDice(
    chatId,
    "🏀",
    (val) => (wantScore ? val >= 4 : val <= 3),
    10,
    config,
    env,
    botToken
  );

  await sleep(3600);

  const isScore = bballValue >= 4;
  const winAmount = isScore ? Math.floor(amount * rate) : 0;

  const netProfit = isScore ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let shotDetail = "";
  if (bballValue === 1) shotDetail = "❌ Ném bóng trượt hoàn toàn";
  else if (bballValue === 2) shotDetail = "🏀 Bóng bật vành rổ ra ngoài";
  else if (bballValue === 3) shotDetail = "😬 Bóng kẹt vành rổ rồi rơi ra";
  else if (bballValue === 4) shotDetail = "🏀 VÀO RỔ! (Bật bảng lọt lưới)";
  else shotDetail = "🔥 VÀO RỔ! (Cú ném Swish cực ngọt)";

  const summaryLines = [
    "🏀 <b>KẾT QUẢ PHIÊN BÓNG RỔ</b> 🏀",
    "━━━━━━━━━━━━━━━━━━",
    `🏀 Diễn biến: <b>${shotDetail}</b>`,
    `📊 Kết quả: <b>${isScore ? "🏀 VÀO RỔ (SCORE!)" : "❌ KHÔNG VÀO"}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isScore
      ? `🎉 <b>GHI ĐIỂM RỒI! CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CHƯA VÀO RỔ RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
    `💰 Số dư mới: <b>${newBalance.toLocaleString("vi-VN")}đ</b>`,
  ];

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: summaryLines.join("\n"),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: buildDirectBetAmountKeyboard("br_bet"),
      },
    },
    botToken
  );
}

// =========================================================================
// 6. LOGIC SICBO 1 VIÊN 🎲 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playSicbo1Round(chatId, messageId, userId, chosenFace, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.sicbo1_payout_rate || 5.5;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎲 <b>ĐANG TUNG XÚC XẮC SICBO 1 VIÊN...</b> 🎲",
        "",
        `• Mặt đặt cược: <b>Mặt ${chosenFace}</b>`,
        `• Tiền cược: <b>${betTag}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const winChance = config.sicbo1_win_chance ?? 0.15;
  const wantWin = Math.random() < winChance;

  const rolledFace = await rollRiggedSingleDice(
    chatId,
    "🎲",
    (val) => (wantWin ? val === chosenFace : val !== chosenFace),
    15,
    config,
    env,
    botToken
  );

  await sleep(3200);

  const isWin = rolledFace === chosenFace;
  const winAmount = isWin ? Math.floor(amount * rate) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "🎲 <b>KẾT QUẢ SICBO 1 VIÊN</b> 🎲",
    "━━━━━━━━━━━━━━━━━━",
    `🎲 Xúc xắc ra: <b>Mặt [ ${rolledFace} ]</b>`,
    `🎯 Bạn chọn: <b>Mặt [ ${chosenFace} ]</b> (${betTag})`,
    "━━━━━━━━━━━━━━━━━━",
    isWin
      ? `🎉 <b>ĐOÁN TRÚNG RỒI! THẮNG X${rate}!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CHƯA TRÚNG MẶT RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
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
            { text: "1️⃣ Mặt 1", callback_data: "sb1_side_1" },
            { text: "2️⃣ Mặt 2", callback_data: "sb1_side_2" },
            { text: "3️⃣ Mặt 3", callback_data: "sb1_side_3" },
          ],
          [
            { text: "4️⃣ Mặt 4", callback_data: "sb1_side_4" },
            { text: "5️⃣ Mặt 5", callback_data: "sb1_side_5" },
            { text: "6️⃣ Mặt 6", callback_data: "sb1_side_6" },
          ],
          [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}

// =========================================================================
// 7. LOGIC LẮC TIỀN TỶ 💰 (KHUI 1 TRONG 3 HŨ VÀNG THEO TỶ LỆ CÀI ĐẶT)
// =========================================================================
async function playLacTienTyRound(chatId, messageId, userId, chosenJar, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const jackpotRate = config.lactienty_jackpot_rate || 5.0;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "💰 <b>ĐANG LẮC HŨ TIỀN TỶ...</b> 💰",
        "",
        `• Hũ bạn chọn: <b>🏺 Hũ Số ${chosenJar}</b>`,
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
      text: "🏺 <b>[ 🏺1 ]   [ 🏺2 ]   [ 🏺3 ]</b> — <i>Đang lắc hũ...</i>",
      parse_mode: "HTML",
    },
    botToken
  );
  const animMsgId = animMsg?.result?.message_id;

  await sleep(1000);
  if (animMsgId) {
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: animMsgId,
        text: "✨ <b>[ 🏺3 ]   [ 🏺1 ]   [ 🏺2 ]</b> — <i>Chuẩn bị đập hũ...</i>",
        parse_mode: "HTML",
      },
      botToken
    );
  }
  await sleep(1000);

  // Sắp xếp kết quả hũ người chơi chọn theo tỷ lệ cài đặt
  const jackpotChance = config.lactienty_jackpot_chance ?? 0.12;
  const smallChance = config.lactienty_small_chance ?? 0.33;
  const r = Math.random();

  const bomPrize = { mult: 0, icon: "💣", label: "Bom Xịt (x0)" };
  const smallPrize = { mult: 1.2, icon: "💵", label: "Lộc Nhỏ (x1.2)" };
  const jackpotPrize = { mult: jackpotRate, icon: "👑", label: `HŨ TIỀN TỶ (x${jackpotRate})` };

  let picked = bomPrize;
  let others = [smallPrize, jackpotPrize];
  if (r < jackpotChance) {
    picked = jackpotPrize;
    others = [bomPrize, smallPrize];
  } else if (r < jackpotChance + smallChance) {
    picked = smallPrize;
    others = [bomPrize, jackpotPrize];
  }

  if (Math.random() < 0.5) others.reverse();

  const prizes = [null, null, null];
  prizes[chosenJar - 1] = picked;
  let otherIdx = 0;
  for (let i = 0; i < 3; i++) {
    if (!prizes[i]) {
      prizes[i] = others[otherIdx++];
    }
  }

  const isWin = picked.mult > 0;
  const winAmount = isWin ? Math.floor(amount * picked.mult) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  if (animMsgId) {
    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: animMsgId,
        text: `💥 <b>MỞ HŨ: [1: ${prizes[0].icon}]  [2: ${prizes[1].icon}]  [3: ${prizes[2].icon}]</b>`,
        parse_mode: "HTML",
      },
      botToken
    );
  }

  const summaryLines = [
    "💰 <b>KẾT QUẢ LẮC TIỀN TỶ</b> 💰",
    "━━━━━━━━━━━━━━━━━━",
    `🏺 Hũ bạn mở: <b>Hũ Số ${chosenJar} ➔ ${picked.icon} ${picked.label}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    picked.mult === jackpotRate
      ? `👑 <b>NỔ HŨ TIỀN TỶ X${jackpotRate}! CHÚC MỪNG BẠN!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : isWin
      ? `🎉 <b>NHẬN LỘC NHỎ X1.2!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `💣 <b>TRÚNG BOM XỊT RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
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
            { text: "🏺 Hũ Số 1", callback_data: "ltt_side_1" },
            { text: "🏺 Hũ Số 2", callback_data: "ltt_side_2" },
            { text: "🏺 Hũ Số 3", callback_data: "ltt_side_3" },
          ],
          [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}

// =========================================================================
// 8. LOGIC BOWLING 🎳 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playBowlingRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.bowling_payout_rate || 2.8;
  const strikeRate = config.bowling_strike_rate || 4.5;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎳 <b>ĐANG NÉM BÓNG BOWLING...</b> 🎳",
        "",
        `• Tiền cược: <b>${betTag}</b>`,
        `• Hạ 5 pin: <b>x${rate}</b> | Strike 6 pin: <b>x${strikeRate}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const winChance = config.bowling_win_chance ?? 0.25;
  const strikeChance = config.bowling_strike_chance ?? 0.08;
  const r = Math.random();
  let desired = "LOSE"; // "STRIKE" | "SPARE" | "LOSE"
  if (r < strikeChance) desired = "STRIKE";
  else if (r < strikeChance + winChance) desired = "SPARE";

  const bowlValue = await rollRiggedSingleDice(
    chatId,
    "🎳",
    (val) => {
      if (desired === "STRIKE") return val === 6;
      if (desired === "SPARE") return val === 5;
      return val <= 4;
    },
    12,
    config,
    env,
    botToken
  );

  await sleep(3400);

  const pinMap = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5, 6: 6 };
  const knockedPins = pinMap[bowlValue] ?? 0;

  const isStrike = bowlValue === 6;
  const isSpare = bowlValue === 5;
  const isWin = isStrike || isSpare;
  const winAmount = isStrike
    ? Math.floor(amount * strikeRate)
    : isSpare
    ? Math.floor(amount * rate)
    : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "🎳 <b>KẾT QUẢ PHIÊN BOWLING</b> 🎳",
    "━━━━━━━━━━━━━━━━━━",
    `🎳 Số pin hạ gục: <b>${knockedPins} / 6 pin</b>`,
    `📊 Kết quả: <b>${isStrike ? `💥 STRIKE! HẠ TRỌN 6 PIN (X${strikeRate})` : isSpare ? `🎳 SPARE! HẠ 5 PIN (X${rate})` : "❌ CHƯA ĐỦ PIN THẮNG"}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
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
        inline_keyboard: buildDirectBetAmountKeyboard("bw_bet"),
      },
    },
    botToken
  );
}

// =========================================================================
// 9. LOGIC 777 SLOT MACHINE 🎰 (CÓ QUAY NGẦM THEO TỶ LỆ THẮNG/THUA)
// =========================================================================
async function playSlot777Round(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const pairRate = config.slot777_pair_rate || 2.0;
  const tripleRate = config.slot777_triple_rate || 5.0;
  const jackpotRate = config.slot777_jackpot_rate || 15.0;
  const currentBalance = await getUserBalance(userId, config, env);

  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎰 <b>ĐANG QUAY 777 SLOT MACHINE...</b> 🎰",
        "",
        `• Tiền cược: <b>${betTag}</b>`,
        `• 2 giống: <b>x${pairRate}</b> | 3 giống: <b>x${tripleRate}</b> | 777: <b>x${jackpotRate}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const pairChance = config.slot777_pair_chance ?? 0.25;
  const tripleChance = config.slot777_triple_chance ?? 0.05;
  const jackpotChance = config.slot777_jackpot_chance ?? 0.01;
  const r = Math.random();
  let desired = "LOSE"; // "JACKPOT" | "TRIPLE" | "PAIR" | "LOSE"
  if (r < jackpotChance) desired = "JACKPOT";
  else if (r < jackpotChance + tripleChance) desired = "TRIPLE";
  else if (r < jackpotChance + tripleChance + pairChance) desired = "PAIR";

  const val = await rollRiggedSingleDice(
    chatId,
    "🎰",
    (v) => {
      const a = (v - 1) & 3;
      const b = ((v - 1) >> 2) & 3;
      const c = ((v - 1) >> 4) & 3;
      if (desired === "JACKPOT") return a === 3 && b === 3 && c === 3;
      if (desired === "TRIPLE") return a === b && b === c && a !== 3;
      if (desired === "PAIR") return (a === b || b === c || a === c) && !(a === b && b === c);
      return a !== b && b !== c && a !== c;
    },
    18,
    config,
    env,
    botToken
  );

  await sleep(3200);

  const symbols = ["BAR", "🍇", "🍋", "7️⃣"];
  const r1 = (val - 1) & 3;
  const r2 = ((val - 1) >> 2) & 3;
  const r3 = ((val - 1) >> 4) & 3;
  const reelText = `[ ${symbols[r1]} ] - [ ${symbols[r2]} ] - [ ${symbols[r3]} ]`;

  let mult = 0;
  let resultLabel = "❌ Không trùng biểu tượng";

  if (r1 === 3 && r2 === 3 && r3 === 3) {
    mult = jackpotRate;
    resultLabel = `👑 NỔ JACKPOT 7-7-7 (X${jackpotRate})!`;
  } else if (r1 === r2 && r2 === r3) {
    mult = tripleRate;
    resultLabel = `💥 TRÙNG 3 BIỂU TƯỢNG ${symbols[r1]} (X${tripleRate})!`;
  } else if (r1 === r2 || r2 === r3 || r1 === r3) {
    mult = pairRate;
    resultLabel = `✨ TRÙNG 2 BIỂU TƯỢNG (X${pairRate})!`;
  }

  const isWin = mult > 0;
  const winAmount = isWin ? Math.floor(amount * mult) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "🎰 <b>KẾT QUẢ 777 SLOT MACHINE</b> 🎰",
    "━━━━━━━━━━━━━━━━━━",
    `🎰 Kết quả quay: <b>${reelText}</b>`,
    `📊 Chi tiết: <b>${resultLabel}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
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
        inline_keyboard: buildDirectBetAmountKeyboard("sl_bet"),
      },
    },
    botToken
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// =========================================================================
// HÀM GỌI TELEGRAM BOT API
// =========================================================================
async function callTelegram(method, payload, botToken) {
  const url = `https://api.telegram.org/bot${botToken}/${method}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return response.json();
}
