import { TAIXIU_WEBAPP_HTML, handleSharedTaiXiuState, handleSharedTaiXiuBet, handleMiniAppBalance, handleMiniAppTaiXiu, handleTaiXiuCallback } from "./taixiu.js";
import { LODE_WEBAPP_HTML, handleLodeApi } from "./lode.js";
import { XOCDIA_WEBAPP_HTML, handleSharedXocDiaState, handleSharedXocDiaBet, handleXocDiaCallback } from "./xocdia.js";
import { LONGHO_WEBAPP_HTML, handleSharedLongHoState, handleSharedLongHoBet } from "./longho.js";
import { VESOCAO_WEBAPP_HTML, handleVeSoCaoBuy } from "./vesocao.js";
import { PENALTY_WEBAPP_HTML, handlePenaltyShoot } from "./penalty.js";
import { BO_WEBAPP_HTML, handleSharedBoState, handleSharedBoBet } from "./bo.js";
import { XIDACH_WEBAPP_HTML, handleXiDachSettle } from "./xidach.js";

// =========================================================================
// CẤU HÌNH MẶC ĐỊNH (Dùng làm dự phòng khi chưa thiết lập qua Bot Admin / KV)
// =========================================================================
const DEFAULT_CONFIG = {
  banner_url: "https://cdn.upanhlaylink.com/i/RyqRBuwO.jpeg",
  // Dán link ảnh cái chiếu của bạn vào dòng dưới đây:
  chieu_bg_url: "https://cdn.upanhlaylink.com/i/6XjQeHMx.png",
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
      { text: "🔢 Lô Đề 3 Miền Bắc - Trung - Nam", callback_data: "game_lode3mien" },
    ],
    [
      { text: "🎲 Tài Xỉu", callback_data: "game_taixiu" },
      { text: "⚪ Xóc Đĩa", callback_data: "game_xocdia" },
    ],
    [
      { text: "🐉 Long Hổ 3D", callback_data: "game_longho" },
      { text: "🎟️ Vé Số Cào 3D", callback_data: "game_vesocao" },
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
    [{ text: "📈 BO BTC/USD", callback_data: "game_bo" }],
    [{ text: "🃏 Xì Dách - Xì Bàn", callback_data: "game_xidach" }],
  ],
  // 2. Bàn phím chức năng dưới khung nhập chat (Reply Keyboard - 6 nút)
  reply_keyboard: [
    [{ text: "💳 Nạp Tiền" }, { text: "💸 Rút Tiền" }],
    [{ text: "👤 Tài Khoản" }, { text: "🏦 Ngân Hàng" }],
    [{ text: "📜 Lịch Sử" }, { text: "🎧 Hỗ Trợ" }],
  ],
  // Số dư mặc định cho người chơi mới (khi có KV sẽ lưu số dư thực từng người)
  default_balance: 1000000,
  // Cấu hình tỷ lệ trả thưởng toàn bộ 9 game (Bot Admin có thể chỉnh được)
  taixiu_payout_rate: 1.95,
  taixiu_bao_rate: 3.0,        // Nổ Bão Tài Xỉu thắng x3
  longho_payout_rate: 1.95,    // Long / Hổ thắng x1.95
  longho_tie_rate: 9.0,        // Cửa Hòa 1 ăn 8 (nhận x9)
  xocdia_payout_rate: 1.95,    // Chẵn / Lẻ Xóc Đĩa (1:1.95)
  xocdia_tu_rate: 14.5,        // 4 Trắng (⚪️⚪️⚪️⚪️) / 4 Đỏ (🔴🔴🔴🔴) (1:14.5)
  xocdia_ba_rate: 3.95,        // 3 Đỏ 1 Trắng (🔴🔴🔴⚪️) / 3 Trắng 1 Đỏ (⚪️⚪️⚪️🔴) (1:3.95)
  xocdia_hai_rate: 2.5,        // 2 Đỏ 2 Trắng (🔴🔴⚪️⚪️) (1:2.5)
  dabong_payout_rate: 1.6,     // Đá Bóng ⚽️ (vào lưới thắng x1.6, trượt/dội xà thua)
  banbia_payout_rate: 2.0,     // Bắn Bia 🎯 (chỉ trúng hồng tâm 6 thắng x2.0, còn lại thua)
  banbia_bullseye_rate: 2.0,   // Hồng Tâm 🎯 (value 6) thắng x2.0
  bongro_payout_rate: 2.3,     // Bóng Rổ 🏀 (vào rổ value 4 & 5 thắng x2.3, trượt/bật vành thua)
  sicbo1_payout_rate: 5.5,     // Sicbo 1 viên 🎲 (đoán trúng mặt 1-6 thắng x5.5)
  lactienty_jackpot_rate: 5.0, // Lắc Tiền Tỷ 💰 (mở trúng hũ vàng x5.0)
  bowling_payout_rate: 4.5,    // Bowling 🎳 (hạ hết 6 chai value 6 thắng x4.5, còn chai thua)
  bowling_strike_rate: 4.5,    // Strike 🎳 (hạ trọn 6 chai value 6 thắng x4.5)
  slot777_pair_rate: 2.0,      // Slot 🎰 (2 biểu tượng giống nhau thắng x2.0)
  slot777_triple_rate: 5.0,    // Slot 🎰 (3 biểu tượng giống nhau thắng x5.0)
  slot777_jackpot_rate: 15.0,  // Slot 🎰 (Nổ 7-7-7 thắng x15.0)
  bo_payout_rate: 1.95,        // BO BTC/USD thắng x1.95
  // Tài khoản ngân hàng nhận tiền nạp của hệ thống (Bot Admin có thể cập nhật qua BOT_CONFIG)
  deposit_bank_bin: "970422",          // Mã BIN VietQR (VD: 970422 = MBBank, 970415 = VietinBank, 970436 = VCB, 970407 = Techcombank)
  deposit_bank_name: "MB BANK",        // Tên ngân hàng nhận tiền
  deposit_account_number: "0123456789",// Số tài khoản nhận tiền
  deposit_account_name: "GAME BAI HUB",// Tên chủ tài khoản nhận tiền
  min_deposit_amount: 10000,           // Số tiền nạp tối thiểu
  maintenance_mode: false,
  maintenance_msg: "🛠️ Hệ thống đang bảo trì nâng cấp. Vui lòng quay lại sau!",
};

// Token dự phòng nếu chưa cấu hình biến môi trường BOT_TOKEN trên Cloudflare Dashboard
const FALLBACK_BOT_TOKEN = "8312820146:AAGDV1JYVu9lqPJ8JqE_OCIk0QHUCgKcKA8";
const PRIVATE_GROUP_ID = "-5325621455";
const PRIMARY_ADMIN_ID = "7712003704";

// =========================================================================
// HỆ THỐNG THÔNG BÁO NHÓM RIÊNG TƯ & DUYỆT RÚT TIỀN ADMIN
// =========================================================================
async function notifyPrivateGroupNewAccount(userId, username, bankInfo, balance, botToken) {
  const vnTime = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const msg = [
    "🆕 <b>NGƯỜI CHƠI TẠO / LIÊN KẾT TÀI KHOẢN MỚI</b>",
    "━━━━━━━━━━━━━━━━━━",
    `🆔 <b>ID người chơi:</b> <code>${userId}</code>`,
    `👤 <b>Tài khoản Telegram:</b> ${username ? "@" + username : "Không có"}`,
    `💰 <b>Số dư hiện tại:</b> <b>${Number(balance || 0).toLocaleString("vi-VN")}đ</b>`,
    `🏦 <b>Ngân hàng:</b> ${bankInfo?.bankName || "Chưa liên kết"}`,
    `🔢 <b>Số tài khoản:</b> <code>${bankInfo?.accountNumber || "Trống"}</code>`,
    `✍️ <b>Chủ tài khoản:</b> ${bankInfo?.accountName || "Trống"}`,
    `🕒 <b>Thời gian:</b> ${vnTime}`,
  ].join("\n");

  await callTelegram(
    "sendMessage",
    {
      chat_id: PRIVATE_GROUP_ID,
      text: msg,
      parse_mode: "HTML",
    },
    botToken
  ).catch(() => {});
}

async function notifyPrivateGroupDeposit(userId, username, amount, bankInfo, balance, botToken) {
  const vnTime = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const transId = "NAP" + Date.now().toString().slice(-8);
  const holderClean = bankInfo ? removeVietnameseTones(bankInfo.accountName).toUpperCase() : "";
  const msg = [
    "📥 <b>THÔNG BÁO YÊU CẦU NẠP TIỀN</b>",
    "━━━━━━━━━━━━━━━━━━",
    `🔖 <b>Mã giao dịch:</b> <code>${transId}</code>`,
    `🆔 <b>ID người chơi:</b> <code>${userId}</code>${username ? ` (@${username})` : ""}`,
    `💵 <b>Số tiền nạp:</b> <b>+${Number(amount).toLocaleString("vi-VN")}đ</b>`,
    `💰 <b>Số dư hiện tại:</b> ${Number(balance || 0).toLocaleString("vi-VN")}đ`,
    `🏦 <b>NH người chơi:</b> ${bankInfo ? `${bankInfo.bankName} - <code>${bankInfo.accountNumber}</code> (${bankInfo.accountName})` : "Chưa có"}`,
    `📝 <b>Nội dung CK:</b> <code>${holderClean ? holderClean + " chuyen tien" : userId}</code>`,
    `🕒 <b>Thời gian:</b> ${vnTime}`,
  ].join("\n");

  await callTelegram(
    "sendMessage",
    {
      chat_id: PRIVATE_GROUP_ID,
      text: msg,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: `✅ Cộng ${Number(amount).toLocaleString("vi-VN")}đ cho khách`,
              callback_data: `adm_dep_ok_${userId}_${amount}`,
            },
            {
              text: "❌ Từ chối nạp",
              callback_data: `adm_dep_no_${userId}_${amount}`,
            },
          ],
        ],
      },
    },
    botToken
  ).catch(() => {});
}

