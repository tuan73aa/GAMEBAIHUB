// =========================================================================
// CẤU HÌNH MẶC ĐỊNH (Dùng làm dự phòng khi chưa thiết lập qua Bot Admin / KV)
// =========================================================================
const DEFAULT_CONFIG = {
  banner_url: "https://example.com/banner-game-bai-hub.jpg", // Dán link ảnh trực tiếp (.jpg/.png) vào đây
  intro_text: "Bạn đã sẵn sàng bùng nổ chưa? 💣💣💣",
  welcome_caption: [
    "♠️ <b>CHÀO MỪNG BẠN ĐẾN VỚI GAME BÀI HUB!</b> ♠️",
    "",
    "✨ Trải nghiệm phong cách chơi mới tại Game Bài Hub ✨",
    "",
    "🎮 Chơi game trực tiếp trên bot",
    "⚡ Không cần tải app – Nhanh, tiện, cực dễ chơi!",
  ].join("\n"),
  menu_prompt: "⚡ Chọn trò chơi hoặc chức năng bên dưới:",
  // Cấu trúc bàn phím nút bấm (Reply Keyboard)
  keyboard: [
    [{ text: "🎲 Tài Xỉu" }, { text: "⚪ Xóc Đĩa" }],
    [{ text: "⚽ Đá Bóng" }, { text: "🎯 Bắn Bia" }],
    [{ text: "🏀 Bóng Rổ" }, { text: "🎲 Sicbo 1 viên" }],
    [{ text: "💰 Lắc Tiền Tỷ" }],
    [{ text: "🎳 Bowling" }],
    [{ text: "🎰 777 Slot Machine" }],
    [{ text: "👤 Tài Khoản" }],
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
    // Sau này Bot Admin chỉ cần gọi POST tới /admin/api với header X-Admin-Secret
    // để đổi ảnh banner, sửa text, sửa nút bấm hoặc bật/tắt bảo trì mà không cần sửa code!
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

      // Xử lý tin nhắn văn bản từ người chơi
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
          // Xử lý khi người chơi bấm các nút trò chơi / chức năng
          await handleMenuSelection(chatId, userId, text, config, botToken);
        }
      }

      // [VÙNG MỞ RỘNG] Xử lý Callback Query (nếu sau này thêm Inline Keyboard trong game)
      if (update.callback_query) {
        // TODO: Xử lý nút bấm inline tại đây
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

// Kiểm tra quyền Admin qua biến môi trường ADMIN_IDS (ví dụ: "123456789,987654321")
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

  // Action: Cập nhật cấu hình (banner_url, welcome_caption, keyboard, maintenance_mode...)
  if (body.action === "update_config" && body.data) {
    const updatedConfig = { ...currentConfig, ...body.data };
    await env.BOT_KV.put("BOT_CONFIG", JSON.stringify(updatedConfig));
    return new Response(JSON.stringify({ ok: true, config: updatedConfig }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Action: Lấy cấu hình hiện tại để Bot Admin hiển thị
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
  // Bước 1: Gửi tin nhắn mở đầu
  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: config.intro_text,
    },
    botToken
  );

  // Bước 2: Gửi ảnh banner kèm caption chào mừng
  await callTelegram(
    "sendPhoto",
    {
      chat_id: chatId,
      photo: config.banner_url,
      caption: config.welcome_caption,
      parse_mode: "HTML",
    },
    botToken
  );

  // Bước 3: Gửi dòng nhắc và mở bàn phím nút bấm (Reply Keyboard)
  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: config.menu_prompt,
      reply_markup: {
        keyboard: config.keyboard,
        resize_keyboard: true,
        is_persistent: true,
      },
    },
    botToken
  );
}

// =========================================================================
// XỬ LÝ KHI NGƯỜI CHƠI BẤM NÚT TRÊN MENU
// =========================================================================
async function handleMenuSelection(chatId, userId, text, config, botToken) {
  // Lấy danh sách tên tất cả các nút hợp lệ từ cấu hình hiện tại
  const validButtons = config.keyboard.flat().map((btn) => btn.text);

  if (validButtons.includes(text)) {
    // TODO: Sau này tách riêng từng module game (Tài Xỉu, Xóc Đĩa, Tài Khoản...) tại đây
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: `Bạn đã chọn mục: <b>${text}</b>\n(Tính năng đang được cập nhật...)`,
        parse_mode: "HTML",
      },
      botToken
    );
  }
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
