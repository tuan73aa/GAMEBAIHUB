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
  // Cấu hình tỷ lệ trả thưởng (sau này Bot Admin có thể chỉnh được)
  taixiu_payout_rate: 1.95,
  taixiu_bao_rate: 3.0,     // Nổ Bão Tài Xỉu thắng x3
  xocdia_payout_rate: 1.95, // Chẵn / Lẻ Xóc Đĩa
  xocdia_tu_rate: 3.0,      // Tứ Tử (4 Đỏ / 4 Trắng) thắng x3
  dabong_payout_rate: 1.6,  // Đá Bóng ⚽️ (vào lưới thắng x1.6)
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
// HÀM GIẢI MÃ MỨC CƯỢC (HỖ TRỢ CẢ SỐ TIỀN CỐ ĐỊNH VÀ NÚT "ALL" TẤT TAY)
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
  return isNaN(parsed) ? 10000 : parsed;
}

// =========================================================================
// XỬ LÝ TOÀN BỘ NÚT BẤM INLINE (CHỌN GAME, TÀI XỈU, XÓC ĐĨA, ĐÁ BÓNG, MỨC TIỀN)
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

  // --- 1. QUAY LẠI MENU CHỌN GAME KHÁC ---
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
  // GAME 1: TÀI XỈU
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
  // GAME 2: XÓC ĐĨA (CHẴN / LẺ - 4 ĐỒNG XU 🔴⚪️)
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
  // GAME 3: ĐÁ BÓNG ⚽️ (VÀO LƯỚI LÀ THẮNG)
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

  // --- CÁC GAME KHÁC ĐANG PHÁT TRIỂN ---
  const allButtons = config.inline_keyboard.flat();
  const clickedBtn = allButtons.find((btn) => btn.callback_data === data);
  const label = clickedBtn ? clickedBtn.text : data;

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: `Bạn đã chọn trò chơi: <b>${label}</b>\n(Tính năng đang được cập nhật...)`,
      parse_mode: "HTML",
    },
    botToken
  );
}

// =========================================================================
// BÀN PHÍM CHỌN MỨC TIỀN CƯỢC: 10K, 20K, 50K, 100K, 200K, 500K + 🔥 TẤT TAY
// (DÙNG CHUNG CHO TOÀN BỘ GAME CÓ CHỌN CỬA: TÀI XỈU, XÓC ĐĨA,...)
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

// =========================================================================
// BÀN PHÍM CHỌN MỨC TIỀN CƯỢC TRỰC TIẾP: 10K, 20K, 50K, 100K, 200K, 500K + 🔥 TẤT TAY
// (DÙNG CHUNG CHO TOÀN BỘ GAME SÚT / BẮN / NÉM: ĐÁ BÓNG, BẮN BIA, BÓNG RỔ,...)
// =========================================================================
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
// LOGIC TUNG 3 VIÊN XÚC XẮC 🎲 VÀ TÍNH KẾT QUẢ TÀI XỈU (CÓ NỔ BÃO X3)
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

  const dice1Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice2Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice3Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);

  const v1 = dice1Res?.result?.dice?.value || 1;
  const v2 = dice2Res?.result?.dice?.value || 1;
  const v3 = dice3Res?.result?.dice?.value || 1;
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
// LOGIC XÓC ĐĨA 🔴⚪️ VÀ TÍNH KẾT QUẢ CHẴN / LẺ (CÓ NỔ TỨ TỬ X3)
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
// LOGIC SÚT BÓNG ⚽️ TELEGRAM (VALUE 3, 4, 5 LÀ VÀO LƯỚI = THẮNG)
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

  const kickRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "⚽" }, botToken);
  const kickValue = kickRes?.result?.dice?.value || 1;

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