async function notifyAdminWithdrawRequest(withdrawId, userId, username, amount, balanceAfter, bankInfo, botToken) {
  const vnTime = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  const msg = [
    "📤 <b>YÊU CẦU RÚT TIỀN MỚI (CHỜ ADMIN DUYỆT)</b>",
    "━━━━━━━━━━━━━━━━━━",
    `🔖 <b>Mã lệnh rút:</b> <code>${withdrawId}</code>`,
    `🆔 <b>ID người chơi:</b> <code>${userId}</code>${username ? ` (@${username})` : ""}`,
    `💸 <b>Số tiền rút:</b> <b>${Number(amount).toLocaleString("vi-VN")}đ</b>`,
    `💰 <b>Số dư sau trừ tạm:</b> ${Number(balanceAfter).toLocaleString("vi-VN")}đ`,
    `🏦 <b>Ngân hàng nhận:</b> <b>${bankInfo.bankName}</b>`,
    `🔢 <b>Số tài khoản:</b> <code>${bankInfo.accountNumber}</code>`,
    `✍️ <b>Chủ tài khoản:</b> <b>${bankInfo.accountName}</b>`,
    `🕒 <b>Thời gian:</b> ${vnTime}`,
  ].join("\n");

  const approveKb = {
    inline_keyboard: [
      [
        {
          text: "✅ Duyệt rút tiền",
          callback_data: `adm_wd_ok_${withdrawId}_${userId}_${amount}`,
        },
        {
          text: "❌ Từ chối & Hoàn tiền",
          callback_data: `adm_wd_no_${withdrawId}_${userId}_${amount}`,
        },
      ],
    ],
  };

  // Gửi vào nhóm riêng tư để theo dõi & Admin bấm duyệt trực tiếp
  await callTelegram(
    "sendMessage",
    {
      chat_id: PRIVATE_GROUP_ID,
      text: msg,
      parse_mode: "HTML",
      reply_markup: approveKb,
    },
    botToken
  ).catch(() => {});

  // Đồng thời gửi trực tiếp vào tin nhắn riêng của Admin 7712003704
  await callTelegram(
    "sendMessage",
    {
      chat_id: PRIMARY_ADMIN_ID,
      text: msg,
      parse_mode: "HTML",
      reply_markup: approveKb,
    },
    botToken
  ).catch(() => {});
}

function buildInlineKeyboard(config, origin, userId) {
  const uidParam = encodeURIComponent(String(userId));
  const taixiuUrl = `${origin}/webapp?uid=${uidParam}&v=${Date.now()}`;
  const xocdiaUrl = `${origin}/xocdia?uid=${uidParam}&v=${Date.now()}`;
  const longhoUrl = `${origin}/longho?uid=${uidParam}`;
  const vesocaoUrl = `${origin}/vesocao?uid=${uidParam}&v=${Date.now()}`;
  const baseRows = (config.inline_keyboard || DEFAULT_CONFIG.inline_keyboard).map((row) => [...row]);
  const hasLongHo = baseRows.some((row) => row.some((b) => b.callback_data === "game_longho"));
  if (!hasLongHo) {
    baseRows.splice(2, 0, [{ text: "🐉 Long Hổ 3D", callback_data: "game_longho" }]);
  }
  const hasVeSoCao = baseRows.some((row) => row.some((b) => b.callback_data === "game_vesocao"));
  if (!hasVeSoCao) {
    const lhRowIdx = baseRows.findIndex((row) => row.some((b) => b.callback_data === "game_longho"));
    if (lhRowIdx !== -1 && baseRows[lhRowIdx].length === 1) {
      baseRows[lhRowIdx].push({ text: "🎟️ Vé Số Cào 3D", callback_data: "game_vesocao" });
    } else {
      baseRows.splice(3, 0, [{ text: "🎟️ Vé Số Cào 3D", callback_data: "game_vesocao" }]);
    }
  }
  return baseRows.map((row) =>
    row.map((btn) => {
      if (btn.callback_data === "game_taixiu") {
        return { text: btn.text, web_app: { url: taixiuUrl } };
      }
      if (btn.callback_data === "game_xocdia") {
        return { text: btn.text, web_app: { url: xocdiaUrl } };
      }
      if (btn.callback_data === "game_longho") {
        return { text: btn.text, web_app: { url: longhoUrl } };
      }
      if (btn.callback_data === "game_vesocao") {
        return { text: btn.text, web_app: { url: vesocaoUrl } };
      }
      if (btn.callback_data === "game_dabong") {
        return { text: "⚽ Đá Penalty 3D", web_app: { url: `${origin}/penalty?uid=${uidParam}&v=${Date.now()}` } };
      }
      if (btn.callback_data === "game_lode3mien") {
        return { text: btn.text, web_app: { url: `${origin}/lode?uid=${uidParam}` } };
      }
      if (btn.callback_data === "game_bo") {
        return { text: btn.text, web_app: { url: `${origin}/bo?uid=${uidParam}&v=${Date.now()}` } };
      }
      if (btn.callback_data === "game_xidach") {
        return { text: btn.text, web_app: { url: `${origin}/xidach?uid=${uidParam}&v=${Date.now()}` } };
      }
      return btn;
    })
  );
}

