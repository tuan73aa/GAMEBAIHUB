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
  // 2. Bàn phím chức năng dưới khung nhập chat (Reply Keyboard - mở qua biểu tượng lưới 4 ô vuông)
  reply_keyboard: [
    [{ text: "💳 Nạp Tiền" }, { text: "💸 Rút Tiền" }],
    [{ text: "👤 Tài Khoản" }, { text: "🏦 Ngân Hàng" }],
    [{ text: "📜 Lịch Sử" }, { text: "🎧 Hỗ Trợ" }],
  ],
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

      // Nạp cấu hình động từ Cloudflare KV (nếu có), nếu chưa gắn KV thì dùng DEFAULT_CONFIG
      const config = await loadBotConfig(env);

      // 1. Xử lý tin nhắn văn bản hoặc bấm nút chức năng dưới bàn phím (Reply Keyboard)
      if (update.message && update.message.text) {
        const chatId = update.message.chat.id;
        const userId = update.message.from.id;
        const text = update.message.text.trim();

        // Kiểm tra chế độ bảo trì (trừ Admin nếu đã cấu hình ADMIN_IDS)
        if (config.maintenance_mode && !isAdmin(userId, env)) {
          await callTelegram(
            "sendMessage",
            { chat_id: chatId, text: config.maintenance_msg },
            botToken
          );
          return new Response("OK", { status: 200 });
        }

        // Lệnh /start
        if (text === "/start") {
          await handleStartCommand(chatId, config, botToken);
        } else {
          // Xử lý các nút chức năng: Nạp Tiền, Rút Tiền, Tài Khoản, Ngân Hàng, Lịch Sử, Hỗ Trợ
          await handleReplyKeyboardSelection(chatId, userId, text, config, botToken);
        }
      }

      // 2. Xử lý khi người chơi bấm vào các nút Game Inline dưới tin nhắn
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
// HÀM NẠP CẤU HÌNH ĐỘNG TỪ CLOUDFLARE KV (DÙNG CHUNG VỚI BOT ADMIN)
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
  } catch (e) {
    // Fallback về mặc định nếu đọc KV lỗi
  }
  return DEFAULT_CONFIG;
}

// Kiểm tra quyền Admin qua biến môi trường ADMIN_IDS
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
  // Bước 1: Gửi ảnh banner kèm caption chào mừng và gắn bàn phím chức năng (6 nút)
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

  // Dự phòng nếu link ảnh lỗi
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

  // Bước 2: Gửi dòng nhắc và gắn danh sách các trò chơi ngay dưới tin nhắn (Inline Keyboard)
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
async function handleReplyKeyboardSelection(chatId, userId, text, config, botToken) {
  const validButtons = config.reply_keyboard.flat().map((btn) => btn.text);

  if (validButtons.includes(text)) {
    // TODO: Sau này nối logic Nạp Tiền, Rút Tiền, Tài Khoản, Ngân Hàng, Lịch Sử, Hỗ Trợ tại đây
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
// XỬ LÝ KHI NGƯỜI CHƠI BẤM CÁC NÚT TRÒ CHƠI INLINE DƯỚI TIN NHẮN
// =========================================================================
async function handleCallbackQuery(callbackQuery, config, env, botToken) {
  const callbackId = callbackQuery.id;
  const chatId = callbackQuery.message.chat.id;
  const userId = callbackQuery.from.id;
  const data = callbackQuery.data;

  // Tắt hiệu ứng xoay loading trên nút bấm ngay lập tức
  await callTelegram(
    "answerCallbackQuery",
    { callback_query_id: callbackId },
    botToken
  );

  // Kiểm tra bảo trì
  if (config.maintenance_mode && !isAdmin(userId, env)) {
    await callTelegram(
      "sendMessage",
      { chat_id: chatId, text: config.maintenance_msg },
      botToken
    );
    return;
  }

  // Tìm tên game tương ứng với callback_data
  const allButtons = config.inline_keyboard.flat();
  const clickedBtn = allButtons.find((btn) => btn.callback_data === data);
  const label = clickedBtn ? clickedBtn.text : data;

  // TODO: Sau này tách riêng từng module game (game_taixiu, game_xocdia...) tại đây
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
