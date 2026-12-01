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
  // Cấu hình tỷ lệ trả thưởng Tài Xỉu (sau này Bot Admin có thể chỉnh được)
  taixiu_payout_rate: 1.95,
  maintenance_mode: false,
  maintenance_msg: "🛠️ Hệ thống đang bảo trì nâng cấp. Vui lòng quay lại sau!",
};

// Token dự phòng nếu chưa cấu hình biến môi trường BOT_TOKEN trên Cloudflare Dashboard
const FALLBACK_BOT_TOKEN = "8312820146:AAGDV1JYVu9lqPJ8JqE_OCIk0QHUCgKcKA8";

// Danh sách mức tiền đặt cược
const BET_AMOUNTS = [
  { label: "10K", value: 10000 },
  { label: "20K", value: 20000 },
  { label: "30K", value: 30000 },
  { label: "50K", value: 50000 },
  { label: "100K", value: 100000 },
  { label: "200K", value: 200000 },
  { label: "300K", value: 300000 },
  { label: "500K", value: 500000 },
  { label: "999K", value: 999000 },
];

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
          await handleReplyKeyboardSelection(chatId, userId, text, config, botToken);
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
  } catch (e) {}
  return DEFAULT_CONFIG;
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
async function handleReplyKeyboardSelection(chatId, userId, text, config, botToken) {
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
// XỬ LÝ TOÀN BỘ NÚT BẤM INLINE (CHỌN GAME, TÀI XỈU, CHỌN MỨC TIỀN)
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

  // --- 2. MỞ GAME TÀI XỈU: HIỆN LUẬT CHƠI + NÚT TÀI / XỈU / CHỌN GAME KHÁC ---
  if (data === "game_taixiu") {
    const rate = config.taixiu_payout_rate || 1.95;
    const guideText = [
      "🎲 <b>GAME TÀI XỈU - LẮC XÚC XẮC</b> 🎲",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống tung ngẫu nhiên <b>3 viên xúc xắc</b> (🎲🎲🎲).",
      "• Tổng điểm từ <b>4 đến 10</b>: Kết quả là <b>XỈU</b>.",
      "• Tổng điểm từ <b>11 đến 17</b>: Kết quả là <b>TÀI</b>.",
      "• <i>Lưu ý:</i> Bộ ba đồng nhất (Bão: 1-1-1 hoặc 6-6-6) tính nhà cái thắng.",
      `• Tỷ lệ trả thưởng: <b>x${rate}</b> tiền cược.`,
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
              { text: "⚫ ĐẶT TÀI (11-17)", callback_data: "tx_side_TAI" },
              { text: "⚪ ĐẶT XỈU (4-10)", callback_data: "tx_side_XIU" },
            ],
            [{ text: "🔙 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  // --- 3. NGƯỜI CHƠI ĐÃ CHỌN TÀI HOẶC XỈU -> HIỆN CÁC MỨC TIỀN CƯỢC ---
  if (data === "tx_side_TAI" || data === "tx_side_XIU") {
    const side = data === "tx_side_TAI" ? "TAI" : "XIU";
    const sideLabel = side === "TAI" ? "⚫ TÀI (11 - 17)" : "⚪ XỈU (4 - 10)";

    const betText = [
      "🎲 <b>TÀI XỈU - CHỌN MỨC CƯỢC</b> 🎲",
      "",
      `🎯 Cửa bạn đã chọn: <b>${sideLabel}</b>`,
      "💰 Chọn số tiền muốn đặt cược bên dưới để hệ thống lắc xúc xắc:",
    ].join("\n");

    // Chia 9 mức tiền thành 3 hàng x 3 nút gọn đẹp
    const amountRows = [
      [
        { text: "10K", callback_data: `tx_bet_${side}_10000` },
        { text: "20K", callback_data: `tx_bet_${side}_20000` },
        { text: "30K", callback_data: `tx_bet_${side}_30000` },
      ],
      [
        { text: "50K", callback_data: `tx_bet_${side}_50000` },
        { text: "100K", callback_data: `tx_bet_${side}_100000` },
        { text: "200K", callback_data: `tx_bet_${side}_200000` },
      ],
      [
        { text: "300K", callback_data: `tx_bet_${side}_300000` },
        { text: "500K", callback_data: `tx_bet_${side}_500000` },
        { text: "999K", callback_data: `tx_bet_${side}_999000` },
      ],
      [
        { text: "🔄 Đổi cửa Tài/Xỉu", callback_data: "game_taixiu" },
        { text: "🔙 Chọn game khác", callback_data: "back_to_games" },
      ],
    ];

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: betText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: amountRows,
        },
      },
      botToken
    );
    return;
  }

  // --- 4. NGƯỜI CHƠI CHỌN MỨC TIỀN -> TUNG 3 VIÊN XÚC XẮC 🎲 TRÊN TELEGRAM ---
  if (data.startsWith("tx_bet_")) {
    const parts = data.split("_"); // ["tx", "bet", "TAI"|"XIU", "10000"]
    const side = parts[2];
    const amount = parseInt(parts[3], 10);
    await playTaiXiuRound(chatId, messageId, side, amount, config, botToken);
    return;
  }

  // --- 5. CÁC GAME KHÁC ĐANG PHÁT TRIỂN ---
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
// LOGIC TUNG 3 VIÊN XÚC XẮC 🎲 VÀ TÍNH KẾT QUẢ TÀI XỈU
// =========================================================================
async function playTaiXiuRound(chatId, messageId, side, amount, config, botToken) {
  const sideLabel = side === "TAI" ? "⚫ TÀI" : "⚪ XỈU";
  const formattedBet = amount.toLocaleString("vi-VN") + "đ";
  const rate = config.taixiu_payout_rate || 1.95;

  // Cập nhật tin nhắn bảng cược thành trạng thái đang lắc
  await callTelegram(
    "editMessageText",
    {
      chat_id: chatId,
      message_id: messageId,
      text: [
        "🎲 <b>ĐANG LẮC XÚC XẮC...</b> 🎲",
        "",
        `• Cửa đặt: <b>${sideLabel}</b>`,
        `• Tiền cược: <b>${formattedBet}</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  // Gửi 3 xúc xắc động 🎲 trực tiếp lên khung chat Telegram (Telegram tự quay hoạt ảnh)
  const dice1Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice2Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const dice3Res = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);

  const v1 = dice1Res?.result?.dice?.value || 1;
  const v2 = dice2Res?.result?.dice?.value || 1;
  const v3 = dice3Res?.result?.dice?.value || 1;
  const total = v1 + v2 + v3;

  // Đợi 3.2 giây để người chơi kịp nhìn hoạt ảnh 3 viên xúc xắc lắc xong trên màn hình
  await sleep(3200);

  // Xác định kết quả Tài / Xỉu / Bão
  const isTriple = v1 === v2 && v2 === v3;
  let resultSide = "";
  let resultText = "";

  if (isTriple) {
    resultSide = "BAO";
    resultText = `💥 BÃO (${v1}-${v2}-${v3}) - NHÀ CÁI THẮNG`;
  } else if (total >= 11) {
    resultSide = "TAI";
    resultText = `⚫ TÀI (${total} điểm)`;
  } else {
    resultSide = "XIU";
    resultText = `⚪ XỈU (${total} điểm)`;
  }

  const isWin = !isTriple && side === resultSide;
  const winAmount = isWin ? Math.floor(amount * rate) : 0;

  const summaryLines = [
    "🎲 <b>KẾT QUẢ PHIÊN TÀI XỈU</b> 🎲",
    "━━━━━━━━━━━━━━━━━━",
    `🎲 Xúc xắc: <b>[ ${v1} ] - [ ${v2} ] - [ ${v3} ]</b>`,
    `📊 Tổng điểm: <b>${total} điểm</b> ➔ <b>${resultText}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `🎯 Bạn chọn: <b>${sideLabel}</b> (${formattedBet})`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CHƯA MAY MẮN RỒI!</b> (-${formattedBet})`,
  ];

  // Gửi bảng kết quả kèm nút chơi tiếp hoặc đổi game khác
  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: summaryLines.join("\n"),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "⚫ ĐẶT TÀI TIẾP", callback_data: "tx_side_TAI" },
            { text: "⚪ ĐẶT XỈU TIẾP", callback_data: "tx_side_XIU" },
          ],
          [{ text: "🔙 Chọn game khác", callback_data: "back_to_games" }],
        ],
      },
    },
    botToken
  );
}

// Hàm tạm dừng chờ hoạt ảnh xúc xắc chạy xong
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