function buildReplyKeyboard(config, origin, userId) {
  const baseRows = (config.reply_keyboard || DEFAULT_CONFIG.reply_keyboard).filter(
    (row) =>
      !row.some(
        (b) =>
          b.text === "Bắt đầu" ||
          b.text === "🚀 Bắt Đầu" ||
          b.text === "🎲 Tài Xỉu" ||
          b.text === "📋 Danh sách game" ||
          b.text === "Danh sách game"
      )
  );
  return [
    [{ text: "📋 Danh sách game" }],
    ...baseRows,
  ];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const botToken = env.BOT_TOKEN || FALLBACK_BOT_TOKEN;
    const origin = url.origin;

    // =========================================================================
    // MINI APP DÀNH RIÊNG CHO TÀI XỈU
    // =========================================================================
    if (url.pathname === "/webapp" && request.method === "GET") {
      const cfg = await loadBotConfig(env);
      const chieuUrl = cfg.chieu_bg_url || DEFAULT_CONFIG.chieu_bg_url;
      const html = TAIXIU_WEBAPP_HTML.replace("__CHIEU_BG_URL__", chieuUrl);
      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/balance" && request.method === "POST") {
      return handleMiniAppBalance(request, env, {
        loadBotConfig,
        getUserBalance,
        extractVerifiedTelegramUserId,
      });
    }

    if (url.pathname === "/api/taixiu/state" && request.method === "POST") {
      return handleSharedTaiXiuState(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        getUserEngagementProfile,
        getComboMultiplier,
        recordGameOutcome,
      });
    }

    if (url.pathname === "/api/taixiu/bet" && request.method === "POST") {
      return handleSharedTaiXiuBet(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
        getUserEngagementProfile,
        getComboMultiplier,
        recordGameOutcome,
      });
    }

    if (url.pathname === "/longho" && request.method === "GET") {
      return new Response(LONGHO_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/longho/state" && request.method === "POST") {
      return handleSharedLongHoState(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
      });
    }

    if (url.pathname === "/api/longho/bet" && request.method === "POST") {
      return handleSharedLongHoBet(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/vesocao" && request.method === "GET") {
      return new Response(VESOCAO_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/vesocao/buy" && request.method === "POST") {
      return handleVeSoCaoBuy(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/penalty" && request.method === "GET") {
      return new Response(PENALTY_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/penalty/shoot" && request.method === "POST") {
      return handlePenaltyShoot(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/xocdia" && request.method === "GET") {
      const cfg = await loadBotConfig(env);
      const chieuUrl = cfg.chieu_bg_url || DEFAULT_CONFIG.chieu_bg_url;
      const html = XOCDIA_WEBAPP_HTML.replace("__CHIEU_BG_URL__", chieuUrl);
      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/xocdia/state" && request.method === "POST") {
      return handleSharedXocDiaState(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
      });
    }

    if (url.pathname === "/api/xocdia/bet" && request.method === "POST") {
      return handleSharedXocDiaBet(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/lode" && request.method === "GET") {
      return new Response(LODE_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname.startsWith("/api/lode/") && request.method === "POST") {
      return handleLodeApi(url.pathname, request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/api/taixiu" && request.method === "POST") {
      return handleMiniAppTaiXiu(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

    if (url.pathname === "/bo" && request.method === "GET") {
      return new Response(BO_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/bo/state" && request.method === "POST") {
      return handleSharedBoState(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
      });
    }

    if (url.pathname === "/api/bo/bet" && request.method === "POST") {
      return handleSharedBoBet(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
      });
    }

    if (url.pathname === "/xidach" && request.method === "GET") {
      return new Response(XIDACH_WEBAPP_HTML, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/api/xidach/settle" && request.method === "POST") {
      return handleXiDachSettle(request, env, {
        loadBotConfig,
        getUserBalance,
        setUserBalance,
        extractVerifiedTelegramUserId,
        isAdmin,
      });
    }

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

        const normalizedCmd = text.replace(/\s+/g, " ").trim();
        const username = update.message.from.username || "";
        if (
          /^\/start(@\w+)?(\s|$)/i.test(normalizedCmd) ||
          normalizedCmd === "Bắt đầu" ||
          normalizedCmd.toLowerCase() === "bắt đầu" ||
          normalizedCmd.toLowerCase() === "start"
        ) {
          await handleStartCommand(chatId, userId, username, origin, config, env, botToken);
        } else {
          await handleReplyKeyboardSelection(chatId, userId, username, normalizedCmd, config, env, botToken, origin);
        }
      }

      // 2. Xử lý khi người chơi bấm các nút Inline dưới tin nhắn
      if (update.callback_query) {
        await handleCallbackQuery(update.callback_query, origin, config, env, botToken);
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
let CACHED_BOT_CONFIG = null;
let CACHED_BOT_CONFIG_AT = 0;

async function loadBotConfig(env) {
  if (!env.BOT_KV) {
    return DEFAULT_CONFIG;
  }
  const now = Date.now();
  if (CACHED_BOT_CONFIG && now - CACHED_BOT_CONFIG_AT < 15000) {
    return CACHED_BOT_CONFIG;
  }
  try {
    const savedConfig = await env.BOT_KV.get("BOT_CONFIG", { type: "json" });
    CACHED_BOT_CONFIG = savedConfig ? { ...DEFAULT_CONFIG, ...savedConfig } : DEFAULT_CONFIG;
    CACHED_BOT_CONFIG_AT = now;
    return CACHED_BOT_CONFIG;
  } catch (e) {}
  return CACHED_BOT_CONFIG || DEFAULT_CONFIG;
}

const MEMORY_BALANCE_STORE = new Map();
const MEMORY_BALANCE_TS = new Map();

async function getUserBalance(userId, config, env) {
  const uid = String(userId || "guest_demo");
  const fallback = config.default_balance || 1000000;
  const cachedTs = MEMORY_BALANCE_TS.get(uid) || 0;
  if (MEMORY_BALANCE_STORE.has(uid) && Date.now() - cachedTs < 15000) {
    return MEMORY_BALANCE_STORE.get(uid);
  }
  if (!env.BOT_KV) {
    if (!MEMORY_BALANCE_STORE.has(uid)) {
      MEMORY_BALANCE_STORE.set(uid, fallback);
      MEMORY_BALANCE_TS.set(uid, Date.now());
    }
    return MEMORY_BALANCE_STORE.get(uid);
  }
  try {
    const raw = await env.BOT_KV.get(`USER_BAL_${uid}`, "text");
    if (raw === null) {
      await env.BOT_KV.put(`USER_BAL_${uid}`, String(fallback));
      MEMORY_BALANCE_STORE.set(uid, fallback);
      MEMORY_BALANCE_TS.set(uid, Date.now());
      return fallback;
    }
    const val = parseInt(raw, 10) || 0;
    MEMORY_BALANCE_STORE.set(uid, val);
    MEMORY_BALANCE_TS.set(uid, Date.now());
    return val;
  } catch (e) {
    return MEMORY_BALANCE_STORE.has(uid) ? MEMORY_BALANCE_STORE.get(uid) : fallback;
  }
}

async function setUserBalance(userId, newBalance, env) {
  const uid = String(userId || "guest_demo");
  const cleanBal = Math.max(0, Math.floor(newBalance));
  MEMORY_BALANCE_STORE.set(uid, cleanBal);
  MEMORY_BALANCE_TS.set(uid, Date.now());
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_BAL_${uid}`, String(cleanBal));
  } catch (e) {}
}

const MEMORY_USER_BANK_STORE = new Map();
const MEMORY_DEPOSIT_CONFIRMED_SET = new Set();
const MEMORY_USER_STEP_STORE = new Map();

function removeVietnameseTones(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function getUserBankInfo(userId, env) {
  const uid = String(userId || "guest_demo");
  if (env.BOT_KV) {
    try {
      const saved = await env.BOT_KV.get(`USER_BANK_${uid}`, { type: "json" });
      if (saved && saved.accountNumber && saved.accountName) {
        return saved;
      }
    } catch (e) {}
  }
  return MEMORY_USER_BANK_STORE.get(uid) || null;
}

async function setUserBankInfo(userId, bankInfo, env) {
  const uid = String(userId || "guest_demo");
  MEMORY_USER_BANK_STORE.set(uid, bankInfo);
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_BANK_${uid}`, JSON.stringify(bankInfo));
  } catch (e) {}
}

async function getUserStep(userId, env) {
  const uid = String(userId || "guest_demo");
  if (env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(`USER_STEP_${uid}`, { type: "json" });
      if (raw && typeof raw === "object") return raw;
    } catch (e) {}
  }
  return MEMORY_USER_STEP_STORE.get(uid) || null;
}

async function setUserStep(userId, stepObj, env) {
  const uid = String(userId || "guest_demo");
  if (!stepObj) {
    MEMORY_USER_STEP_STORE.delete(uid);
    if (env.BOT_KV) {
      try { await env.BOT_KV.delete(`USER_STEP_${uid}`); } catch (e) {}
    }
    return;
  }
  MEMORY_USER_STEP_STORE.set(uid, stepObj);
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_STEP_${uid}`, JSON.stringify(stepObj), { expirationTtl: 900 });
  } catch (e) {}
}

function isAdmin(userId, env) {
  const uid = String(userId);
  if (uid === PRIMARY_ADMIN_ID) return true;
  if (!env.ADMIN_IDS) return false;
  const adminList = env.ADMIN_IDS.split(",").map((id) => id.trim());
  return adminList.includes(uid);
}



// =========================================================================
// HỆ THỐNG THUẬT TOÁN LÔI CUỐN (1: SUÝT TRÚNG, 2: MỒI TÂN THỦ & PITY, 4: COMBO CHUỖI)
// =========================================================================
const MEMORY_ENGAGEMENT_STORE = new Map();

async function getUserEngagementProfile(userId, env) {
  const uid = String(userId || "guest_demo");
  if (MEMORY_ENGAGEMENT_STORE.has(uid)) {
    return MEMORY_ENGAGEMENT_STORE.get(uid);
  }
  const defaultProfile = {
    totalPlays: 0,
    winStreak: 0,
    loseStreak: 0,
    lastPlayAt: 0,
  };
  if (env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(`USER_ENGAGE_${uid}`, { type: "json" });
      if (raw && typeof raw === "object") {
        const merged = { ...defaultProfile, ...raw };
        MEMORY_ENGAGEMENT_STORE.set(uid, merged);
        return merged;
      }
    } catch (e) {}
  }
  MEMORY_ENGAGEMENT_STORE.set(uid, defaultProfile);
  return defaultProfile;
}

async function saveUserEngagementProfile(userId, profile, env) {
  const uid = String(userId || "guest_demo");
  MEMORY_ENGAGEMENT_STORE.set(uid, profile);
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(`USER_ENGAGE_${uid}`, JSON.stringify(profile), {
      expirationTtl: 86400 * 7,
    });
  } catch (e) {}
}

function getComboMultiplier(winStreak, lastPlayAt) {
  const now = Date.now();
  // Nghỉ quá 45 giây reset chuỗi combo để giữ nhịp độ nhanh (Thuật toán 4)
  if (lastPlayAt > 0 && now - lastPlayAt > 45000) {
    return 1.0;
  }
  if (winStreak >= 5) return 1.25;
  if (winStreak >= 3) return 1.15;
  if (winStreak >= 2) return 1.08;
  return 1.0;
}

// Thuật toán 2: Quyết định có kích hoạt mồi tân thủ (3-5 lượt đầu) hoặc bảo hiểm chuỗi thua (loseStreak >= 4)
function shouldTriggerRetentionBoost(profile) {
  const plays = Number(profile.totalPlays || 0);
  const loseStreak = Number(profile.loseStreak || 0);
  // Tân thủ 4 lượt đầu: tỷ lệ hỗ trợ thắng 75%
  if (plays < 4) {
    return Math.random() < 0.75;
  }
  // Bảo hiểm Pity khi thua 4 ván liên tiếp: 85% cứu thua ván thứ 5
  if (loseStreak >= 4) {
    return Math.random() < 0.85;
  }
  return false;
}

async function recordGameOutcome(userId, isWin, env) {
  const profile = await getUserEngagementProfile(userId, env);
  const now = Date.now();
  const expiredCombo = profile.lastPlayAt > 0 && now - profile.lastPlayAt > 45000;
  profile.totalPlays = (profile.totalPlays || 0) + 1;
  if (isWin) {
    profile.winStreak = expiredCombo ? 1 : (profile.winStreak || 0) + 1;
    profile.loseStreak = 0;
  } else {
    profile.winStreak = 0;
    profile.loseStreak = (profile.loseStreak || 0) + 1;
  }
  profile.lastPlayAt = now;
  await saveUserEngagementProfile(userId, profile, env);
  return {
    profile,
    comboMult: getComboMultiplier(profile.winStreak, now),
  };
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
async function handleStartCommand(chatId, userId, username, origin, config, env, botToken) {
  const taixiuUrl = `${origin}/webapp?uid=${encodeURIComponent(String(userId))}&v=${Date.now()}`;
  const replyKb = buildReplyKeyboard(config, origin, userId);

  // Kiểm tra nếu người chơi mới khởi tạo tài khoản lần đầu -> gửi thông báo về nhóm riêng tư
  const uidStr = String(userId);
  let isBrandNewUser = false;
  if (env.BOT_KV) {
    try {
      const existed = await env.BOT_KV.get(`USER_BAL_${uidStr}`, "text");
      if (existed === null) {
        isBrandNewUser = true;
      }
    } catch (e) {}
  }
  const initBal = await getUserBalance(userId, config, env);
  if (isBrandNewUser) {
    const bankInfo = await getUserBankInfo(userId, env);
    await notifyPrivateGroupNewAccount(userId, username, bankInfo, initBal, botToken);
  }

  await Promise.allSettled([
    callTelegram(
      "setMyCommands",
      {
        commands: [
          { command: "start", description: "Bắt đầu / Mở sảnh Game Bài Hub" },
          { command: "games", description: "Mở danh sách trò chơi" },
          { command: "account", description: "Xem thông tin tài khoản & số dư" },
        ],
      },
      botToken
    ),
    callTelegram(
      "setChatMenuButton",
      {
        chat_id: chatId,
        menu_button: {
          type: "commands",
        },
      },
      botToken
    ),
  ]);

  let sentWelcome = false;
  if (config.banner_url) {
    try {
      const photoRes = await callTelegram(
        "sendPhoto",
        {
          chat_id: chatId,
          photo: config.banner_url,
          caption: config.welcome_caption,
          parse_mode: "HTML",
          reply_markup: {
            keyboard: replyKb,
            resize_keyboard: true,
            is_persistent: true,
          },
        },
        botToken,
        4500
      );
      if (photoRes && photoRes.ok) {
        sentWelcome = true;
      }
    } catch (e) {}
  }

  if (!sentWelcome) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: config.welcome_caption,
        parse_mode: "HTML",
        reply_markup: {
          keyboard: replyKb,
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
        inline_keyboard: buildInlineKeyboard(config, origin, userId),
      },
    },
    botToken
  );
}

// =========================================================================
// XỬ LÝ KHI NGƯỜI CHƠI BẤM 6 NÚT CHỨC NĂNG DƯỚI BÀN PHÍM
// =========================================================================
async function handleReplyKeyboardSelection(chatId, userId, username, text, config, env, botToken, origin) {
  if (origin && userId) {
    await callTelegram(
      "setChatMenuButton",
      {
        chat_id: chatId,
        menu_button: {
          type: "commands",
        },
      },
      botToken
    ).catch(() => {});
  }

  if (text === "📋 Danh sách game" || text === "Danh sách game" || /^\/games(@\w+)?$/i.test(text)) {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: config.menu_prompt || "⚡ Chọn trò chơi hoặc chức năng bên dưới:",
        reply_markup: {
          inline_keyboard: buildInlineKeyboard(config, origin, userId),
        },
      },
      botToken
    );
    return;
  }

  if (/^\/account(@\w+)?$/i.test(text)) {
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

  if (text === "👤 Tài Khoản") {
    const bal = await getUserBalance(userId, config, env);
    const bankInfo = await getUserBankInfo(userId, env);
    const bankLine = bankInfo
      ? `🏦 Ngân hàng liên kết: <b>${bankInfo.bankName}</b> - <code>${bankInfo.accountNumber}</code> (${bankInfo.accountName})`
      : "🏦 Ngân hàng liên kết: <i>Chưa liên kết</i>";
    const kvWarning = !env.BOT_KV
      ? "\n⚠️ <i>Chưa gắn KV (BOT_KV) trên Cloudflare nên dữ liệu chưa lưu đồng bộ.</i>"
      : "";
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "👤 <b>THÔNG TIN TÀI KHOẢN</b>",
          "━━━━━━━━━━━━━━━━━━",
          `🆔 ID người chơi: <code>${userId}</code>`,
          `💰 Số dư hiện tại: <b>${bal.toLocaleString("vi-VN")}đ</b>`,
          bankLine + kvWarning,
        ].join("\n"),
        parse_mode: "HTML",
      },
      botToken
    );
    return;
  }

  // =========================================================================
  // NÚT 🏦 NGÂN HÀNG: Hiển thị 2 nút [🏦 Ngân Hàng] và [📱 Ví Điện Tử]
  // =========================================================================
  if (text === "🏦 Ngân Hàng") {
    await setUserStep(userId, null, env);
    await sendBankHubMenu(chatId, userId, env, botToken, false);
    return;
  }

  // =========================================================================
  // NÚT 💳 NẠP TIỀN:
  // - Lần đầu chưa liên kết -> Bắt buộc liên kết trước -> Chuyển sang giao diện Ngân Hàng
  // - Đã liên kết rồi -> Vào thẳng mục nhập số tiền nạp
  // =========================================================================
  if (text === "💳 Nạp Tiền") {
    await setUserStep(userId, null, env);
    const bankInfo = await getUserBankInfo(userId, env);
    if (!bankInfo) {
      await sendBankHubMenu(chatId, userId, env, botToken, true);
      return;
    }
    await promptDepositAmount(chatId, userId, bankInfo, config, env, botToken);
    return;
  }

  // =========================================================================
  // NÚT 💸 RÚT TIỀN: Kiểm tra liên kết ngân hàng & nhập số tiền rút để Admin duyệt
  // =========================================================================
  if (text === "💸 Rút Tiền") {
    await setUserStep(userId, null, env);
    const bankInfo = await getUserBankInfo(userId, env);
    if (!bankInfo) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: "⚠️ Bạn chưa liên kết tài khoản ngân hàng. Vui lòng liên kết trước khi rút tiền:",
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [[{ text: "🏦 Liên kết Ngân Hàng", callback_data: "bank_select_bank" }]],
          },
        },
        botToken
      );
      return;
    }
    const bal = await getUserBalance(userId, config, env);
    if (bal < 50000) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: `⚠️ Số dư hiện tại: <b>${bal.toLocaleString("vi-VN")}đ</b>. Số tiền rút tối thiểu là <b>50.000đ</b>.`,
          parse_mode: "HTML",
        },
        botToken
      );
      return;
    }
    await setUserStep(userId, { step: "WITHDRAW_ENTER_AMOUNT" }, env);
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "💸 <b>YÊU CẦU RÚT TIỀN</b>",
          "━━━━━━━━━━━━━━━━━━",
          `💰 Số dư khả dụng: <b>${bal.toLocaleString("vi-VN")}đ</b>`,
          `🏦 Nhận về: <b>${bankInfo.bankName}</b> - <code>${bankInfo.accountNumber}</code> (${bankInfo.accountName})`,
          "",
          "✍️ Nhập <b>số tiền muốn rút</b> (tối thiểu <code>50000</code>):",
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              { text: "100K", callback_data: "withdraw_quick_100000" },
              { text: "200K", callback_data: "withdraw_quick_200000" },
              { text: "500K", callback_data: "withdraw_quick_500000" },
              { text: "Rút hết", callback_data: "withdraw_quick_ALL" },
            ],
            [{ text: "❌ Hủy", callback_data: "bank_cancel_step" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  // =========================================================================
  // XỬ LÝ NHẬP LIỆU NGẮN GỌN (NGÂN HÀNG / NẠP TIỀN)
  // =========================================================================
  const currentStep = await getUserStep(userId, env);
  if (currentStep) {
    if (currentStep.step === "LINK_BANK_NAME") {
      const bankName = text.toUpperCase();
      if (bankName.length < 2 || bankName.length > 50) {
        await callTelegram("sendMessage", { chat_id: chatId, text: "⚠️ Nhập lại <b>Tên ngân hàng</b>:" , parse_mode: "HTML" }, botToken);
        return;
      }
      await setUserStep(userId, { step: "LINK_BANK_ACCOUNT", bankName }, env);
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: `2️⃣ Nhập <b>Số tài khoản</b>:`,
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: "❌ Hủy", callback_data: "bank_cancel_step" }]] },
        },
        botToken
      );
      return;
    }

    if (currentStep.step === "LINK_BANK_ACCOUNT") {
      const accountNumber = text.replace(/[^0-9a-zA-Z]/g, "").toUpperCase();
      if (accountNumber.length < 6 || accountNumber.length > 25) {
        await callTelegram("sendMessage", { chat_id: chatId, text: "⚠️ Nhập lại <b>Số tài khoản</b>:", parse_mode: "HTML" }, botToken);
        return;
      }
      await setUserStep(userId, { step: "LINK_BANK_HOLDER", bankName: currentStep.bankName, accountNumber }, env);
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: `3️⃣ Nhập <b>Họ và tên</b>:`,
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: "❌ Hủy", callback_data: "bank_cancel_step" }]] },
        },
        botToken
      );
      return;
    }

    if (currentStep.step === "LINK_BANK_HOLDER") {
      const cleanName = removeVietnameseTones(text).toUpperCase();
      if (cleanName.length < 3 || cleanName.length > 60) {
        await callTelegram("sendMessage", { chat_id: chatId, text: "⚠️ Nhập lại <b>Họ và tên</b>:", parse_mode: "HTML" }, botToken);
        return;
      }
      const savedBank = {
        type: "BANK",
        bankName: currentStep.bankName,
        accountNumber: currentStep.accountNumber,
        accountName: cleanName,
        linkedAt: Date.now(),
      };
      await setUserBankInfo(userId, savedBank, env);
      await setUserStep(userId, null, env);

      const curBalAfterLink = await getUserBalance(userId, config, env);
      await notifyPrivateGroupNewAccount(userId, username, savedBank, curBalAfterLink, botToken);

      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: [
            "✅ <b>ĐÃ LƯU NGÂN HÀNG</b>",
            `• <b>${savedBank.bankName}</b> | <code>${savedBank.accountNumber}</code>`,
            `• <b>${savedBank.accountName}</b>`,
          ].join("\n"),
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [[{ text: "💳 Nạp Tiền Ngay", callback_data: "deposit_open_now" }]],
          },
        },
        botToken
      );
      return;
    }

    if (currentStep.step === "DEPOSIT_ENTER_AMOUNT") {
      const amount = parseInt(text.replace(/[^0-9]/g, ""), 10) || 0;
      const minDeposit = config.min_deposit_amount || 10000;
      if (amount < minDeposit) {
        await callTelegram(
          "sendMessage",
          { chat_id: chatId, text: `⚠️ Tối thiểu <b>${minDeposit.toLocaleString("vi-VN")}đ</b>. Nhập lại số tiền:`, parse_mode: "HTML" },
          botToken
        );
        return;
      }
      const bankInfo = await getUserBankInfo(userId, env);
      if (!bankInfo) {
        await setUserStep(userId, null, env);
        await sendBankHubMenu(chatId, userId, env, botToken, true);
        return;
      }
      await setUserStep(userId, null, env);
      await sendDepositQrInvoice(chatId, userId, amount, bankInfo, config, botToken);
      return;
    }

    if (currentStep.step === "WITHDRAW_ENTER_AMOUNT") {
      const amount = parseInt(text.replace(/[^0-9]/g, ""), 10) || 0;
      const minWithdraw = 50000;
      const curBal = await getUserBalance(userId, config, env);
      if (amount < minWithdraw) {
        await callTelegram(
          "sendMessage",
          { chat_id: chatId, text: `⚠️ Số tiền rút tối thiểu là <b>${minWithdraw.toLocaleString("vi-VN")}đ</b>. Nhập lại số tiền:`, parse_mode: "HTML" },
          botToken
        );
        return;
      }
      if (amount > curBal) {
        await callTelegram(
          "sendMessage",
          { chat_id: chatId, text: `⚠️ Số dư không đủ (hiện có <b>${curBal.toLocaleString("vi-VN")}đ</b>). Nhập lại số tiền:`, parse_mode: "HTML" },
          botToken
        );
        return;
      }
      const bankInfo = await getUserBankInfo(userId, env);
      if (!bankInfo) {
        await setUserStep(userId, null, env);
        await sendBankHubMenu(chatId, userId, env, botToken, true);
        return;
      }
      await setUserStep(userId, null, env);
      const balanceAfter = Math.max(0, curBal - amount);
      await setUserBalance(userId, balanceAfter, env);
      const withdrawId = "RUT" + Date.now().toString().slice(-8);

      await notifyAdminWithdrawRequest(withdrawId, userId, username, amount, balanceAfter, bankInfo, botToken);

      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: [
            "✅ <b>ĐÃ GỬI LỆNH RÚT TIỀN</b>",
            "━━━━━━━━━━━━━━━━━━",
            `🔖 Mã lệnh: <code>${withdrawId}</code>`,
            `💸 Số tiền rút: <b>${amount.toLocaleString("vi-VN")}đ</b>`,
            `🏦 Ngân hàng: <b>${bankInfo.bankName}</b> - <code>${bankInfo.accountNumber}</code> (${bankInfo.accountName})`,
            `💰 Số dư còn lại: <b>${balanceAfter.toLocaleString("vi-VN")}đ</b>`,
            "⏳ <i>Lệnh rút đang chờ Admin duyệt và chuyển khoản.</i>",
          ].join("\n"),
          parse_mode: "HTML",
        },
        botToken
      );
      return;
    }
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
// GIAO DIỆN NGÂN HÀNG & NẠP TIỀN (NGẮN GỌN - NHANH)
// =========================================================================
async function sendBankHubMenu(chatId, userId, env, botToken, requiredForFirstDeposit = false) {
  const bankInfo = await getUserBankInfo(userId, env);
  const textMsg = requiredForFirstDeposit
    ? "⚠️ <b>Cần liên kết ngân hàng trước khi nạp lần đầu:</b>"
    : bankInfo
    ? `🏦 <b>${bankInfo.bankName}</b> | <code>${bankInfo.accountNumber}</code> | <b>${bankInfo.accountName}</b>`
    : "🏦 <b>Chọn phương thức liên kết:</b>";

  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: textMsg,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "🏦 Ngân Hàng", callback_data: "bank_select_bank" },
            { text: "📱 Ví Điện Tử", callback_data: "bank_select_ewallet" },
          ],
        ],
      },
    },
    botToken
  );
}

async function promptDepositAmount(chatId, userId, bankInfo, config, env, botToken) {
  await setUserStep(userId, { step: "DEPOSIT_ENTER_AMOUNT" }, env);
  await callTelegram(
    "sendMessage",
    {
      chat_id: chatId,
      text: "💳 <b>Nhập số tiền nạp</b> (VD: <code>100000</code>) hoặc chọn nhanh:",
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "50K", callback_data: "deposit_quick_50000" },
            { text: "100K", callback_data: "deposit_quick_100000" },
            { text: "200K", callback_data: "deposit_quick_200000" },
            { text: "500K", callback_data: "deposit_quick_500000" },
          ],
          [{ text: "❌ Hủy", callback_data: "bank_cancel_step" }],
        ],
      },
    },
    botToken
  );
}

async function sendDepositQrInvoice(chatId, userId, amount, bankInfo, config, botToken) {
  const bankBin = config.deposit_bank_bin || "970422";
  const recvBankName = config.deposit_bank_name || "MB BANK";
  const recvAccount = config.deposit_account_number || "0123456789";
  const recvHolder = config.deposit_account_name || "GAME BAI HUB";

  const holderClean = removeVietnameseTones(bankInfo.accountName).toUpperCase();
  const transferContent = `${holderClean} chuyen tien`;

  const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(bankBin)}-${encodeURIComponent(
    recvAccount
  )}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(
    transferContent
  )}&accountName=${encodeURIComponent(recvHolder)}`;

  const caption = [
    `🏦 Ngân hàng: <b>${recvBankName}</b>`,
    `🔢 STK: <code>${recvAccount}</code> (${recvHolder})`,
    `💰 Số tiền: <b>${amount.toLocaleString("vi-VN")}đ</b>`,
    `📝 Nội dung: <code>${transferContent}</code>`,
  ].join("\n");

  const depId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const kb = {
    inline_keyboard: [
      [{ text: "✅ Đã chuyển tiền", callback_data: `deposit_confirm_${depId}_${amount}` }],
    ],
  };

  let sentPhoto = false;
  try {
    const photoRes = await callTelegram(
      "sendPhoto",
      { chat_id: chatId, photo: qrUrl, caption, parse_mode: "HTML", reply_markup: kb },
      botToken,
      7000
    );
    if (photoRes && photoRes.ok) sentPhoto = true;
  } catch (e) {}

  if (!sentPhoto) {
    await callTelegram(
      "sendMessage",
      { chat_id: chatId, text: caption + `\n🔗 QR: ${qrUrl}`, parse_mode: "HTML", reply_markup: kb },
      botToken
    );
  }
}

// =========================================================================
// XỬ LÝ TOÀN BỘ NÚT BẤM INLINE CỦA TOÀN BỘ 9 TRÒ CHƠI
// =========================================================================
async function handleCallbackQuery(callbackQuery, origin, config, env, botToken) {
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

  // =========================================================================
  // XỬ LÝ CÁC NÚT INLINE CỦA NGÂN HÀNG & NẠP TIỀN (NGẮN GỌN)
  // =========================================================================
  if (data === "bank_select_bank" || data === "bank_select_bank_dep") {
    await setUserStep(userId, { step: "LINK_BANK_NAME" }, env);
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: "1️⃣ Nhập <b>Tên ngân hàng</b> (VD: MB Bank, VCB...):",
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "❌ Hủy", callback_data: "bank_cancel_step" }]] },
      },
      botToken
    );
    return;
  }

  if (data === "bank_select_ewallet") {
    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: "📱 Ví điện tử đang bảo trì. Vui lòng chọn <b>🏦 Ngân Hàng</b>.",
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "🏦 Liên kết Ngân Hàng", callback_data: "bank_select_bank" }]] },
      },
      botToken
    );
    return;
  }

  if (data === "bank_cancel_step") {
    await setUserStep(userId, null, env);
    await callTelegram("sendMessage", { chat_id: chatId, text: "❌ Đã hủy." }, botToken);
    return;
  }

  if (data === "deposit_open_now") {
    const bankInfo = await getUserBankInfo(userId, env);
    if (!bankInfo) {
      await sendBankHubMenu(chatId, userId, env, botToken, true);
      return;
    }
    await promptDepositAmount(chatId, userId, bankInfo, config, env, botToken);
    return;
  }

  if (data.startsWith("deposit_quick_")) {
    const amount = parseInt(data.replace("deposit_quick_", ""), 10) || 100000;
    const bankInfo = await getUserBankInfo(userId, env);
    if (!bankInfo) {
      await sendBankHubMenu(chatId, userId, env, botToken, true);
      return;
    }
    await setUserStep(userId, null, env);
    await sendDepositQrInvoice(chatId, userId, amount, bankInfo, config, botToken);
    return;
  }

  if (data.startsWith("deposit_confirm_")) {
    const rawRest = data.replace("deposit_confirm_", "");
    const parts = rawRest.split("_");
    const depId = parts.length >= 2 ? parts[0] : `${chatId}_${messageId}`;
    const amount = parseInt(parts.length >= 2 ? parts[1] : parts[0], 10) || 0;
    const lockKey = `DEP_LOCK_${depId}`;

    // Xóa tin nhắn hóa đơn QR (hoặc xóa nút bấm) ngay khi nhấn để không bấm lại được
    const delRes = await callTelegram(
      "deleteMessage",
      {
        chat_id: chatId,
        message_id: messageId,
      },
      botToken
    ).catch(() => null);

    if (!delRes || !delRes.ok) {
      await callTelegram(
        "editMessageReplyMarkup",
        {
          chat_id: chatId,
          message_id: messageId,
          reply_markup: { inline_keyboard: [] },
        },
        botToken
      ).catch(() => {});
    }

    // Khóa chống bấm lặp (cả RAM & Cloudflare KV)
    if (MEMORY_DEPOSIT_CONFIRMED_SET.has(lockKey)) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: "⚠️ Giao dịch này đã được xác nhận trước đó, vui lòng không bấm lại!",
        },
        botToken
      );
      return;
    }
    if (env.BOT_KV) {
      try {
        const already = await env.BOT_KV.get(lockKey, "text");
        if (already) {
          MEMORY_DEPOSIT_CONFIRMED_SET.add(lockKey);
          await callTelegram(
            "sendMessage",
            {
              chat_id: chatId,
              text: "⚠️ Giao dịch này đã được xác nhận trước đó, vui lòng không bấm lại!",
            },
            botToken
          );
          return;
        }
        await env.BOT_KV.put(lockKey, "1", { expirationTtl: 86400 });
      } catch (e) {}
    }
    MEMORY_DEPOSIT_CONFIRMED_SET.add(lockKey);

    const username = callbackQuery.from.username || "";
    const bankInfo = await getUserBankInfo(userId, env);
    const curBal = await getUserBalance(userId, config, env);

    await notifyPrivateGroupDeposit(userId, username, amount, bankInfo, curBal, botToken);

    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: `⏳ Đã gửi thông báo nạp <b>${amount.toLocaleString("vi-VN")}đ</b>. Hệ thống sẽ kiểm tra và cộng tiền ngay!`,
        parse_mode: "HTML",
      },
      botToken
    );
    return;
  }

  // Nút chọn nhanh số tiền rút
  if (data.startsWith("withdraw_quick_")) {
    const rawVal = data.replace("withdraw_quick_", "");
    const curBal = await getUserBalance(userId, config, env);
    const amount = rawVal === "ALL" ? curBal : (parseInt(rawVal, 10) || 0);
    if (amount < 50000 || amount > curBal) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: `⚠️ Số dư hiện có <b>${curBal.toLocaleString("vi-VN")}đ</b> (tối thiểu rút 50.000đ).`,
          parse_mode: "HTML",
        },
        botToken
      );
      return;
    }
    const bankInfo = await getUserBankInfo(userId, env);
    if (!bankInfo) {
      await sendBankHubMenu(chatId, userId, env, botToken, true);
      return;
    }
    await setUserStep(userId, null, env);
    const balanceAfter = Math.max(0, curBal - amount);
    await setUserBalance(userId, balanceAfter, env);
    const withdrawId = "RUT" + Date.now().toString().slice(-8);
    const username = callbackQuery.from.username || "";

    await notifyAdminWithdrawRequest(withdrawId, userId, username, amount, balanceAfter, bankInfo, botToken);

    await callTelegram(
      "sendMessage",
      {
        chat_id: chatId,
        text: [
          "✅ <b>ĐÃ GỬI LỆNH RÚT TIỀN</b>",
          "━━━━━━━━━━━━━━━━━━",
          `🔖 Mã lệnh: <code>${withdrawId}</code>`,
          `💸 Số tiền rút: <b>${amount.toLocaleString("vi-VN")}đ</b>`,
          `🏦 Ngân hàng: <b>${bankInfo.bankName}</b> - <code>${bankInfo.accountNumber}</code> (${bankInfo.accountName})`,
          `💰 Số dư còn lại: <b>${balanceAfter.toLocaleString("vi-VN")}đ</b>`,
          "⏳ <i>Lệnh rút đang chờ Admin duyệt và chuyển khoản.</i>",
        ].join("\n"),
        parse_mode: "HTML",
      },
      botToken
    );
    return;
  }

  // =========================================================================
  // ADMIN DUYỆT / TỪ CHỐI LỆNH RÚT TIỀN (CHỈ ID 7712003704 ĐƯỢC BẤM)
  // =========================================================================
  if (data.startsWith("adm_wd_ok_") || data.startsWith("adm_wd_no_")) {
    if (String(userId) !== PRIMARY_ADMIN_ID) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: "⛔ Chỉ Admin chính mới có quyền duyệt lệnh rút tiền!",
        },
        botToken
      );
      return;
    }

    const parts = data.split("_");
    const isApprove = parts[2] === "ok";
    const withdrawId = parts[3];
    const targetUserId = parts[4];
    const amount = parseInt(parts[5], 10) || 0;
    const vnTime = new Date().toLocaleTimeString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

    if (isApprove) {
      const updatedMsg =
        (callbackQuery.message.text || "") +
        `\n\n✅ <b>ADMIN ĐÃ DUYỆT RÚT TIỀN</b> lúc ${vnTime}`;
      await callTelegram(
        "editMessageText",
        {
          chat_id: chatId,
          message_id: messageId,
          text: updatedMsg,
          parse_mode: "HTML",
        },
        botToken
      );
      await callTelegram(
        "sendMessage",
        {
          chat_id: targetUserId,
          text: [
            "🎉 <b>LỆNH RÚT TIỀN ĐÃ ĐƯỢC DUYỆT!</b>",
            `🔖 Mã lệnh: <code>${withdrawId}</code>`,
            `💸 Số tiền: <b>${amount.toLocaleString("vi-VN")}đ</b>`,
            "✅ Tiền đã được chuyển về tài khoản ngân hàng của bạn.",
          ].join("\n"),
          parse_mode: "HTML",
        },
        botToken
      ).catch(() => {});
    } else {
      const curTargetBal = await getUserBalance(targetUserId, config, env);
      const refundedBal = curTargetBal + amount;
      await setUserBalance(targetUserId, refundedBal, env);

      const updatedMsg =
        (callbackQuery.message.text || "") +
        `\n\n❌ <b>ADMIN ĐÃ TỪ CHỐI & HOÀN ${amount.toLocaleString("vi-VN")}đ</b> lúc ${vnTime}`;
      await callTelegram(
        "editMessageText",
        {
          chat_id: chatId,
          message_id: messageId,
          text: updatedMsg,
          parse_mode: "HTML",
        },
        botToken
      );
      await callTelegram(
        "sendMessage",
        {
          chat_id: targetUserId,
          text: [
            "❌ <b>LỆNH RÚT TIỀN BỊ TỪ CHỐI</b>",
            `🔖 Mã lệnh: <code>${withdrawId}</code>`,
            `💰 Hệ thống đã hoàn lại <b>+${amount.toLocaleString("vi-VN")}đ</b> vào số dư của bạn.`,
            `💳 Số dư hiện tại: <b>${refundedBal.toLocaleString("vi-VN")}đ</b>`,
          ].join("\n"),
          parse_mode: "HTML",
        },
        botToken
      ).catch(() => {});
    }
    return;
  }

  // =========================================================================
  // ADMIN DUYỆT CỘNG TIỀN NẠP NHANH TỪ THÔNG BÁO NHÓM (CHỈ ID 7712003704)
  // =========================================================================
  if (data.startsWith("adm_dep_ok_") || data.startsWith("adm_dep_no_")) {
    if (String(userId) !== PRIMARY_ADMIN_ID) {
      await callTelegram(
        "sendMessage",
        {
          chat_id: chatId,
          text: "⛔ Chỉ Admin chính mới có quyền xác nhận nạp tiền!",
        },
        botToken
      );
      return;
    }

    const parts = data.split("_");
    const isApprove = parts[2] === "ok";
    const targetUserId = parts[3];
    const amount = parseInt(parts[4], 10) || 0;
    const vnTime = new Date().toLocaleTimeString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

    if (isApprove) {
      const curTargetBal = await getUserBalance(targetUserId, config, env);
      const newBal = curTargetBal + amount;
      await setUserBalance(targetUserId, newBal, env);

      const updatedMsg =
        (callbackQuery.message.text || "") +
        `\n\n✅ <b>ADMIN ĐÃ CỘNG +${amount.toLocaleString("vi-VN")}đ</b> lúc ${vnTime}`;
      await callTelegram(
        "editMessageText",
        {
          chat_id: chatId,
          message_id: messageId,
          text: updatedMsg,
          parse_mode: "HTML",
        },
        botToken
      );
      await callTelegram(
        "sendMessage",
        {
          chat_id: targetUserId,
          text: [
            "🎉 <b>NẠP TIỀN THÀNH CÔNG!</b>",
            `💵 Số tiền cộng: <b>+${amount.toLocaleString("vi-VN")}đ</b>`,
            `💰 Số dư mới: <b>${newBal.toLocaleString("vi-VN")}đ</b>`,
          ].join("\n"),
          parse_mode: "HTML",
        },
        botToken
      ).catch(() => {});
    } else {
      const updatedMsg =
        (callbackQuery.message.text || "") +
        `\n\n❌ <b>ADMIN ĐÃ TỪ CHỐI LỆNH NẠP</b> lúc ${vnTime}`;
      await callTelegram(
        "editMessageText",
        {
          chat_id: chatId,
          message_id: messageId,
          text: updatedMsg,
          parse_mode: "HTML",
        },
        botToken
      );
    }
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
          inline_keyboard: buildInlineKeyboard(config, origin, userId),
        },
      },
      botToken
    );
    return;
  }

  // =========================================================================
  // GAME 0: LÔ ĐỀ 3 MIỀN BẮC - TRUNG - NAM 🔢
  // =========================================================================
  if (data === "game_lode3mien") {
    const lodeText = [
      "🔢 <b>LÔ ĐỀ 3 MIỀN BẮC - TRUNG - NAM</b> 🔢",
      "",
      "📍 Mời bạn chọn đài xổ số kiến thiết muốn tham gia:",
    ].join("\n");

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: lodeText,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              { text: "🏛️ Miền Bắc", callback_data: "lode_region_MB" },
              { text: "🏖️ Miền Trung", callback_data: "lode_region_MT" },
              { text: "🌴 Miền Nam", callback_data: "lode_region_MN" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("lode_region_")) {
    const regionMap = {
      MB: "🏛️ MIỀN BẮC",
      MT: "🏖️ MIỀN TRUNG",
      MN: "🌴 MIỀN NAM",
    };
    const rCode = data.replace("lode_region_", "");
    const rName = regionMap[rCode] || rCode;

    await callTelegram(
      "editMessageText",
      {
        chat_id: chatId,
        message_id: messageId,
        text: [
          `🔢 <b>LÔ ĐỀ ${rName}</b>`,
          "",
          "🚧 <i>Bảng ghi số Lô Đề trực tuyến đang được hoàn thiện. Vui lòng chọn lại sau hoặc thử các trò chơi khác!</i>",
        ].join("\n"),
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "🔙 Chọn miền khác", callback_data: "game_lode3mien" }],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  // =========================================================================
  // GAME 1: TÀI XỈU 🎲 (XỬ LÝ TỪ MODULE ./taixiu.js)
  // =========================================================================
  if (data === "game_taixiu" || data === "tx_side_TAI" || data === "tx_side_XIU" || data.startsWith("tx_bet_")) {
    await handleTaiXiuCallback(data, chatId, messageId, userId, config, env, botToken, {
      getUserBalance,
      setUserBalance,
      resolveBetAmount,
      buildBetAmountKeyboard,
      callTelegram,
      sleep,
    });
    return;
  }

  // =========================================================================
  // GAME 2: XÓC ĐĨA ⚪ (XỬ LÝ TỪ MODULE ./xocdia.js)
  // =========================================================================
  if (data === "game_xocdia" || data.startsWith("xd_side_") || data.startsWith("xd_bet_")) {
    await handleXocDiaCallback(data, chatId, messageId, userId, config, env, botToken, {
      getUserBalance,
      setUserBalance,
      resolveBetAmount,
      buildBetAmountKeyboard,
      callTelegram,
    });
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
    const bullseyeRate = config.banbia_bullseye_rate || 2.0;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🎯 <b>GAME BẮN BIA - PHI TIÊU 🎯</b> 🎯",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống ném phi tiêu <b>🎯</b> vào bảng bia 6 vòng điểm.",
      `• 💥 <b>TRÚNG HỒNG TÂM Ở GIỮA (BULLSEYE):</b> Người chơi <b>THẮNG x${bullseyeRate}</b> tiền cược!`,
      "• <b>TRÚNG VÀNH NGOÀI / TRƯỢT BIA:</b> Thua tiền cược.",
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
    const strikeRate = config.bowling_strike_rate || 4.5;
    const balance = await getUserBalance(userId, config, env);
    const guideText = [
      "🎳 <b>GAME BOWLING - NÉM BÓNG HẠ PIN 🎳</b> 🎳",
      "",
      "📖 <b>Cách chơi:</b>",
      "• Hệ thống ném bóng <b>🎳</b> vào 6 chai pin trên đường băng.",
      `• 💥 <b>HẠ HẾT 6 CHAI (STRIKE!):</b> Người chơi <b>THẮNG x${strikeRate}</b> tiền cược!`,
      "• <b>CÒN CHAI / KHÔNG HẾT CHAI:</b> Thua tiền cược.",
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
// 3. LOGIC ĐÁ BÓNG ⚽️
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

  const engProf = await getUserEngagementProfile(userId, env);
  let effKick = kickValue;
  if (effKick < 3 && shouldTriggerRetentionBoost(engProf)) {
    effKick = 4; // Thuật toán 2: Mồi tân thủ / bảo hiểm thua giúp sút vào lưới
  } else if (effKick === 1 && Math.random() < 0.35) {
    effKick = 2; // Thuật toán 1: Suýt trúng (dội cột dọc/xà ngang)
  }

  const isGoal = effKick >= 3;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isGoal, env);
  const winAmount = isGoal ? Math.floor(amount * rate * comboMult) : 0;

  const netProfit = isGoal ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let shotDetail = "";
  if (effKick === 1) shotDetail = "❌ Sút bóng ra ngoài khung thành";
  else if (effKick === 2) shotDetail = "🥅 SUÝT VÀO! Bóng dội trúng xà ngang bật ra!";
  else if (effKick === 3) shotDetail = "⚽️ VÀO LƯỚI! (Cú sút chính diện)";
  else if (effKick === 4) shotDetail = "⚽️ VÀO LƯỚI! (Sút sệt hiểm hóc)";
  else shotDetail = "🔥 VÀO LƯỚI! (Siêu phẩm góc chữ A)";
  const comboNote = isGoal && comboMult > 1 ? ` | 🔥 Combo chuỗi ${newProf.winStreak} (x${comboMult})` : "";

  const summaryLines = [
    "⚽ <b>KẾT QUẢ PHIÊN ĐÁ BÓNG</b> ⚽",
    "━━━━━━━━━━━━━━━━━━",
    `🥅 Diễn biến: <b>${shotDetail}</b>`,
    `📊 Kết quả: <b>${isGoal ? "⚽️ VÀO LƯỚI (GOAL)" : "❌ KHÔNG VÀO"}${comboNote}</b>`,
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
// 4. LOGIC BẮN BIA 🎯 (TELEGRAM 🎯: 1=TRƯỢT, 2-5=VÀNH NGOÀI, 6=HỒNG TÂM GIỮA THẮNG X2)
// =========================================================================
async function playBanBiaRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const bullseyeRate = config.banbia_bullseye_rate || 2.0;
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
        `• Trúng hồng tâm giữa: <b>x${bullseyeRate}</b> | Vành ngoài / Trượt: <b>Thua</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const dartRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎯" }, botToken);
  const dartValue = dartRes?.result?.dice?.value || 1;

  await sleep(3200);

  const engProf = await getUserEngagementProfile(userId, env);
  let effDart = dartValue;
  if (effDart !== 6 && shouldTriggerRetentionBoost(engProf)) {
    effDart = 6; // Thuật toán 2
  } else if (effDart < 5 && Math.random() < 0.35) {
    effDart = 5; // Thuật toán 1: Suýt trúng hồng tâm (sát mép vòng trong cùng)
  }

  const isBullseye = effDart === 6;
  const isWin = isBullseye;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isWin, env);
  const winAmount = isWin ? Math.floor(amount * bullseyeRate * comboMult) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let dartDetail = "";
  if (effDart === 1) dartDetail = "❌ Phi tiêu bay trượt khỏi bia";
  else if (effDart === 5) dartDetail = "⚡ SUÝT HỒNG TÂM! Phi tiêu cắm sát mép tâm 1mm!";
  else if (effDart <= 4) dartDetail = `⚪ Trúng vành ngoài (Vòng ${effDart - 1})`;
  else dartDetail = "💥 CHÍNH XÁC HỒNG TÂM Ở GIỮA (BULLSEYE)!";
  const comboNote = isWin && comboMult > 1 ? ` | 🔥 Combo chuỗi ${newProf.winStreak} (x${comboMult})` : "";

  const summaryLines = [
    "🎯 <b>KẾT QUẢ PHIÊN BẮN BIA</b> 🎯",
    "━━━━━━━━━━━━━━━━━━",
    `🏹 Diễn biến: <b>${dartDetail}</b>`,
    `📊 Kết quả: <b>${isWin ? `💥 TRÚNG HỒNG TÂM GIỮA (X${bullseyeRate})${comboNote}` : "❌ TRÚNG VÀNH NGOÀI / TRƯỢT (THUA)"}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>BẠN ĐÃ THUA RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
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
// 5. LOGIC BÓNG RỔ 🏀 (TELEGRAM 🏀: VALUE 4 & 5 LÀ VÀO RỔ = THẮNG)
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

  const bballRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "🏀" }, botToken);
  const bballValue = bballRes?.result?.dice?.value || 1;

  await sleep(3600);

  const engProf = await getUserEngagementProfile(userId, env);
  let effBball = bballValue;
  if (effBball < 4 && shouldTriggerRetentionBoost(engProf)) {
    effBball = 5; // Thuật toán 2
  } else if (effBball < 3 && Math.random() < 0.35) {
    effBball = 3; // Thuật toán 1: Bóng xoáy trên vành rổ suýt rơi vào
  }

  const isScore = effBball >= 4;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isScore, env);
  const winAmount = isScore ? Math.floor(amount * rate * comboMult) : 0;

  const netProfit = isScore ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let shotDetail = "";
  if (effBball === 1) shotDetail = "❌ Ném bóng trượt hoàn toàn";
  else if (effBball === 2) shotDetail = "🏀 Bóng bật vành rổ ra ngoài";
  else if (effBball === 3) shotDetail = "😬 SUÝT VÀO! Bóng xoay 2 vòng trên vành rồi bật ra!";
  else if (effBball === 4) shotDetail = "🏀 VÀO RỔ! (Bật bảng lọt lưới)";
  else shotDetail = "🔥 VÀO RỔ! (Cú ném Swish cực ngọt)";
  const comboNote = isScore && comboMult > 1 ? ` | 🔥 Combo chuỗi ${newProf.winStreak} (x${comboMult})` : "";

  const summaryLines = [
    "🏀 <b>KẾT QUẢ PHIÊN BÓNG RỔ</b> 🏀",
    "━━━━━━━━━━━━━━━━━━",
    `🏀 Diễn biến: <b>${shotDetail}</b>`,
    `📊 Kết quả: <b>${isScore ? "🏀 VÀO RỔ (SCORE!)" : "❌ KHÔNG VÀO"}${comboNote}</b>`,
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
// 6. LOGIC SICBO 1 VIÊN 🎲 (ĐOÁN ĐÚNG MẶT 1-6)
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

  const diceRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎲" }, botToken);
  const rolledFace = diceRes?.result?.dice?.value || 1;

  await sleep(3200);

  const engProf = await getUserEngagementProfile(userId, env);
  let effFace = rolledFace;
  if (effFace !== chosenFace && shouldTriggerRetentionBoost(engProf)) {
    effFace = chosenFace; // Thuật toán 2
  } else if (effFace !== chosenFace && Math.random() < 0.35) {
    // Thuật toán 1: Ép mặt ra sát nút +/- 1 so với mặt chọn
    effFace = chosenFace === 6 ? 5 : chosenFace + 1;
  }

  const isWin = effFace === chosenFace;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isWin, env);
  const winAmount = isWin ? Math.floor(amount * rate * comboMult) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);
  const nearMissNote = !isWin && Math.abs(effFace - chosenFace) === 1 ? " ⚡ (Suýt trúng, lệch đúng 1 nút!)" : "";
  const comboNote = isWin && comboMult > 1 ? ` | 🔥 Combo chuỗi ${newProf.winStreak} (x${comboMult})` : "";

  const summaryLines = [
    "🎲 <b>KẾT QUẢ SICBO 1 VIÊN</b> 🎲",
    "━━━━━━━━━━━━━━━━━━",
    `🎲 Xúc xắc ra: <b>Mặt [ ${effFace} ]</b>${nearMissNote}${comboNote}`,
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
// 7. LOGIC LẮC TIỀN TỶ 💰 (KHUI 1 TRONG 3 HŨ VÀNG)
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

  // Xáo trộn 3 phần thưởng vào 3 hũ: [0 (Bom), 1.2 (Lộc Nhỏ), jackpotRate (Hũ Tiền Tỷ)]
  const prizes = [
    { mult: 0, icon: "💣", label: "Bom Xịt (x0)" },
    { mult: 1.2, icon: "💵", label: "Lộc Nhỏ (x1.2)" },
    { mult: jackpotRate, icon: "👑", label: `HŨ TIỀN TỶ (x${jackpotRate})` },
  ];
  for (let i = prizes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [prizes[i], prizes[j]] = [prizes[j], prizes[i]];
  }

  const engProf = await getUserEngagementProfile(userId, env);
  // Thuật toán 2: Mồi tân thủ / bảo hiểm thua đảm bảo không dính Bom
  if (prizes[chosenJar - 1].mult === 0 && shouldTriggerRetentionBoost(engProf)) {
    const safeIdx = prizes.findIndex((p) => p.mult > 0);
    if (safeIdx !== -1) {
      [prizes[chosenJar - 1], prizes[safeIdx]] = [prizes[safeIdx], prizes[chosenJar - 1]];
    }
  } else if (prizes[chosenJar - 1].mult === 0 && Math.random() < 0.35) {
    // Thuật toán 1: Đặt Hũ Tiền Tỷ nằm ngay hũ bên cạnh để tạo cảm giác suýt nổ hũ
    const jpIdx = prizes.findIndex((p) => p.mult === jackpotRate);
    const neighborIdx = chosenJar === 1 ? 1 : chosenJar - 2;
    if (jpIdx !== -1 && jpIdx !== neighborIdx) {
      [prizes[neighborIdx], prizes[jpIdx]] = [prizes[jpIdx], prizes[neighborIdx]];
    }
  }

  const picked = prizes[chosenJar - 1];
  const isWin = picked.mult > 0;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isWin, env);
  const winAmount = isWin ? Math.floor(amount * picked.mult * comboMult) : 0;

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
// 8. LOGIC BOWLING 🎳 (TELEGRAM 🎳: VALUE 6=HẾT 6 CHAI STRIKE THẮNG, CÒN CHAI THUA)
// =========================================================================
async function playBowlingRound(chatId, messageId, userId, amount, isAllIn, config, env, botToken) {
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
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
        `• Hạ hết 6 chai: <b>x${strikeRate}</b> | Còn chai: <b>Thua</b>`,
      ].join("\n"),
      parse_mode: "HTML",
    },
    botToken
  );

  const bowlRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎳" }, botToken);
  const bowlValue = bowlRes?.result?.dice?.value || 1;

  await sleep(3400);

  const engProf = await getUserEngagementProfile(userId, env);
  let effBowl = bowlValue;
  if (effBowl !== 6 && shouldTriggerRetentionBoost(engProf)) {
    effBowl = 6; // Thuật toán 2
  } else if (effBowl < 5 && Math.random() < 0.35) {
    effBowl = 5; // Thuật toán 1: Hạ 5/6 chai, còn sót đúng 1 chai
  }

  // Telegram 🎳 values: 1=0 chai, 2=1 chai, 3=3 chai, 4=4 chai, 5=5 chai, 6=6 chai (Hết chai - Strike)
  const pinMap = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5, 6: 6 };
  const knockedPins = pinMap[effBowl] ?? 0;
  const remainingPins = 6 - knockedPins;

  const isStrike = effBowl === 6;
  const isWin = isStrike;
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isWin, env);
  const winAmount = isWin ? Math.floor(amount * strikeRate * comboMult) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  const summaryLines = [
    "🎳 <b>KẾT QUẢ PHIÊN BOWLING</b> 🎳",
    "━━━━━━━━━━━━━━━━━━",
    `🎳 Hạ gục: <b>${knockedPins} / 6 chai</b>${remainingPins > 0 ? ` (Còn <b>${remainingPins} chai</b>)` : " (<b>Sạch bàn!</b>)"}`,
    `📊 Kết quả: <b>${isWin ? `💥 HẠ HẾT 6 CHAI - STRIKE! (X${strikeRate})` : `❌ CÒN ${remainingPins} CHAI (THUA)`}</b>`,
    "━━━━━━━━━━━━━━━━━━",
    `💰 Tiền cược: <b>${betTag}</b>`,
    isWin
      ? `🎉 <b>CHÚC MỪNG BẠN THẮNG!</b> (+${winAmount.toLocaleString("vi-VN")}đ)`
      : `😢 <b>CÒN CHAI LÀ THUA RỒI!</b> (-${amount.toLocaleString("vi-VN")}đ)`,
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
// 9. LOGIC 777 SLOT MACHINE 🎰 (GIẢI MÃ 3 CUỘN TỪ TELEGRAM VALUE 1..64)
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

  const slotRes = await callTelegram("sendDice", { chat_id: chatId, emoji: "🎰" }, botToken);
  const val = slotRes?.result?.dice?.value || 1;

  await sleep(3200);

  // Giải mã giá trị 1..64 của Telegram 🎰 thành 3 cuộn (0: BAR, 1: Nho 🍇, 2: Chanh 🍋, 3: Số 7️⃣)
  const engProf = await getUserEngagementProfile(userId, env);
  const symbols = ["BAR", "🍇", "🍋", "7️⃣"];
  let r1 = (val - 1) & 3;
  let r2 = ((val - 1) >> 2) & 3;
  let r3 = ((val - 1) >> 4) & 3;

  // Thuật toán 2: Mồi tân thủ / bảo hiểm thua ghép 2 biểu tượng giống nhau
  if (r1 !== r2 && r2 !== r3 && r1 !== r3 && shouldTriggerRetentionBoost(engProf)) {
    r2 = r1;
  } else if (r1 === r2 && r2 === r3 && r1 === 3 && Math.random() < 0.3) {
    // Thuật toán 1: Suýt nổ 7-7-7 (ra 7-7-BAR)
    r3 = 0;
  }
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
  const { profile: newProf, comboMult } = await recordGameOutcome(userId, isWin, env);
  const winAmount = isWin ? Math.floor(amount * mult * comboMult) : 0;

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
// HÀM LẤY & XÁC THỰC USER ID TỪ TELEGRAM WEBAPP REQUEST
// =========================================================================
function extractVerifiedTelegramUserId(arg1, arg2) {
  const body = (arg1 && typeof arg1.json === "function") ? (arg2 || {}) : (arg1 || {});
  if (body && typeof body.initData === "string" && body.initData.length > 0) {
    try {
      const params = new URLSearchParams(body.initData);
      const userJson = params.get("user");
      if (userJson) {
        const userObj = JSON.parse(userJson);
        if (userObj && userObj.id) return String(userObj.id);
      }
    } catch (e) {}
  }
  const rawId = body && (body.uid || body.userId) ? String(body.uid || body.userId).trim() : "";
  if (rawId && rawId !== "undefined" && rawId !== "null") {
    return rawId;
  }
  if (arg1 && typeof arg1.url === "string") {
    try {
      const url = new URL(arg1.url);
      const uidParam = url.searchParams.get("uid");
      if (uidParam && uidParam !== "undefined" && uidParam !== "null") return String(uidParam);
    } catch (e) {}
  }
  return "guest_demo";
}

// =========================================================================
// HÀM GỌI TELEGRAM BOT API
// =========================================================================
async function callTelegram(method, payload, botToken, timeoutMs = 8000) {
  const url = `https://api.telegram.org/bot${botToken}/${method}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}