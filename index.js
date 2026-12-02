import { LODE_WEBAPP_HTML, handleLodeApi } from "./lode.js";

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
  // Cấu hình tỷ lệ trả thưởng toàn bộ 9 game (Bot Admin có thể chỉnh được)
  taixiu_payout_rate: 1.95,
  taixiu_bao_rate: 3.0,        // Nổ Bão Tài Xỉu thắng x3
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

const TAIXIU_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Tài Xỉu - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #07090e;
      --panel: #12151e;
      --panel-2: #1a1f2d;
      --gold: #f6c453;
      --gold-bright: #ffe699;
      --gold-dark: #9c6b14;
      --text: #f9fafb;
      --muted: #9ca3af;
      --green: #10b981;
      --red: #ef4444;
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
        radial-gradient(circle at 50% 18%, rgba(245, 158, 11, 0.16), transparent 46%),
        radial-gradient(circle at 50% 82%, rgba(217, 119, 6, 0.14), transparent 55%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 24px;
      overflow-x: hidden;
    }

    /* TOP BAR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.18);
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-title {
      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.4px;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.2), rgba(156, 107, 20, 0.16));
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 13px;
      font-weight: 800;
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

    /* BANNER TIÊU ĐỀ */
    .banner-header {
      position: relative;
      text-align: center;
      margin-bottom: 6px;
      padding-top: 2px;
    }
    .hero-taixiu {
      margin: 2px 0 0;
      font-size: 30px;
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fff6c2 0%, #f7c948 45%, #b4690e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.85));
    }
    .session-meta {
      margin-top: 4px;
      font-size: 11px;
      color: #d1d5db;
      font-weight: 700;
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

    /* KHUNG BÀN CƯỢC CHÍNH (CÂN ĐỐI 3 CỘT KHÔNG BỊ LỆCH KHUNG) */
    .table-board {
      position: relative;
      overflow: hidden;
      background-color: #16181f;
      background-image:
        linear-gradient(180deg, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.52) 100%),
        url("__CHIEU_BG_URL__");
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      border: 2px solid rgba(246, 196, 83, 0.72);
      border-radius: 24px;
      padding: 10px 8px 12px;
      box-shadow:
        0 14px 34px rgba(0, 0, 0, 0.78),
        inset 0 0 24px rgba(0, 0, 0, 0.45);
    }

    /* DÒNG TRẠNG THÁI: CHỈ HIỆN "BẮT ĐẦU CƯỢC" KHI ĐẬY NẮP LẠI */
    .status-strip {
      text-align: center;
      font-size: 11.5px;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.68);
      border: 1px solid rgba(246, 196, 83, 0.45);
      border-radius: 999px;
      padding: 3px 12px;
      margin: 0 auto 8px;
      width: fit-content;
      min-height: 22px;
      letter-spacing: 0.4px;
      transition: opacity 0.2s ease;
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }

    /* 3 CỘT CÂN ĐỐI TUYỆT ĐỐI TRONG MỌI MÀN HÌNH IPHONE (KHÔNG TRÀN NGANG) */
    .arena-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 128px minmax(0, 1fr);
      align-items: center;
      gap: 5px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      width: 128px;
    }

    /* KHU VỰC ĐĨA SỨ + XÚC XẮC + BÁT ÚP */
    .plate-arena {
      position: relative;
      width: 126px;
      height: 126px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 5;
      flex-shrink: 0;
    }

    .ceramic-plate {
      position: relative;
      width: 122px;
      height: 122px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 62%, #94a3b8 100%);
      box-shadow:
        0 8px 18px rgba(0, 0, 0, 0.65),
        inset 0 2px 5px rgba(255, 255, 255, 0.95),
        inset 0 -4px 8px rgba(15, 23, 42, 0.28);
      border: 2.5px solid #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ceramic-plate-inner {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      border: 1.5px solid rgba(217, 119, 6, 0.35);
      background: radial-gradient(circle at 40% 35%, #ffffff 0%, #e2e8f0 100%);
      box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.18);
      position: relative;
    }

    /* Ô TRÒN SỐ ĐIỂM GÓC PHẢI TRÊN CỦA ĐĨA */
    .score-badge-circle {
      position: absolute;
      top: 0px;
      right: 0px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ef4444 0%, #b91c1c 80%, #7f1d1d 100%);
      border: 2px solid #fef08a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 15;
      box-shadow:
        0 4px 10px rgba(0, 0, 0, 0.75),
        inset 0 1px 2px rgba(255, 255, 255, 0.45);
      font-variant-numeric: tabular-nums;
    }
    .score-badge-circle.visible {
      display: flex;
      animation: popScore 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes popScore {
      from { transform: scale(0.4); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .die-3d {
      position: absolute;
      width: 27px;
      height: 27px;
      background: linear-gradient(150deg, #ffffff 0%, #f8fafc 48%, #cbd5e1 100%);
      border-radius: 7px;
      border: 1.5px solid #e2e8f0;
      box-shadow:
        0 4px 8px rgba(15, 23, 42, 0.42),
        inset 0 1.5px 2px #ffffff,
        inset 0 -2px 0 #94a3b8;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      padding: 3px;
      gap: 1px;
      transition: transform 0.25s ease;
      overflow: hidden;
    }
    .die-1 { top: 11px; left: 29px; transform: rotate(-12deg); }
    .die-2 { bottom: 13px; left: 11px; transform: rotate(16deg); }
    .die-3 { bottom: 13px; right: 11px; transform: rotate(-18deg); }

    .pip {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #1e293b, #020617 85%);
      box-shadow: inset 0 1px 1.5px rgba(0, 0, 0, 0.8);
    }
    .pip.red {
      background: radial-gradient(circle at 30% 30%, #ef4444, #991b1b 85%);
      box-shadow: inset 0 1px 1.5px rgba(69, 10, 10, 0.75);
    }
    .pip.empty { background: transparent; box-shadow: none; }

    /* BÁT SỨ ÚP TRÊN ĐĨA */
    .ceramic-bowl {
      position: absolute;
      width: 114px;
      height: 114px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 26%, #f8fafc 0%, #e2e8f0 42%, #64748b 86%, #1e293b 100%);
      box-shadow:
        0 10px 20px rgba(0, 0, 0, 0.72),
        inset 0 4px 10px rgba(255, 255, 255, 0.9),
        inset 0 -6px 12px rgba(15, 23, 42, 0.55);
      border: 2px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease;
      transform: translate(0, 0) rotate(0deg) scale(1);
      opacity: 1;
    }
    .bowl-base-ring {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #1e293b 0%, #090d16 90%);
      border: 1.5px solid #f6c453;
      box-shadow:
        inset 0 2px 5px rgba(0, 0, 0, 0.7),
        0 0 8px rgba(246, 196, 83, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.5px;
      font-weight: 950;
      color: #ffe699;
      letter-spacing: 0.3px;
      line-height: 1.15;
      text-align: center;
      padding: 3px;
    }

    /* LẮC BÁT CHỈ 1 LẦN KHI ĐẬY NẮP PHIÊN MỚI */
    .plate-arena.shake-once {
      animation: arenaShakeOnce 0.55s cubic-bezier(0.36, 0.07, 0.19, 0.97) 1;
    }
    @keyframes arenaShakeOnce {
      0%   { transform: translate(0, 0) rotate(0deg) scale(1); }
      15%  { transform: translate(-5px, -3px) rotate(-5deg) scale(1.03); }
      32%  { transform: translate(5px, 3px) rotate(5deg) scale(1.03); }
      48%  { transform: translate(-4px, 3px) rotate(-4deg) scale(1.02); }
      65%  { transform: translate(4px, -3px) rotate(4deg) scale(1.02); }
      82%  { transform: translate(-2px, 2px) rotate(-2deg) scale(1.01); }
      100% { transform: translate(0, 0) rotate(0deg) scale(1); }
    }

    .ceramic-bowl.opened {
      transform: translate(92px, -74px) rotate(26deg) scale(0.8);
      opacity: 0;
      pointer-events: none;
    }

    .side-col {
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 12px 4px;
      border-radius: 15px;
      background: rgba(10, 12, 18, 0.56);
      backdrop-filter: blur(2px);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      background: rgba(246, 196, 83, 0.14);
      border-color: rgba(246, 196, 83, 0.85);
      box-shadow: 0 0 14px rgba(246, 196, 83, 0.25);
    }
    .side-name {
      font-size: 20px;
      font-weight: 950;
      letter-spacing: 0.6px;
      line-height: 1.05;
    }
    .side-col.tai .side-name {
      color: #f9fafb;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
    }
    .side-col.xiu .side-name {
      color: #fde68a;
      text-shadow: 0 2px 8px rgba(245, 158, 11, 0.35);
    }
    .side-pool {
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      font-variant-numeric: tabular-nums;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-my-bet {
      font-size: 9.5px;
      font-weight: 800;
      color: #6ee7b7;
      min-height: 13px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-cuoc-btn {
      margin-top: 2px;
      background: linear-gradient(180deg, #52525b 0%, #27272a 100%);
      border: 1.5px solid #d4d4d8;
      color: #ffffff;
      font-size: 10.5px;
      font-weight: 900;
      letter-spacing: 0.3px;
      padding: 5px 8px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.55);
      transition: transform 0.1s ease, border-color 0.15s ease;
      width: 92%;
      max-width: 104px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-col.selected .side-cuoc-btn {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      border-color: #fef08a;
      color: #111827;
    }
    .side-cuoc-btn.ready-confirm {
      animation: pulseConfirmBtn 1s infinite alternate;
    }
    @keyframes pulseConfirmBtn {
      from { box-shadow: 0 0 6px rgba(250, 204, 21, 0.5); }
      to { box-shadow: 0 0 14px rgba(250, 204, 21, 0.95); }
    }
    .side-cuoc-btn:active {
      transform: scale(0.94);
    }
    .side-players {
      font-size: 10px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    /* THANH SO CẦU 16 CHẤM */
    .bead-track {
      margin: 10px auto 2px;
      background: rgba(24, 24, 27, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      padding: 4px 7px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3px;
      width: 100%;
    }
    .bead-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #27272a;
      border: 1px solid rgba(255, 255, 255, 0.14);
      flex-shrink: 0;
    }
    .bead-dot.tai {
      background: radial-gradient(circle at 35% 30%, #52525b, #09090b);
      border-color: #a1a1aa;
    }
    .bead-dot.xiu {
      background: radial-gradient(circle at 35% 30%, #ffffff, #d4d4d8);
      border-color: #f59e0b;
    }
    .bead-dot.latest {
      box-shadow: 0 0 0 2px #facc15;
    }

    /* THANH CHỌN CHIP TIỀN LUÔN HIỂN THỊ NGAY DƯỚI BÀN CƯỢC */
    .controls-card {
      margin-top: 8px;
      background: rgba(18, 21, 30, 0.96);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      border-radius: 16px;
      padding: 8px 8px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      display: block;
    }
    @keyframes slideUpBet {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .bet-panel-head {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 8px;
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      text-align: center;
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

    /* NÚT MŨI TÊN THOÁT CHỌN TIỀN NẰM DƯỚI BẢNG NÚT CHỌN TIỀN */
    .exit-arrow-wrap {
      margin-top: 8px;
      display: flex;
      justify-content: center;
    }
    .exit-arrow-btn {
      width: 100%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #d1d5db;
      border-radius: 10px;
      padding: 5px 12px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .exit-arrow-btn:active {
      transform: scale(0.97);
      background: rgba(255, 255, 255, 0.12);
    }

    .toast-banner {
      margin-top: 9px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 800;
      min-height: 18px;
      color: var(--gold-bright);
    }
    .toast-banner.win { color: #34d399; }
    .toast-banner.lose { color: #f87171; }

    /* BỐ CỤC 70% KHUNG CHAT - 30% TOP THẮNG */
    .social-split-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 6px;
      align-items: stretch;
    }
    .chat-card, .top-win-card {
      background: rgba(18, 21, 30, 0.95);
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
      letter-spacing: 0.2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .section-head-sub {
      font-size: 9.5px;
      font-weight: 700;
      color: #6ee7b7;
      white-space: nowrap;
    }
    .chat-feed {
      height: 158px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 2px;
      scroll-behavior: smooth;
    }
    .chat-feed::-webkit-scrollbar {
      width: 2.5px;
    }
    .chat-feed::-webkit-scrollbar-thumb {
      background: rgba(246, 196, 83, 0.35);
      border-radius: 99px;
    }
    .chat-msg {
      font-size: 11px;
      line-height: 1.32;
      background: rgba(255, 255, 255, 0.035);
      border-radius: 7px;
      padding: 3.5px 6px;
      word-break: break-word;
      user-select: text;
    }
    .chat-msg.me {
      background: rgba(246, 196, 83, 0.14);
      border: 1px solid rgba(246, 196, 83, 0.3);
    }
    .chat-vip {
      display: inline-block;
      font-size: 8.5px;
      font-weight: 900;
      padding: 0 4px;
      border-radius: 4px;
      margin-right: 3px;
      background: linear-gradient(135deg, #fde047, #d97706);
      color: #111827;
      vertical-align: middle;
    }
    .chat-user {
      font-weight: 800;
      color: #fde047;
      margin-right: 4px;
    }
    .chat-msg.me .chat-user {
      color: #6ee7b7;
    }
    .chat-text {
      color: #f3f4f6;
    }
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
      user-select: text;
    }
    .chat-input:focus {
      border-color: rgba(246, 196, 83, 0.7);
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
      flex-shrink: 0;
    }
    .chat-send-btn:active {
      transform: scale(0.95);
    }

    /* CỘT TOP THẮNG 30% BÊN PHẢI */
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
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(255, 255, 255, 0.04));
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
    .rank-2 .rank-badge {
      background: linear-gradient(135deg, #e5e7eb, #9ca3af);
      color: #111827;
    }
    .rank-3 .rank-badge {
      background: linear-gradient(135deg, #fdba74, #c2410c);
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
      font-variant-numeric: tabular-nums;
      font-size: 9.5px;
      padding-left: 19px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-title">
      <span>🎲 TÀI XỈU HUB</span>
    </div>
    <div class="balance-chip">
      <span>💰</span>
      <span id="balanceDisplay">...</span>
    </div>
  </div>

  <div class="app-wrap">
    <div class="banner-header">
      <div class="hero-taixiu">TÀI XỈU</div>
      <div class="session-meta">
        <span id="roundCode">#7000001</span>
        <span class="live-pill">🟢 SERVER CHUNG LIVE</span>
      </div>
    </div>

    <div class="table-board">
      <div class="status-strip" id="statusStrip">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row">
        <!-- CỘT TÀI (NHẤP TRỰC TIẾP ĐỂ ĐẶT CHIP ĐANG CHỌN) -->
        <div class="side-col tai" id="colTAI" onclick="placeDirectBet('TAI')">
          <div class="side-name">TÀI</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM: ĐĨA + 3 XÚC XẮC + Ô TRÒN SỐ ĐIỂM + BÁT ÚP -->
        <div class="center-col">
          <div class="plate-arena" id="plateArena">
            <div class="ceramic-plate">
              <div class="ceramic-plate-inner">
                <div class="die-3d die-1" id="die1"></div>
                <div class="die-3d die-2" id="die2"></div>
                <div class="die-3d die-3" id="die3"></div>
              </div>
            </div>

            <div class="score-badge-circle" id="scoreCircleBadge">15</div>

            <div class="ceramic-bowl" id="ceramicBowl">
              <div class="bowl-base-ring">GAME BÀI<br>HUB</div>
            </div>
          </div>
          <div style="font-size:11px;font-weight:900;color:#fde68a;background:#18181b;border:1px solid rgba(246,196,83,0.55);padding:2px 10px;border-radius:999px;" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT XỈU (NHẤP TRỰC TIẾP ĐỂ ĐẶT CHIP ĐANG CHỌN) -->
        <div class="side-col xiu" id="colXIU" onclick="placeDirectBet('XIU')">
          <div class="side-name">XỈU</div>
          <div class="side-pool" id="poolXIU">0</div>
          <div class="side-my-bet" id="myBetXIU"></div>
          <div class="side-players"><span id="cntXIU">0</span> 👤</div>
        </div>
      </div>

      <!-- THANH CẦU 16 Ô -->
      <div class="bead-track" id="beadTrack"></div>
    </div>

    <!-- DÃY CHIP TIỀN NGAY BÊN DƯỚI BÀN CƯỢC (CHỌN CHIP RỒI NHẤP Ô CẦN ĐẶT) -->
    <div class="controls-card" id="betDrawer">
      <div class="chip-row" id="chipRow"></div>
    </div>

    <div class="toast-banner" id="toastBanner"></div>

    <!-- KHU VỰC DƯỚI: 70% KHUNG CHAT LIVE - 30% TOP THẮNG -->
    <div class="social-split-grid">
      <div class="chat-card">
        <div class="section-head-row">
          <div class="section-head-title">💬 CHAT LIVE</div>
          <div class="section-head-sub" id="onlineChatCount">🟢 128</div>
        </div>
        <div class="chat-feed" id="chatFeed"></div>
        <form class="chat-input-row" onsubmit="sendPlayerChat(event)">
          <input type="text" class="chat-input" id="chatInput" maxlength="90" enterkeyhint="done" placeholder="Nhập nội dung chat..." autocomplete="off" />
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

    let selectedChip = 10000;  // Mức chip tiền đang chọn (mặc định 10K, nhấp ô nào đặt thẳng ô đó)
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let serverState = null;
    let isSubmitting = false;

    const CHIPS = [
      { value: 10000, label: "10K", short: "10K" },
      { value: 20000, label: "20K", short: "20K" },
      { value: 50000, label: "50K", short: "50K" },
      { value: 100000, label: "100K", short: "100K" },
      { value: 200000, label: "200K", short: "200K" },
      { value: 500000, label: "500K", short: "500K" },
      { value: 1000000, label: "1M", short: "1M" },
      { value: "ALL", label: "🔥 ALL IN", short: "ALL IN", allin: true }
    ];

    const PIP_PATTERNS = {
      1: [0,0,0, 0,1,0, 0,0,0],
      2: [1,0,0, 0,0,0, 0,0,1],
      3: [1,0,0, 0,1,0, 0,0,1],
      4: [1,0,1, 0,0,0, 1,0,1],
      5: [1,0,1, 0,1,0, 1,0,1],
      6: [1,0,1, 1,0,1, 1,0,1]
    };

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }
    function fmtMoney(n) {
      return fmtNum(n) + "đ";
    }
    function getChipShortLabel(val) {
      const found = CHIPS.find(c => c.value === val);
      return found ? found.short : fmtNum(val);
    }

    function renderDie(id, val) {
      const el = document.getElementById(id);
      if (!el) return;
      const pat = PIP_PATTERNS[val] || PIP_PATTERNS[1];
      const red = val === 1 || val === 4;
      el.innerHTML = pat.map(p =>
        p ? \`<span class="pip \${red ? "red" : ""}"></span>\` : \`<span class="pip empty"></span>\`
      ).join("");
    }

    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      const list = Array.isArray(history) && history.length ? history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      track.innerHTML = list.slice(-16).map((v, idx, arr) => {
        const cls = v === 1 ? "tai" : "xiu";
        const isLast = idx === arr.length - 1 ? "latest" : "";
        return \`<span class="bead-dot \${cls} \${isLast}"></span>\`;
      }).join("");
    }

    let pendingBetsCount = 0;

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

    // Chọn mức chip tiền bên dưới
    function selectChipAmount(chipVal) {
      selectedChip = chipVal;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    // Nhấp trực tiếp vào ô cửa cược: cập nhật giao diện tức thì (0ms) + gửi server ngầm
    async function placeDirectBet(side) {
      if (!serverState || !serverState.canBet) {
        setToast("⛔ Đã hết thời gian đặt cược phiên này!", "lose");
        return;
      }
      if (!selectedChip) {
        setToast("⚠️ Vui lòng chọn chip tiền bên dưới trước!", "lose");
        return;
      }

      const chosenChip = selectedChip;
      const curBal = Number(serverState.balance || 0);
      const estAmount = chosenChip === "ALL" ? curBal : Number(chosenChip || 0);
      if (estAmount <= 0 || curBal < estAmount) {
        setToast(\`Số dư không đủ (\${fmtMoney(curBal)})!\`, "lose");
        return;
      }

      // Phản hồi tức thì ngay khi bấm (Optimistic UI)
      const prevSnapshot = {
        balance: curBal,
        myBetTAI: Number(serverState.myBetTAI || 0),
        myBetXIU: Number(serverState.myBetXIU || 0),
        poolTAI: Number(serverState.poolTAI || 0),
        poolXIU: Number(serverState.poolXIU || 0),
        cntTAI: Number(serverState.cntTAI || 0),
        cntXIU: Number(serverState.cntXIU || 0),
      };

      serverState.balance = Math.max(0, curBal - estAmount);
      if (side === "TAI") {
        if (serverState.myBetTAI === 0) serverState.cntTAI += 1;
        serverState.myBetTAI += estAmount;
        serverState.poolTAI += estAmount;
      } else {
        if (serverState.myBetXIU === 0) serverState.cntXIU += 1;
        serverState.myBetXIU += estAmount;
        serverState.poolXIU += estAmount;
      }

      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      setToast(\`✅ Cược \${side === "TAI" ? "TÀI" : "XỈU"} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      isSubmitting = true;
      try {
        const res = await fetch("/api/taixiu/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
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
            serverTimeOffsetMs = data.state.serverNow - Date.now();
          }
          serverState = data.state;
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

    function triggerSingleBowlShake() {
      const arena = document.getElementById("plateArena");
      arena.classList.remove("shake-once");
      void arena.offsetWidth;
      arena.classList.add("shake-once");
    }

    function updateUI() {
      if (!serverState) return;

      document.getElementById("roundCode").textContent = \`#\${serverState.roundId}\`;
      document.getElementById("poolTAI").textContent = fmtNum(serverState.poolTAI);
      document.getElementById("poolXIU").textContent = fmtNum(serverState.poolXIU);
      document.getElementById("cntTAI").textContent = serverState.cntTAI;
      document.getElementById("cntXIU").textContent = serverState.cntXIU;

      const myTAI = serverState.myBetTAI || 0;
      const myXIU = serverState.myBetXIU || 0;
      document.getElementById("myBetTAI").textContent = myTAI > 0 ? \`Đã cược: \${fmtNum(myTAI)}đ\` : "";
      document.getElementById("myBetXIU").textContent = myXIU > 0 ? \`Đã cược: \${fmtNum(myXIU)}đ\` : "";

      document.getElementById("colTAI").classList.toggle("selected", myTAI > 0);
      document.getElementById("colXIU").classList.toggle("selected", myXIU > 0);

      const badge = document.getElementById("hubTimerBadge");
      const statusEl = document.getElementById("statusStrip");
      const bowl = document.getElementById("ceramicBowl");
      const scoreCircle = document.getElementById("scoreCircleBadge");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");
        setToast("");
        if (serverState.phase === "BETTING") {
          triggerSingleBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");

        if (serverState.elapsedInRound < 6) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "BẮT ĐẦU CƯỢC";
        } else if (!serverState.canBet) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "NGỪNG NHẬN CƯỢC";
        } else {
          statusEl.classList.add("hidden");
        }

        badge.textContent = serverState.canBet
          ? \`\${serverState.timeLeft}s\`
          : \`\${serverState.timeLeft}s\`;
      } else {
        statusEl.classList.add("hidden");
        bowl.classList.add("opened");

        if (serverState.dice) {
          const [a, b, c] = serverState.dice;
          renderDie("die1", a);
          renderDie("die2", b);
          renderDie("die3", c);
          const sum = a + b + c;
          scoreCircle.textContent = String(sum);
          scoreCircle.classList.add("visible");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;

        if (serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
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
    let serverTimeOffsetMs = 0;
    let isSyncingNow = false;
    async function syncServerState(force = false) {
      if (isSubmitting && !force) return;
      if (isSyncingNow && !force) return;
      isSyncingNow = true;
      const mySeq = ++syncSeq;
      const reqStart = Date.now();
      try {
        const res = await fetch("/api/taixiu/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveTelegramUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (mySeq !== syncSeq || (isSubmitting && !force)) return;
        if (data.ok && data.state) {
          if (typeof data.state.serverNow === "number") {
            const rttHalf = Math.floor((Date.now() - reqStart) / 2);
            serverTimeOffsetMs = (data.state.serverNow + rttHalf) - Date.now();
          }
          serverState = data.state;
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState) return;
      const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
      const roundId = 7000000 + Math.floor(estServerSec / 40);
      const elapsed = estServerSec % 40;
      const isBetting = elapsed < 30;
      const timeLeft = isBetting ? (30 - elapsed) : (40 - elapsed);
      const canBet = isBetting && timeLeft > 5;

      if (
        serverState.roundId !== roundId ||
        serverState.phase !== (isBetting ? "BETTING" : "RESULT") ||
        serverState.timeLeft !== timeLeft ||
        serverState.canBet !== canBet
      ) {
        serverState.roundId = roundId;
        serverState.elapsedInRound = elapsed;
        serverState.phase = isBetting ? "BETTING" : "RESULT";
        serverState.timeLeft = timeLeft;
        serverState.canBet = canBet;
        updateUI();
      }
    }

    const BOT_USERNAMES = [
      "Tay666668", "tayphu500k", "lungmat5885", "hoai0171286", "haixin2chuc",
      "Anhminhbao1", "traihn1991", "baolamMamam", "choxincaitetton", "the-ky",
      "linhgl021", "vtdaivip", "Bomalkam", "KhongMinh369", "ggggghhvgvvv",
      "Bulonnghena", "chinecon1234999", "thichconcugicu", "gamelol2024", "cmbohup",
      "6368locss", "minhquan88", "datvip99", "tuanae123", "hungpro79",
      "namtayto", "kietsoicau", "longbep68", "phongallin", "duy9x_hn"
    ];

    const usedRecentChats = new Set();
    let lastChatRoundAnnounced = -1;
    let myTotalWonAmount = 0;
    let debateState = null; // Lưu luồng tranh cãi giữa 2 người chơi

    function pickRandomUser(excludeName = "") {
      const pool = BOT_USERNAMES.filter(u => u !== excludeName);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function pickUniqueLine(candidates) {
      const fresh = candidates.filter(line => !usedRecentChats.has(line));
      const list = fresh.length > 0 ? fresh : candidates;
      const chosen = list[Math.floor(Math.random() * list.length)];
      usedRecentChats.add(chosen);
      if (usedRecentChats.size > 45) {
        const first = usedRecentChats.values().next().value;
        usedRecentChats.delete(first);
      }
      return chosen;
    }

    function analyzeBeadPattern(history) {
      const h = Array.isArray(history) && history.length ? history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      const last = h[h.length - 1];
      let streak = 1;
      for (let i = h.length - 2; i >= 0; i--) {
        if (h[i] === last) streak++;
        else break;
      }
      const tail4 = h.slice(-4).join("");
      const tail6 = h.slice(-6).join("");
      if (streak >= 4) {
        return {
          type: "BET",
          side: last === 1 ? "T" : "X",
          streak,
          desc: \`bệt \${last === 1 ? "tài" : "xỉu"} \${streak} tay\`
        };
      }
      if (tail4 === "1010" || tail4 === "0101") {
        return {
          type: "1-1",
          side: last === 1 ? "X" : "T",
          streak: 1,
          desc: "cầu 1-1"
        };
      }
      if (tail6 === "100111" || tail6 === "011000") {
        return {
          type: "1-2-3",
          side: last === 1 ? "T" : "X",
          streak: 3,
          desc: "cầu 1-2-3"
        };
      }
      if (tail4 === "1100" || tail4 === "0011") {
        return {
          type: "2-2",
          side: last === 1 ? "T" : "X",
          streak: 2,
          desc: "cầu 2-2"
        };
      }
      return {
        type: "MIX",
        side: Math.random() < 0.5 ? "T" : "X",
        streak,
        desc: "cầu 1-2-1"
      };
    }

    const CHAT_HISTORY_QUEUE = [];

    function isTooSimilarToRecent(text) {
      const norm = text.toLowerCase().trim();
      if (CHAT_HISTORY_QUEUE.includes(norm)) return true;
      const prefix = norm.slice(0, 12);
      return CHAT_HISTORY_QUEUE.some(old => old.slice(0, 12) === prefix);
    }

    function recordChatHistory(text) {
      const norm = text.toLowerCase().trim();
      CHAT_HISTORY_QUEUE.push(norm);
      if (CHAT_HISTORY_QUEUE.length > 80) {
        CHAT_HISTORY_QUEUE.shift();
      }
    }

    function pickOne(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function buildDynamicNaturalChat() {
      const h = serverState && serverState.history ? serverState.history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      const pat = analyzeBeadPattern(h);
      const isResultPhase = serverState && serverState.phase === "RESULT" && Array.isArray(serverState.dice);

      const s = Math.random() < 0.56 ? pat.side.toLowerCase() : pickOne(["t", "x"]);
      const opp = s === "t" ? "x" : "t";
      const sWord = s === "t" ? pickOne(["t", "tài"]) : pickOne(["x", "xỉu"]);
      const amt = pickOne(["10k", "20k", "50k", "100k", "200k", "300k", "500k", "1m", "allin"]);
      const verbBet = pickOne(["vã", "múc", "theo", "vào", "đập", "chốt", "quất", "nhồi", "lót"]);
      const tailTag = pickOne(["", " ae", " ae ơi", " r", " nhé", " xem sao", " thử vận", " cho ấm", " nhẹ nhàng"]);
      const emotion = pickOne(["vl", "vcl", "kìa", "thật sự", "ngọt", "căng đét", "nét", "phê"]);

      if (isResultPhase) {
        const [d1, d2, d3] = serverState.dice;
        const sum = d1 + d2 + d3;
        const combo = \`\${d1}\${d2}\${d3}\`;
        const winS = sum >= 11 ? "t" : "x";
        const loseS = sum >= 11 ? "x" : "t";
        const winWord = sum >= 11 ? pickOne(["t", "tài"]) : pickOne(["x", "xỉu"]);

        if ((d1 === 1 && d2 === 1 && d3 === 1) || (d1 === 6 && d2 === 6 && d3 === 6)) {
          return pickOne([
            \`nổ bão \${combo} \${winWord} x3 \${emotion}\`,
            \`húp bão \${winS}\${combo} ấm \${amt}\`,
            \`ra \${combo} thật kìa x3 tiền\`
          ]);
        }

        const resultMakers = [
          () => \`húp \${winS}\${sum} \${emotion}\`,
          () => \`ăn \${winS} \${amt} ngọt nước\`,
          () => \`\${combo} \${winWord} \${sum} nét\`,
          () => \`ra \${combo} \${winS}\${sum} r\`,
          () => \`gãy \${loseS} \${amt} cay vl\`,
          () => \`vừa bẻ sang \${winS} kịp lúc\`,
          () => \`nặn \${d1}\${d2} tưởng toang may ra \${d3}\`,
          () => \`thông \${winS} r ae ơi\`,
          () => \`gỡ dc tay \${winS}\${sum} mừng rớt nc mắt\`,
          () => \`đúng nhịp cầu \${winS}\${sum} luôn\`
        ];
        return pickOne(resultMakers)();
      }

      const bettingMakers = [
        () => \`\${verbBet} \${s} \${amt}\${tailTag}\`,
        () => \`tay này \${sWord} sáng cửa\${tailTag}\`,
        () => \`đang \${pat.desc} cứ \${s} mà đi\`,
        () => \`cầu 123 rõ thế này \${verbBet} \${s}\`,
        () => \`gãy tay trước r tay này gỡ \${s} \${amt}\`,
        () => \`\${s} \${amt} r chờ mở bát thôi\`,
        () => \`ae thấy cầu này \${sWord} ổn ko\`,
        () => \`bẻ \${opp} sang \${s} phát xem sao\`,
        () => \`xin vía húp tay \${s} này\`,
        () => \`nay ăn non dc \${pickOne(["500k", "1m", "2m"])} r đánh nhỏ thôi\`,
        () => \`cầu đang đẹp ae đừng bẻ vội\`,
        () => \`vừa vào bàn thấy \${pat.desc} luôn\`,
        () => \`tay này đánh thăm dò \${s} \${pickOne(["10k", "20k", "50k"])}\`,
        () => \`chốt \${sWord} r run tay quá ae\`,
        () => \`nãy h toàn về \${sWord} luôn ấy\`,
        () => \`ai đang dây đỏ cho xin 1 cửa chuẩn\`,
        () => \`nhịp \${pat.type} chạy mượt phết\`,
        () => \`thôi tay này ngồi soi cầu đã\`
      ];
      return pickOne(bettingMakers)();
    }

    function generateContextualChat() {
      const userA = pickRandomUser();

      // Tối đa chỉ 12% cơ hội có 1 câu bình luận ngắn nối tiếp, tuyệt đối không cãi nhau triền miên
      if (debateState && debateState.step === 1) {
        const { userA: prevUser, sideA } = debateState;
        debateState = null;
        const userB = pickRandomUser(prevUser);
        const oppS = sideA === "T" ? "x" : "t";
        const reply = pickOne([
          \`@\${prevUser} t lại nghiêng về \${oppS} hơn\`,
          \`thử theo \${prevUser} tay này xem\`,
          \`@\${prevUser} cầu này \${oppS} cũng đẹp mà\`
        ]);
        recordChatHistory(reply);
        return { user: userB, text: reply };
      }
      debateState = null;

      let chosen = "";
      for (let i = 0; i < 15; i++) {
        const cand = buildDynamicNaturalChat();
        if (!isTooSimilarToRecent(cand)) {
          chosen = cand;
          break;
        }
      }
      if (!chosen) {
        chosen = buildDynamicNaturalChat();
      }
      recordChatHistory(chosen);

      if (Math.random() < 0.12 && serverState && serverState.phase === "BETTING") {
        debateState = {
          userA,
          sideA: chosen.includes("x") && !chosen.includes("t") ? "X" : "T",
          step: 1
        };
      }

      return { user: userA, text: chosen };
    }

    function getMyDisplayName() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        const u = tg.initDataUnsafe.user;
        if (u.username) return u.username;
        const full = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
        if (full) return full;
      }
      return "Bạn";
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function appendChatMessage(user, text, vip = "", isMe = false) {
      const feed = document.getElementById("chatFeed");
      if (!feed) return;
      const item = document.createElement("div");
      item.className = "chat-msg" + (isMe ? " me" : "");
      const vipHtml = vip ? \`<span class="chat-vip">\${escapeHtml(vip)}</span>\` : "";
      item.innerHTML = \`\${vipHtml}<span class="chat-user">\${escapeHtml(user)}:</span><span class="chat-text">\${escapeHtml(text)}</span>\`;
      feed.appendChild(item);
      while (feed.children.length > 35) {
        feed.removeChild(feed.firstChild);
      }
      feed.scrollTop = feed.scrollHeight;
    }

    function dismissKeyboard() {
      const input = document.getElementById("chatInput");
      if (input) {
        input.blur();
        input.setAttribute("readonly", "readonly");
        setTimeout(() => {
          input.removeAttribute("readonly");
        }, 60);
      }
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      window.scrollTo(0, 0);
    }

    function sendPlayerChat(e) {
      if (e) e.preventDefault();
      const input = document.getElementById("chatInput");
      const val = (input.value || "").trim();
      if (!val) {
        dismissKeyboard();
        return;
      }
      const myVipBadge = myTotalWonAmount >= 5000000 ? "VIP" : "";
      const myName = getMyDisplayName();
      appendChatMessage(myName, val, myVipBadge, true);
      input.value = "";
      dismissKeyboard();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");

      // Nếu người chơi chat nhắc tới tài/xỉu/cầu -> người chơi khác phản hồi tự nhiên sau 1.2s
      const lower = val.toLowerCase();
      if (lower.includes("tài") || lower.includes("xỉu") || lower.startsWith("t") || lower.startsWith("x") || lower.includes("cầu")) {
        setTimeout(() => {
          const responder = pickRandomUser(myName);
          const isMentionTai = lower.includes("tài") || /^t(\s|\d|$)/.test(lower);
          const replyText = isMentionTai
            ? \`@\${myName} chuẩn luôn, t cũng đang kết tài tay này\`
            : \`@\${myName} ngược máu r, t đang vã ngược lại xem ai húp\`;
          appendChatMessage(responder, replyText, "", false);
        }, 1200);
      }
    }

    function spawnVirtualChat() {
      const msg = generateContextualChat();
      appendChatMessage(msg.user, msg.text, "", false);

      const onlineEl = document.getElementById("onlineChatCount");
      if (onlineEl) {
        const cnt = 115 + Math.floor(Math.random() * 48);
        onlineEl.textContent = \`🟢 \${cnt}\`;
      }
    }

    let topWinners = [
      { name: "tayphu500k", amount: 48650000 },
      { name: "KhongMinh369", amount: 34200000 },
      { name: "Anhminhbao1", amount: 27850000 },
      { name: "Tay666668", amount: 19400000 },
      { name: "chinecon1234999", amount: 14750000 }
    ];

    function fmtCompactWin(n) {
      const num = Number(n || 0);
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(".0", "") + "M";
      }
      return fmtNum(num);
    }

    function renderTopWinners() {
      const listEl = document.getElementById("topWinList");
      if (!listEl) return;
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      listEl.innerHTML = sorted.map((item, idx) => {
        const rank = idx + 1;
        const medal = rank === 1 ? "👑" : rank;
        return \`
          <div class="top-win-item rank-\${rank}">
            <div class="top-win-top">
              <span class="rank-badge">\${medal}</span>
              <span class="top-win-name">\${escapeHtml(item.name)}</span>
            </div>
            <div class="top-win-amount">+\${fmtCompactWin(item.amount)}</div>
          </div>
        \`;
      }).join("");
    }

    function bumpLeaderboardOnRoundResult() {
      if (!serverState || serverState.phase !== "RESULT") return;
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const idx = Math.floor(Math.random() * topWinners.length);
      const gain = (Math.floor(Math.random() * 18) + 5) * 100000;
      topWinners[idx].amount += gain;

      if (serverState.settlement && serverState.settlement.payout > 0) {
        myTotalWonAmount += serverState.settlement.payout;
        const myName = getMyDisplayName();
        const existing = topWinners.find(w => w.name === myName);
        if (existing) {
          existing.amount += serverState.settlement.payout;
        } else {
          topWinners.push({ name: myName, amount: serverState.settlement.payout });
        }
      }
      renderTopWinners();
      spawnVirtualChat();
    }

    function initGame() {
      if (tg) {
        tg.ready();
        tg.expand();
      }
      renderChips();
      renderBeads();
      renderDie("die1", 4);
      renderDie("die2", 5);
      renderDie("die3", 6);
      renderTopWinners();
      for (let i = 0; i < 5; i++) {
        const initMsg = generateContextualChat();
        appendChatMessage(initMsg.user, initMsg.text, "", false);
      }
      const chatInputEl = document.getElementById("chatInput");
      if (chatInputEl) {
        chatInputEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.keyCode === 13) {
            ev.preventDefault();
            sendPlayerChat(ev);
          }
        });
      }
      ["touchstart", "pointerdown", "mousedown"].forEach((evtName) => {
        document.addEventListener(evtName, (ev) => {
          const active = document.activeElement;
          const inputEl = document.getElementById("chatInput");
          const isInputFocused = (active && active.id === "chatInput") || (inputEl && document.activeElement === inputEl);
          if (isInputFocused && ev.target !== inputEl && !ev.target.closest(".chat-input-row")) {
            dismissKeyboard();
          }
        }, { capture: true, passive: true });
      });

      syncServerState(true);
      let lastTriggeredBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 40;
        // Chạm đúng giây mở bát (mod === 30) hoặc phiên mới (mod === 0) -> lấy kết quả & cộng tiền thưởng ngay lập tức (0ms trễ)
        if ((mod === 30 || mod === 0) && lastTriggeredBoundarySec !== estServerSec) {
          lastTriggeredBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            bumpLeaderboardOnRoundResult();
            // Kiểm tra bồi thêm sau 300ms nếu có cược mà chưa nhận settlement
            if (mod === 30 && serverState && !serverState.settlement) {
              setTimeout(() => syncServerState(true).then(() => bumpLeaderboardOnRoundResult()), 300);
            }
          });
        }
      }, 100);
      setInterval(() => {
        syncServerState().then(() => bumpLeaderboardOnRoundResult());
      }, 500);
      setInterval(spawnVirtualChat, 3600);
    }

    initGame();
  </script>
</body>
</html>`;
const XOCDIA_WEBAPP_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Xóc Đĩa - Game Bài Hub</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #07090e;
      --panel: #12151e;
      --panel-2: #1a1f2d;
      --gold: #f6c453;
      --gold-bright: #ffe699;
      --gold-dark: #9c6b14;
      --text: #f9fafb;
      --muted: #9ca3af;
      --green: #10b981;
      --red: #ef4444;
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
        radial-gradient(circle at 50% 18%, rgba(245, 158, 11, 0.16), transparent 46%),
        radial-gradient(circle at 50% 82%, rgba(217, 119, 6, 0.14), transparent 55%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      padding-bottom: 24px;
      overflow-x: hidden;
    }

    /* TOP BAR */
    .top-bar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(246, 196, 83, 0.18);
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .brand-title {
      font-size: 14px;
      font-weight: 900;
      letter-spacing: 0.4px;
      color: var(--gold-bright);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .balance-chip {
      background: linear-gradient(135deg, rgba(246, 196, 83, 0.2), rgba(156, 107, 20, 0.16));
      border: 1px solid rgba(246, 196, 83, 0.55);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 13px;
      font-weight: 800;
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

    /* BANNER TIÊU ĐỀ */
    .banner-header {
      position: relative;
      text-align: center;
      margin-bottom: 6px;
      padding-top: 2px;
    }
    .hero-taixiu {
      margin: 2px 0 0;
      font-size: 30px;
      font-weight: 950;
      line-height: 1.05;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      background: linear-gradient(180deg, #fff6c2 0%, #f7c948 45%, #b4690e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.85));
    }
    .session-meta {
      margin-top: 4px;
      font-size: 11px;
      color: #d1d5db;
      font-weight: 700;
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

    /* KHUNG BÀN CƯỢC CHÍNH (CÂN ĐỐI 3 CỘT KHÔNG BỊ LỆCH KHUNG) */
    .table-board {
      position: relative;
      overflow: hidden;
      background-color: #16181f;
      background-image:
        linear-gradient(180deg, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.52) 100%),
        url("__CHIEU_BG_URL__");
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      border: 2px solid rgba(246, 196, 83, 0.72);
      border-radius: 24px;
      padding: 10px 8px 12px;
      box-shadow:
        0 14px 34px rgba(0, 0, 0, 0.78),
        inset 0 0 24px rgba(0, 0, 0, 0.45);
    }

    /* DÒNG TRẠNG THÁI: CHỈ HIỆN "BẮT ĐẦU CƯỢC" KHI ĐẬY NẮP LẠI */
    .status-strip {
      text-align: center;
      font-size: 11.5px;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      background: rgba(10, 12, 18, 0.68);
      border: 1px solid rgba(246, 196, 83, 0.45);
      border-radius: 999px;
      padding: 3px 12px;
      margin: 0 auto 8px;
      width: fit-content;
      min-height: 22px;
      letter-spacing: 0.4px;
      transition: opacity 0.2s ease;
    }
    .status-strip.hidden {
      visibility: hidden;
      opacity: 0;
    }

    /* 3 CỘT CÂN ĐỐI TUYỆT ĐỐI TRONG MỌI MÀN HÌNH IPHONE (KHÔNG TRÀN NGANG) */
    .arena-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 128px minmax(0, 1fr);
      align-items: center;
      gap: 5px;
      width: 100%;
    }

    .center-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      width: 128px;
    }

    /* KHU VỰC ĐĨA SỨ + XÚC XẮC + BÁT ÚP */
    .plate-arena {
      position: relative;
      width: 126px;
      height: 126px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 5;
      flex-shrink: 0;
    }

    .ceramic-plate {
      position: relative;
      width: 122px;
      height: 122px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 62%, #94a3b8 100%);
      box-shadow:
        0 8px 18px rgba(0, 0, 0, 0.65),
        inset 0 2px 5px rgba(255, 255, 255, 0.95),
        inset 0 -4px 8px rgba(15, 23, 42, 0.28);
      border: 2.5px solid #f8fafc;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ceramic-plate-inner {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      border: 1.5px solid rgba(217, 119, 6, 0.35);
      background: radial-gradient(circle at 40% 35%, #ffffff 0%, #e2e8f0 100%);
      box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.18);
      position: relative;
    }

    /* Ô TRÒN SỐ ĐIỂM GÓC PHẢI TRÊN CỦA ĐĨA */
    .score-badge-circle {
      position: absolute;
      top: 0px;
      right: 0px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 25%, #ef4444 0%, #b91c1c 80%, #7f1d1d 100%);
      border: 2px solid #fef08a;
      color: #ffffff;
      font-size: 13px;
      font-weight: 950;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 15;
      box-shadow:
        0 4px 10px rgba(0, 0, 0, 0.75),
        inset 0 1px 2px rgba(255, 255, 255, 0.45);
      font-variant-numeric: tabular-nums;
    }
    .score-badge-circle.visible {
      display: flex;
      animation: popScore 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes popScore {
      from { transform: scale(0.4); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .xd-coin {
      position: absolute;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid #cbd5e1;
      box-shadow: 0 3px 6px rgba(15, 23, 42, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.7);
      transition: transform 0.25s ease;
    }
    .xd-coin.red {
      background: radial-gradient(circle at 32% 28%, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      border-color: #fecaca;
    }
    .xd-coin.white {
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 68%, #94a3b8 100%);
      border-color: #ffffff;
    }
    .xd-coin-1 { top: 14px; left: 16px; }
    .xd-coin-2 { top: 14px; right: 16px; }
    .xd-coin-3 { bottom: 14px; left: 16px; }
    .xd-coin-4 { bottom: 14px; right: 16px; }

    .die-3d {
      position: absolute;
      width: 27px;
      height: 27px;
      background: linear-gradient(150deg, #ffffff 0%, #f8fafc 48%, #cbd5e1 100%);
      border-radius: 7px;
      border: 1.5px solid #e2e8f0;
      box-shadow:
        0 4px 8px rgba(15, 23, 42, 0.42),
        inset 0 1.5px 2px #ffffff,
        inset 0 -2px 0 #94a3b8;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      padding: 3px;
      gap: 1px;
      transition: transform 0.25s ease;
      overflow: hidden;
    }
    .die-1 { top: 11px; left: 29px; transform: rotate(-12deg); }
    .die-2 { bottom: 13px; left: 11px; transform: rotate(16deg); }
    .die-3 { bottom: 13px; right: 11px; transform: rotate(-18deg); }

    .pip {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #1e293b, #020617 85%);
      box-shadow: inset 0 1px 1.5px rgba(0, 0, 0, 0.8);
    }
    .pip.red {
      background: radial-gradient(circle at 30% 30%, #ef4444, #991b1b 85%);
      box-shadow: inset 0 1px 1.5px rgba(69, 10, 10, 0.75);
    }
    .pip.empty { background: transparent; box-shadow: none; }

    /* BÁT SỨ ÚP TRÊN ĐĨA */
    .ceramic-bowl {
      position: absolute;
      width: 114px;
      height: 114px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 26%, #f8fafc 0%, #e2e8f0 42%, #64748b 86%, #1e293b 100%);
      box-shadow:
        0 10px 20px rgba(0, 0, 0, 0.72),
        inset 0 4px 10px rgba(255, 255, 255, 0.9),
        inset 0 -6px 12px rgba(15, 23, 42, 0.55);
      border: 2px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease;
      transform: translate(0, 0) rotate(0deg) scale(1);
      opacity: 1;
    }
    .bowl-base-ring {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #1e293b 0%, #090d16 90%);
      border: 1.5px solid #f6c453;
      box-shadow:
        inset 0 2px 5px rgba(0, 0, 0, 0.7),
        0 0 8px rgba(246, 196, 83, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 7.5px;
      font-weight: 950;
      color: #ffe699;
      letter-spacing: 0.3px;
      line-height: 1.15;
      text-align: center;
      padding: 3px;
    }

    /* LẮC BÁT CHỈ 1 LẦN KHI ĐẬY NẮP PHIÊN MỚI */
    .plate-arena.shake-once {
      animation: arenaShakeOnce 0.55s cubic-bezier(0.36, 0.07, 0.19, 0.97) 1;
    }
    @keyframes arenaShakeOnce {
      0%   { transform: translate(0, 0) rotate(0deg) scale(1); }
      15%  { transform: translate(-5px, -3px) rotate(-5deg) scale(1.03); }
      32%  { transform: translate(5px, 3px) rotate(5deg) scale(1.03); }
      48%  { transform: translate(-4px, 3px) rotate(-4deg) scale(1.02); }
      65%  { transform: translate(4px, -3px) rotate(4deg) scale(1.02); }
      82%  { transform: translate(-2px, 2px) rotate(-2deg) scale(1.01); }
      100% { transform: translate(0, 0) rotate(0deg) scale(1); }
    }

    .ceramic-bowl.opened {
      transform: translate(92px, -74px) rotate(26deg) scale(0.8);
      opacity: 0;
      pointer-events: none;
    }

    .side-col {
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      padding: 12px 4px;
      border-radius: 15px;
      background: rgba(10, 12, 18, 0.56);
      backdrop-filter: blur(2px);
      border: 1.5px solid rgba(255, 255, 255, 0.18);
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .side-col:active {
      transform: scale(0.95);
    }
    .side-col.selected {
      background: rgba(246, 196, 83, 0.14);
      border-color: rgba(246, 196, 83, 0.85);
      box-shadow: 0 0 14px rgba(246, 196, 83, 0.25);
    }
    .side-name {
      font-size: 20px;
      font-weight: 950;
      letter-spacing: 0.6px;
      line-height: 1.05;
    }
    .side-col.tai .side-name {
      color: #f9fafb;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
    }
    .side-col.xiu .side-name {
      color: #fde68a;
      text-shadow: 0 2px 8px rgba(245, 158, 11, 0.35);
    }
    .side-pool {
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      font-variant-numeric: tabular-nums;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-my-bet {
      font-size: 9.5px;
      font-weight: 800;
      color: #6ee7b7;
      min-height: 13px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-cuoc-btn {
      margin-top: 2px;
      background: linear-gradient(180deg, #52525b 0%, #27272a 100%);
      border: 1.5px solid #d4d4d8;
      color: #ffffff;
      font-size: 10.5px;
      font-weight: 900;
      letter-spacing: 0.3px;
      padding: 5px 8px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.55);
      transition: transform 0.1s ease, border-color 0.15s ease;
      width: 92%;
      max-width: 104px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .side-col.selected .side-cuoc-btn {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      border-color: #fef08a;
      color: #111827;
    }
    .side-cuoc-btn.ready-confirm {
      animation: pulseConfirmBtn 1s infinite alternate;
    }
    @keyframes pulseConfirmBtn {
      from { box-shadow: 0 0 6px rgba(250, 204, 21, 0.5); }
      to { box-shadow: 0 0 14px rgba(250, 204, 21, 0.95); }
    }
    .side-cuoc-btn:active {
      transform: scale(0.94);
    }
    .side-players {
      font-size: 10px;
      color: #d1d5db;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 3px;
    }

    /* HÀNG 5 Ô CƯỢC VỊ THU GỌN: [4T, 4Đ] | [2Đ 2T GIỮA] | [3Đ 1T, 3T 1Đ] */
    .xd-sub-grid {
      margin-top: 6px;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      width: 96%;
      margin-left: auto;
      margin-right: auto;
    }
    .xd-sub-btn {
      min-width: 0;
      min-height: 50px;
      background: rgba(10, 12, 18, 0.84);
      border: 1.5px solid rgba(246, 196, 83, 0.36);
      border-radius: 12px;
      padding: 4px 2px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      transition: all 0.15s ease;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.55);
    }
    .xd-sub-btn.center-mid {
      border-color: rgba(246, 196, 83, 0.72);
      background: rgba(18, 21, 30, 0.9);
    }
    .xd-sub-btn:active {
      transform: scale(0.95);
    }
    .xd-sub-btn.selected {
      background: rgba(246, 196, 83, 0.24);
      border-color: #fde047;
      box-shadow: 0 0 12px rgba(246, 196, 83, 0.38);
    }
    .xd-sub-btn.ready-confirm {
      border-color: #fef08a;
      animation: pulseConfirmBtn 1s infinite alternate;
    }
    .xd-sub-icons {
      font-size: 9.8px;
      line-height: 1.1;
      letter-spacing: -0.6px;
      white-space: nowrap;
    }
    .xd-sub-rate {
      font-size: 9.5px;
      font-weight: 950;
      color: var(--gold-bright);
      line-height: 1.1;
    }
    .xd-sub-mybet {
      font-size: 8px;
      font-weight: 800;
      color: #6ee7b7;
      min-height: 10px;
      line-height: 1.1;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .xd-sub-action {
      font-size: 8.5px;
      font-weight: 900;
      color: #f9fafb;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      padding: 1.5px 5px;
      max-width: 96%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .xd-sub-btn.selected .xd-sub-action {
      background: linear-gradient(180deg, #fde047 0%, #d97706 100%);
      color: #111827;
    }

    /* BẢNG SOI CẦU XÓC ĐĨA THU NHỎ NẰM NGOÀI CHIẾU */
    .xd-cau-panel {
      margin: 0 auto 6px;
      background: rgba(8, 9, 13, 0.94);
      border: 1px solid rgba(246, 196, 83, 0.5);
      border-radius: 10px;
      padding: 3px 4px 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
      width: 76%;
      max-width: 290px;
    }
    .xd-cau-grid-wrap {
      position: relative;
      width: 100%;
      overflow-x: auto;
      background: #06070a;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 6px;
      padding: 1.5px;
    }
    .xd-cau-grid {
      display: grid;
      grid-template-rows: repeat(6, 9.5px);
      grid-auto-flow: column;
      grid-auto-columns: 9.5px;
      gap: 1px;
      background: rgba(255, 255, 255, 0.08);
      width: max-content;
      min-width: 100%;
    }
    .xd-cau-cell {
      background: #0a0c10;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .xd-cau-bead {
      width: 8.2px;
      height: 8.2px;
      border-radius: 50%;
      font-size: 6.2px;
      font-weight: 950;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #facc15;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
      z-index: 2;
    }
    .xd-cau-bead.chan {
      background: radial-gradient(circle at 32% 28%, #f87171 0%, #dc2626 65%, #7f1d1d 100%);
      color: #ffffff;
      border-color: #fde047;
    }
    .xd-cau-bead.le {
      background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 72%, #cbd5e1 100%);
      color: #111827;
      border-color: #eab308;
    }
    .xd-cau-bead.latest {
      box-shadow: 0 0 0 1.4px #38bdf8, 0 0 6px rgba(56, 189, 248, 0.9);
    }
    .xd-cau-stats {
      margin-top: 3px;
    }
    .xd-cau-labels {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9.5px;
      font-weight: 950;
      letter-spacing: 0.4px;
      margin-bottom: 2px;
      padding: 0 2px;
    }
    .xd-cau-labels .lbl-chan {
      color: #ef4444;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .xd-cau-labels .lbl-le {
      color: #ffffff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85);
    }
    .xd-cau-bar {
      width: 100%;
      height: 12px;
      border-radius: 999px;
      background: #ffffff;
      border: 1px solid rgba(246, 196, 83, 0.65);
      overflow: hidden;
      display: flex;
      align-items: center;
      position: relative;
      box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
    }
    .xd-cau-bar-chan {
      height: 100%;
      background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%);
      color: #ffffff;
      font-size: 8.8px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
      white-space: nowrap;
      overflow: hidden;
    }
    .xd-cau-bar-le {
      height: 100%;
      background: linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%);
      color: #111827;
      font-size: 8.8px;
      font-weight: 950;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.35s ease;
      white-space: nowrap;
      overflow: hidden;
    }

    /* THANH CHỌN CHIP TIỀN LUÔN HIỂN THỊ NGAY DƯỚI BÀN CƯỢC */
    .controls-card {
      margin-top: 8px;
      background: rgba(18, 21, 30, 0.96);
      border: 1.5px solid rgba(246, 196, 83, 0.55);
      border-radius: 16px;
      padding: 8px 8px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.65);
      display: block;
    }
    @keyframes slideUpBet {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .bet-panel-head {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 8px;
      font-size: 11.5px;
      font-weight: 900;
      color: var(--gold-bright);
      text-align: center;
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

    /* NÚT MŨI TÊN THOÁT CHỌN TIỀN NẰM DƯỚI BẢNG NÚT CHỌN TIỀN */
    .exit-arrow-wrap {
      margin-top: 8px;
      display: flex;
      justify-content: center;
    }
    .exit-arrow-btn {
      width: 100%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #d1d5db;
      border-radius: 10px;
      padding: 5px 12px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .exit-arrow-btn:active {
      transform: scale(0.97);
      background: rgba(255, 255, 255, 0.12);
    }

    .toast-banner {
      margin-top: 9px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 800;
      min-height: 18px;
      color: var(--gold-bright);
    }
    .toast-banner.win { color: #34d399; }
    .toast-banner.lose { color: #f87171; }

    /* BỐ CỤC 70% KHUNG CHAT - 30% TOP THẮNG */
    .social-split-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 7fr 3fr;
      gap: 6px;
      align-items: stretch;
    }
    .chat-card, .top-win-card {
      background: rgba(18, 21, 30, 0.95);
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
      letter-spacing: 0.2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .section-head-sub {
      font-size: 9.5px;
      font-weight: 700;
      color: #6ee7b7;
      white-space: nowrap;
    }
    .chat-feed {
      height: 158px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 2px;
      scroll-behavior: smooth;
    }
    .chat-feed::-webkit-scrollbar {
      width: 2.5px;
    }
    .chat-feed::-webkit-scrollbar-thumb {
      background: rgba(246, 196, 83, 0.35);
      border-radius: 99px;
    }
    .chat-msg {
      font-size: 11px;
      line-height: 1.32;
      background: rgba(255, 255, 255, 0.035);
      border-radius: 7px;
      padding: 3.5px 6px;
      word-break: break-word;
      user-select: text;
    }
    .chat-msg.me {
      background: rgba(246, 196, 83, 0.14);
      border: 1px solid rgba(246, 196, 83, 0.3);
    }
    .chat-vip {
      display: inline-block;
      font-size: 8.5px;
      font-weight: 900;
      padding: 0 4px;
      border-radius: 4px;
      margin-right: 3px;
      background: linear-gradient(135deg, #fde047, #d97706);
      color: #111827;
      vertical-align: middle;
    }
    .chat-user {
      font-weight: 800;
      color: #fde047;
      margin-right: 4px;
    }
    .chat-msg.me .chat-user {
      color: #6ee7b7;
    }
    .chat-text {
      color: #f3f4f6;
    }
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
      user-select: text;
    }
    .chat-input:focus {
      border-color: rgba(246, 196, 83, 0.7);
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
      flex-shrink: 0;
    }
    .chat-send-btn:active {
      transform: scale(0.95);
    }

    /* CỘT TOP THẮNG 30% BÊN PHẢI */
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
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(255, 255, 255, 0.04));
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
    .rank-2 .rank-badge {
      background: linear-gradient(135deg, #e5e7eb, #9ca3af);
      color: #111827;
    }
    .rank-3 .rank-badge {
      background: linear-gradient(135deg, #fdba74, #c2410c);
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
      font-variant-numeric: tabular-nums;
      font-size: 9.5px;
      padding-left: 19px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-title">
      <span>⚪ XÓC ĐĨA HUB</span>
    </div>
    <div class="balance-chip">
      <span>💰</span>
      <span id="balanceDisplay">...</span>
    </div>
  </div>

  <div class="app-wrap">
    <div class="banner-header">
      <div class="hero-taixiu">XÓC ĐĨA</div>
      <div class="session-meta">
        <span id="roundCode">#7000001</span>
        <span class="live-pill">🟢 SERVER CHUNG LIVE</span>
      </div>
    </div>

    <!-- BẢNG CẦU XÓC ĐĨA NHỎ NẰM NGOÀI CHIẾU -->
    <div class="xd-cau-panel">
      <div class="xd-cau-grid-wrap" id="xdCauWrap">
        <div class="xd-cau-grid" id="beadTrack"></div>
      </div>
      <div class="xd-cau-stats">
        <div class="xd-cau-labels">
          <span class="lbl-chan">CHẴN</span>
          <span class="lbl-le">LẺ</span>
        </div>
        <div class="xd-cau-bar">
          <div class="xd-cau-bar-chan" id="xdChanPct" style="width: 50%;">50%</div>
          <div class="xd-cau-bar-le" id="xdLePct" style="width: 50%;">50%</div>
        </div>
      </div>
    </div>

    <div class="table-board">
      <div class="status-strip" id="statusStrip" style="margin-bottom: 4px;">BẮT ĐẦU CƯỢC</div>

      <div class="arena-row" style="align-items: start; margin-top: -2px;">
        <!-- CỘT CHẴN (NÂNG LÊN TRÊN) -->
        <div class="side-col tai" id="colTAI" style="margin-top: -14px; padding: 10px 4px;" onclick="placeDirectBet('TAI')">
          <div class="side-name">CHẴN</div>
          <div class="side-pool" id="poolTAI">0</div>
          <div class="side-my-bet" id="myBetTAI"></div>
          <div class="side-players">👤 <span id="cntTAI">0</span></div>
        </div>

        <!-- TRUNG TÂM: ĐĨA + 4 QUÂN VỊ + BÁT ÚP (NÂNG LÊN TRÊN) -->
        <div class="center-col" style="padding-top: 0px; margin-top: -4px;">
          <div class="plate-arena" id="plateArena">
            <div class="ceramic-plate">
              <div class="ceramic-plate-inner">
                <div class="xd-coin xd-coin-1" id="coin1"></div>
                <div class="xd-coin xd-coin-2" id="coin2"></div>
                <div class="xd-coin xd-coin-3" id="coin3"></div>
                <div class="xd-coin xd-coin-4" id="coin4"></div>
              </div>
            </div>

            <div class="score-badge-circle" id="scoreCircleBadge">2Đ</div>

            <div class="ceramic-bowl" id="ceramicBowl">
              <div class="bowl-base-ring">GAME BÀI<br>HUB</div>
            </div>
          </div>
          <div style="font-size:11px;font-weight:900;color:#fde68a;background:#18181b;border:1px solid rgba(246,196,83,0.55);padding:2px 10px;border-radius:999px;" id="hubTimerBadge">30s</div>
        </div>

        <!-- CỘT LẺ (NÂNG LÊN TRÊN) -->
        <div class="side-col xiu" id="colXIU" style="margin-top: -14px; padding: 10px 4px;" onclick="placeDirectBet('XIU')">
          <div class="side-name">LẺ</div>
          <div class="side-pool" id="poolXIU">0</div>
          <div class="side-my-bet" id="myBetXIU"></div>
          <div class="side-players"><span id="cntXIU">0</span> 👤</div>
        </div>
      </div>

      <!-- HÀNG 5 Ô CƯỢC VỊ VUÔNG GÓC TO RÕ: [4T + 4Đ] | [2Đ 2T GIỮA] | [3Đ 1T + 3T 1Đ] -->
      <div class="xd-sub-grid">
        <button type="button" class="xd-sub-btn" id="colW4" onclick="placeDirectBet('W4')">
          <div class="xd-sub-icons">⚪️⚪️⚪️⚪️</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetW4"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR4" onclick="placeDirectBet('R4')">
          <div class="xd-sub-icons">🔴🔴🔴🔴</div>
          <div class="xd-sub-rate">1:14.5</div>
          <div class="xd-sub-mybet" id="myBetR4"></div>
        </button>
        <button type="button" class="xd-sub-btn center-mid" id="colR2W2" onclick="placeDirectBet('R2W2')">
          <div class="xd-sub-icons">🔴🔴⚪️⚪️</div>
          <div class="xd-sub-rate">1:2.5</div>
          <div class="xd-sub-mybet" id="myBetR2W2"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colR3W1" onclick="placeDirectBet('R3W1')">
          <div class="xd-sub-icons">🔴🔴🔴⚪️</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetR3W1"></div>
        </button>
        <button type="button" class="xd-sub-btn" id="colW3R1" onclick="placeDirectBet('W3R1')">
          <div class="xd-sub-icons">⚪️⚪️⚪️🔴</div>
          <div class="xd-sub-rate">1:3.95</div>
          <div class="xd-sub-mybet" id="myBetW3R1"></div>
        </button>
      </div>
    </div>

    <!-- DÃY CHIP TIỀN NGAY BÊN DƯỚI BÀN CƯỢC (CHỌN CHIP RỒI NHẤP Ô CẦN ĐẶT) -->
    <div class="controls-card" id="betDrawer">
      <div class="chip-row" id="chipRow"></div>
    </div>

    <div class="toast-banner" id="toastBanner"></div>

    <!-- KHU VỰC DƯỚI: 70% KHUNG CHAT LIVE - 30% TOP THẮNG -->
    <div class="social-split-grid">
      <div class="chat-card">
        <div class="section-head-row">
          <div class="section-head-title">💬 CHAT LIVE</div>
          <div class="section-head-sub" id="onlineChatCount">🟢 128</div>
        </div>
        <div class="chat-feed" id="chatFeed"></div>
        <form class="chat-input-row" onsubmit="sendPlayerChat(event)">
          <input type="text" class="chat-input" id="chatInput" maxlength="90" enterkeyhint="done" placeholder="Nhập nội dung chat..." autocomplete="off" />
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

    let selectedChip = 10000;  // Mức chip tiền đang chọn (mặc định 10K, nhấp ô nào đặt thẳng ô đó)
    let lastRenderedRound = -1;
    let lastSettledRound = -1;
    let serverState = null;
    let isSubmitting = false;

    const CHIPS = [
      { value: 10000, label: "10K", short: "10K" },
      { value: 20000, label: "20K", short: "20K" },
      { value: 50000, label: "50K", short: "50K" },
      { value: 100000, label: "100K", short: "100K" },
      { value: 200000, label: "200K", short: "200K" },
      { value: 500000, label: "500K", short: "500K" },
      { value: 1000000, label: "1M", short: "1M" },
      { value: "ALL", label: "🔥 ALL IN", short: "ALL IN", allin: true }
    ];

    const PIP_PATTERNS = {
      1: [0,0,0, 0,1,0, 0,0,0],
      2: [1,0,0, 0,0,0, 0,0,1],
      3: [1,0,0, 0,1,0, 0,0,1],
      4: [1,0,1, 0,0,0, 1,0,1],
      5: [1,0,1, 0,1,0, 1,0,1],
      6: [1,0,1, 1,0,1, 1,0,1]
    };

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("vi-VN");
    }
    function fmtMoney(n) {
      return fmtNum(n) + "đ";
    }
    function getChipShortLabel(val) {
      const found = CHIPS.find(c => c.value === val);
      return found ? found.short : fmtNum(val);
    }

    function renderDie(id, val) {
      const el = document.getElementById(id);
      if (!el) return;
      const pat = PIP_PATTERNS[val] || PIP_PATTERNS[1];
      const red = val === 1 || val === 4;
      el.innerHTML = pat.map(p =>
        p ? \`<span class="pip \${red ? "red" : ""}"></span>\` : \`<span class="pip empty"></span>\`
      ).join("");
    }

    function getXocDiaSymbolInfo(item) {
      // Ký hiệu theo bảng ảnh 2:
      // 4 đỏ -> chữ 4 nền đỏ (CHẴN) | 4 trắng -> chữ 0 nền đỏ (CHẴN) | 2 đỏ 2 trắng -> chữ 2 nền đỏ (CHẴN)
      // 1 trắng 3 đỏ -> chữ 1 nền trắng (LẺ) | 3 trắng 1 đỏ -> chữ 3 nền trắng (LẺ)
      let redCount = 2;
      if (typeof item === "object" && item !== null && typeof item.redCount === "number") {
        redCount = item.redCount;
      } else if (typeof item === "number") {
        redCount = item;
      }
      if (redCount === 4) return { label: "4", isChan: true };
      if (redCount === 0) return { label: "0", isChan: true };
      if (redCount === 2) return { label: "2", isChan: true };
      if (redCount === 3) return { label: "1", isChan: false };
      return { label: "3", isChan: false };
    }

    function renderBeads(history) {
      const track = document.getElementById("beadTrack");
      if (!track) return;
      const fallback = [2,3,3,3,2,2,3,2,3,3,3,1,4,2,1,4,2,1,2,3,3,3,2,2,2,0,2,0,3,1,2,2,2,4,0,2,2,1,3,1,1,1,3,0];
      const rawList = Array.isArray(history) && history.length ? history : fallback;
      const items = rawList.map(getXocDiaSymbolInfo);

      const chanTotal = items.filter(x => x.isChan).length;
      const total = items.length || 1;
      const chanPct = Math.round((chanTotal / total) * 100);
      const lePct = 100 - chanPct;
      const chanEl = document.getElementById("xdChanPct");
      const leEl = document.getElementById("xdLePct");
      if (chanEl) {
        chanEl.style.width = chanPct + "%";
        chanEl.textContent = chanPct + "%";
      }
      if (leEl) {
        leEl.style.width = lePct + "%";
        leEl.textContent = lePct + "%";
      }

      const ROWS = 6;
      const grid = [];
      const ensureCol = (c) => {
        while (grid.length <= c) grid.push(new Array(ROWS).fill(null));
      };

      let curCol = 0;
      let curRow = 0;
      let lastSide = null;
      let streakStartCol = 0;

      items.forEach((info, idx) => {
        const isLast = idx === items.length - 1;
        if (lastSide === null) {
          curCol = 0;
          curRow = 0;
          streakStartCol = 0;
        } else if (info.isChan === lastSide) {
          if (curRow + 1 < ROWS) {
            ensureCol(curCol);
            if (!grid[curCol][curRow + 1]) {
              curRow += 1;
            } else {
              curCol += 1;
            }
          } else {
            curCol += 1;
          }
        } else {
          streakStartCol += 1;
          curCol = streakStartCol;
          curRow = 0;
          ensureCol(curCol);
          while (grid[curCol][0]) {
            streakStartCol += 1;
            curCol = streakStartCol;
            ensureCol(curCol);
          }
        }
        ensureCol(curCol);
        grid[curCol][curRow] = { ...info, isLast };
        lastSide = info.isChan;
      });

      const minCols = 18;
      while (grid.length < minCols) {
        grid.push(new Array(ROWS).fill(null));
      }

      let html = "";
      for (let c = 0; c < grid.length; c++) {
        for (let r = 0; r < ROWS; r++) {
          const cell = grid[c][r];
          if (cell) {
            const cls = cell.isChan ? "chan" : "le";
            const lastCls = cell.isLast ? " latest" : "";
            html += \`<div class="xd-cau-cell"><span class="xd-cau-bead \${cls}\${lastCls}">\${cell.label}</span></div>\`;
          } else {
            html += \`<div class="xd-cau-cell"></div>\`;
          }
        }
      }
      track.innerHTML = html;
      const wrap = document.getElementById("xdCauWrap");
      if (wrap) wrap.scrollLeft = wrap.scrollWidth;
    }

    let pendingBetsCount = 0;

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

    // Chọn mức chip tiền bên dưới
    function selectChipAmount(chipVal) {
      selectedChip = chipVal;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.selectionChanged();
      renderChips();
    }

    // Nhấp trực tiếp vào ô cửa cược: cập nhật giao diện tức thì (0ms) + gửi server ngầm
    async function placeDirectBet(side) {
      if (!serverState || !serverState.canBet) {
        setToast("⛔ Đã hết thời gian đặt cược phiên này!", "lose");
        return;
      }
      if (!selectedChip) {
        setToast("⚠️ Vui lòng chọn chip tiền bên dưới trước!", "lose");
        return;
      }

      const chosenChip = selectedChip;
      const curBal = Number(serverState.balance || 0);
      const estAmount = chosenChip === "ALL" ? curBal : Number(chosenChip || 0);
      if (estAmount <= 0 || curBal < estAmount) {
        setToast(\`Số dư không đủ (\${fmtMoney(curBal)})!\`, "lose");
        return;
      }

      const XD_SIDE_NAMES = {
        TAI: "CHẴN",
        XIU: "LẺ",
        W4: "4 TRẮNG ⚪️⚪️⚪️⚪️",
        R4: "4 ĐỎ 🔴🔴🔴🔴",
        R3W1: "3 ĐỎ 1 TRẮNG 🔴🔴🔴⚪️",
        W3R1: "3 TRẮNG 1 ĐỎ ⚪️⚪️⚪️🔴",
        R2W2: "2 ĐỎ 2 TRẮNG 🔴🔴⚪️⚪️"
      };

      const prevSnapshot = {
        balance: curBal,
        myBetTAI: Number(serverState.myBetTAI || 0),
        myBetXIU: Number(serverState.myBetXIU || 0),
        myBetW4: Number(serverState.myBetW4 || 0),
        myBetR4: Number(serverState.myBetR4 || 0),
        myBetR3W1: Number(serverState.myBetR3W1 || 0),
        myBetW3R1: Number(serverState.myBetW3R1 || 0),
        myBetR2W2: Number(serverState.myBetR2W2 || 0),
        poolTAI: Number(serverState.poolTAI || 0),
        poolXIU: Number(serverState.poolXIU || 0),
        cntTAI: Number(serverState.cntTAI || 0),
        cntXIU: Number(serverState.cntXIU || 0),
      };

      serverState.balance = Math.max(0, curBal - estAmount);
      if (side === "TAI") {
        if (serverState.myBetTAI === 0) serverState.cntTAI += 1;
        serverState.myBetTAI += estAmount;
        serverState.poolTAI += estAmount;
      } else if (side === "XIU") {
        if (serverState.myBetXIU === 0) serverState.cntXIU += 1;
        serverState.myBetXIU += estAmount;
        serverState.poolXIU += estAmount;
      } else {
        serverState["myBet" + side] = Number(serverState["myBet" + side] || 0) + estAmount;
        if (side === "W4" || side === "R4" || side === "R2W2") {
          serverState.poolTAI += estAmount;
        } else {
          serverState.poolXIU += estAmount;
        }
      }

      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
      setToast(\`✅ Cược \${XD_SIDE_NAMES[side] || side} -\${fmtMoney(estAmount)} thành công!\`, "win");
      updateUI();

      pendingBetsCount += 1;
      isSubmitting = true;
      try {
        const res = await fetch("/api/xocdia/bet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: resolveTelegramUserId(),
            initData: getInitDataRaw(),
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
            serverTimeOffsetMs = data.state.serverNow - Date.now();
          }
          serverState = data.state;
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

    function triggerSingleBowlShake() {
      const arena = document.getElementById("plateArena");
      arena.classList.remove("shake-once");
      void arena.offsetWidth;
      arena.classList.add("shake-once");
    }

    function updateUI() {
      if (!serverState) return;

      document.getElementById("roundCode").textContent = \`#\${serverState.roundId}\`;
      document.getElementById("poolTAI").textContent = fmtNum(serverState.poolTAI);
      document.getElementById("poolXIU").textContent = fmtNum(serverState.poolXIU);
      document.getElementById("cntTAI").textContent = serverState.cntTAI;
      document.getElementById("cntXIU").textContent = serverState.cntXIU;

      const myTAI = serverState.myBetTAI || 0;
      const myXIU = serverState.myBetXIU || 0;
      document.getElementById("myBetTAI").textContent = myTAI > 0 ? \`Đã cược: \${fmtNum(myTAI)}đ\` : "";
      document.getElementById("myBetXIU").textContent = myXIU > 0 ? \`Đã cược: \${fmtNum(myXIU)}đ\` : "";

      document.getElementById("colTAI").classList.toggle("selected", myTAI > 0);
      document.getElementById("colXIU").classList.toggle("selected", myXIU > 0);

      const subKeys = ["W4", "R4", "R3W1", "W3R1", "R2W2"];
      subKeys.forEach((k) => {
        const betVal = Number(serverState["myBet" + k] || 0);
        const colEl = document.getElementById("col" + k);
        const myEl = document.getElementById("myBet" + k);
        if (myEl) myEl.textContent = betVal > 0 ? fmtNum(betVal) + "đ" : "";
        if (colEl) colEl.classList.toggle("selected", betVal > 0);
      });

      const badge = document.getElementById("hubTimerBadge");
      const statusEl = document.getElementById("statusStrip");
      const bowl = document.getElementById("ceramicBowl");
      const scoreCircle = document.getElementById("scoreCircleBadge");

      if (lastRenderedRound !== serverState.roundId) {
        lastRenderedRound = serverState.roundId;
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");
        setToast("");
        if (serverState.phase === "BETTING") {
          triggerSingleBowlShake();
        }
      }

      if (serverState.phase === "BETTING") {
        bowl.classList.remove("opened");
        scoreCircle.classList.remove("visible");

        if (serverState.elapsedInRound < 6) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "BẮT ĐẦU CƯỢC";
        } else if (!serverState.canBet) {
          statusEl.classList.remove("hidden");
          statusEl.textContent = "NGỪNG NHẬN CƯỢC";
        } else {
          statusEl.classList.add("hidden");
        }

        badge.textContent = serverState.canBet
          ? \`\${serverState.timeLeft}s\`
          : \`\${serverState.timeLeft}s\`;
      } else {
        statusEl.classList.add("hidden");
        bowl.classList.add("opened");

        if (serverState.coins) {
          const coins = serverState.coins;
          coins.forEach((v, i) => {
            const el = document.getElementById("coin" + (i + 1));
            if (el) {
              el.className = "xd-coin xd-coin-" + (i + 1) + (v === 1 ? " red" : " white");
            }
          });
          const redCnt = coins.reduce((s, x) => s + x, 0);
          scoreCircle.textContent = redCnt === 0 ? "4T" : (redCnt + "Đ");
          scoreCircle.classList.add("visible");
        }

        badge.textContent = \`\${serverState.timeLeft}s\`;

        if (serverState.settlement && lastSettledRound !== serverState.roundId) {
          lastSettledRound = serverState.roundId;
          const st = serverState.settlement;
          if (st.payout > 0) {
            setToast(\`🎉 CHÚC MỪNG BẠN THẮNG +\${fmtMoney(st.payout)}!\`, "win");
            if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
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
    let serverTimeOffsetMs = 0;
    let isSyncingNow = false;
    async function syncServerState(force = false) {
      if (isSubmitting && !force) return;
      if (isSyncingNow && !force) return;
      isSyncingNow = true;
      const mySeq = ++syncSeq;
      const reqStart = Date.now();
      try {
        const res = await fetch("/api/xocdia/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: resolveTelegramUserId(), initData: getInitDataRaw() })
        });
        const data = await res.json();
        if (mySeq !== syncSeq || (isSubmitting && !force)) return;
        if (data.ok && data.state) {
          if (typeof data.state.serverNow === "number") {
            const rttHalf = Math.floor((Date.now() - reqStart) / 2);
            serverTimeOffsetMs = (data.state.serverNow + rttHalf) - Date.now();
          }
          serverState = data.state;
          updateUI();
        }
      } catch (e) {} finally {
        isSyncingNow = false;
      }
    }

    function tickLocalClockFast() {
      if (!serverState) return;
      const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
      const roundId = 7000000 + Math.floor(estServerSec / 40);
      const elapsed = estServerSec % 40;
      const isBetting = elapsed < 30;
      const timeLeft = isBetting ? (30 - elapsed) : (40 - elapsed);
      const canBet = isBetting && timeLeft > 5;

      if (
        serverState.roundId !== roundId ||
        serverState.phase !== (isBetting ? "BETTING" : "RESULT") ||
        serverState.timeLeft !== timeLeft ||
        serverState.canBet !== canBet
      ) {
        serverState.roundId = roundId;
        serverState.elapsedInRound = elapsed;
        serverState.phase = isBetting ? "BETTING" : "RESULT";
        serverState.timeLeft = timeLeft;
        serverState.canBet = canBet;
        updateUI();
      }
    }

    const BOT_USERNAMES = [
      "Tay666668", "tayphu500k", "lungmat5885", "hoai0171286", "haixin2chuc",
      "Anhminhbao1", "traihn1991", "baolamMamam", "choxincaitetton", "the-ky",
      "linhgl021", "vtdaivip", "Bomalkam", "KhongMinh369", "ggggghhvgvvv",
      "Bulonnghena", "chinecon1234999", "thichconcugicu", "gamelol2024", "cmbohup",
      "6368locss", "minhquan88", "datvip99", "tuanae123", "hungpro79",
      "namtayto", "kietsoicau", "longbep68", "phongallin", "duy9x_hn"
    ];

    const usedRecentChats = new Set();
    let lastChatRoundAnnounced = -1;
    let myTotalWonAmount = 0;
    let debateState = null; // Lưu luồng tranh cãi giữa 2 người chơi

    function pickRandomUser(excludeName = "") {
      const pool = BOT_USERNAMES.filter(u => u !== excludeName);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function pickUniqueLine(candidates) {
      const fresh = candidates.filter(line => !usedRecentChats.has(line));
      const list = fresh.length > 0 ? fresh : candidates;
      const chosen = list[Math.floor(Math.random() * list.length)];
      usedRecentChats.add(chosen);
      if (usedRecentChats.size > 45) {
        const first = usedRecentChats.values().next().value;
        usedRecentChats.delete(first);
      }
      return chosen;
    }

    function analyzeBeadPattern(history) {
      const raw = Array.isArray(history) && history.length ? history : [2,3,2,3,2,3,4,1,4,1,2,3,2,3,2,1];
      const h = raw.map(v => (typeof v === "number" ? (v % 2 === 0 ? 1 : 0) : 1));
      const last = h[h.length - 1];
      let streak = 1;
      for (let i = h.length - 2; i >= 0; i--) {
        if (h[i] === last) streak++;
        else break;
      }
      const tail4 = h.slice(-4).join("");
      const tail6 = h.slice(-6).join("");
      if (streak >= 4) {
        return {
          type: "BET",
          side: last === 1 ? "T" : "X",
          streak,
          desc: \`bệt \${last === 1 ? "tài" : "xỉu"} \${streak} tay\`
        };
      }
      if (tail4 === "1010" || tail4 === "0101") {
        return {
          type: "1-1",
          side: last === 1 ? "X" : "T",
          streak: 1,
          desc: "cầu 1-1"
        };
      }
      if (tail6 === "100111" || tail6 === "011000") {
        return {
          type: "1-2-3",
          side: last === 1 ? "T" : "X",
          streak: 3,
          desc: "cầu 1-2-3"
        };
      }
      if (tail4 === "1100" || tail4 === "0011") {
        return {
          type: "2-2",
          side: last === 1 ? "T" : "X",
          streak: 2,
          desc: "cầu 2-2"
        };
      }
      return {
        type: "MIX",
        side: Math.random() < 0.5 ? "T" : "X",
        streak,
        desc: "cầu 1-2-1"
      };
    }

    const CHAT_HISTORY_QUEUE = [];

    function isTooSimilarToRecent(text) {
      const norm = text.toLowerCase().trim();
      if (CHAT_HISTORY_QUEUE.includes(norm)) return true;
      const prefix = norm.slice(0, 12);
      return CHAT_HISTORY_QUEUE.some(old => old.slice(0, 12) === prefix);
    }

    function recordChatHistory(text) {
      const norm = text.toLowerCase().trim();
      CHAT_HISTORY_QUEUE.push(norm);
      if (CHAT_HISTORY_QUEUE.length > 80) {
        CHAT_HISTORY_QUEUE.shift();
      }
    }

    function pickOne(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function buildDynamicNaturalChat() {
      const h = serverState && serverState.history ? serverState.history : [1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,1];
      const pat = analyzeBeadPattern(h);
      const isResultPhase = serverState && serverState.phase === "RESULT" && Array.isArray(serverState.coins);

      const s = Math.random() < 0.56 ? (pat.side === "T" ? "c" : "l") : pickOne(["c", "l"]);
      const opp = s === "c" ? "l" : "c";
      const sWord = s === "c" ? pickOne(["c", "chẵn"]) : pickOne(["l", "lẻ"]);
      const amt = pickOne(["10k", "20k", "50k", "100k", "200k", "300k", "500k", "1m", "allin"]);
      const verbBet = pickOne(["vã", "múc", "theo", "vào", "đập", "chốt", "quất", "nhồi", "lót"]);
      const tailTag = pickOne(["", " ae", " ae ơi", " r", " nhé", " xem sao", " thử vận", " cho ấm", " nhẹ nhàng"]);
      const emotion = pickOne(["vl", "vcl", "kìa", "thật sự", "ngọt", "căng đét", "nét", "phê"]);

      if (isResultPhase) {
        const redCnt = serverState.coins.reduce((a, b) => a + b, 0);
        const isEven = redCnt % 2 === 0;
        const winS = isEven ? "c" : "l";
        const loseS = isEven ? "l" : "c";
        const winWord = isEven ? pickOne(["c", "chẵn"]) : pickOne(["l", "lẻ"]);
        const desc = redCnt === 4 ? "4 đỏ" : redCnt === 0 ? "4 trắng" : \`\${redCnt} đỏ \${4 - redCnt} trắng\`;

        if (redCnt === 4 || redCnt === 0) {
          return pickOne([
            \`nổ tứ tử \${desc} x3 \${emotion}\`,
            \`húp tứ \${desc} ấm \${amt}\`,
            \`ra \${desc} thật kìa x3 tiền\`
          ]);
        }

        const resultMakers = [
          () => \`húp \${winWord} \${desc} \${emotion}\`,
          () => \`ăn \${winS} \${amt} ngọt nước\`,
          () => \`\${desc} \${winWord} nét\`,
          () => \`ra \${desc} \${winWord} r\`,
          () => \`gãy \${loseS} \${amt} cay vl\`,
          () => \`vừa bẻ sang \${winS} kịp lúc\`,
          () => \`thông \${winS} r ae ơi\`,
          () => \`gỡ dc tay \${winWord} mừng rớt nc mắt\`,
          () => \`đúng nhịp cầu \${winWord} luôn\`
        ];
        return pickOne(resultMakers)();
      }

      const bettingMakers = [
        () => \`\${verbBet} \${s} \${amt}\${tailTag}\`,
        () => \`tay này \${sWord} sáng cửa\${tailTag}\`,
        () => \`đang \${pat.desc} cứ \${s} mà đi\`,
        () => \`cầu 123 rõ thế này \${verbBet} \${s}\`,
        () => \`gãy tay trước r tay này gỡ \${s} \${amt}\`,
        () => \`\${s} \${amt} r chờ mở bát thôi\`,
        () => \`ae thấy cầu này \${sWord} ổn ko\`,
        () => \`bẻ \${opp} sang \${s} phát xem sao\`,
        () => \`xin vía húp tay \${s} này\`,
        () => \`nay ăn non dc \${pickOne(["500k", "1m", "2m"])} r đánh nhỏ thôi\`,
        () => \`cầu đang đẹp ae đừng bẻ vội\`,
        () => \`vừa vào bàn thấy \${pat.desc} luôn\`,
        () => \`tay này đánh thăm dò \${s} \${pickOne(["10k", "20k", "50k"])}\`,
        () => \`chốt \${sWord} r run tay quá ae\`,
        () => \`nãy h toàn về \${sWord} luôn ấy\`,
        () => \`ai đang dây đỏ cho xin 1 cửa chuẩn\`,
        () => \`nhịp \${pat.type} chạy mượt phết\`,
        () => \`thôi tay này ngồi soi cầu đã\`
      ];
      return pickOne(bettingMakers)();
    }

    function generateContextualChat() {
      const userA = pickRandomUser();

      // Tối đa chỉ 12% cơ hội có 1 câu bình luận ngắn nối tiếp, tuyệt đối không cãi nhau triền miên
      if (debateState && debateState.step === 1) {
        const { userA: prevUser, sideA } = debateState;
        debateState = null;
        const userB = pickRandomUser(prevUser);
        const oppS = sideA === "C" ? "l" : "c";
        const reply = pickOne([
          \`@\${prevUser} t lại nghiêng về \${oppS} hơn\`,
          \`thử theo \${prevUser} tay này xem\`,
          \`@\${prevUser} cầu này \${oppS} cũng đẹp mà\`
        ]);
        recordChatHistory(reply);
        return { user: userB, text: reply };
      }
      debateState = null;

      let chosen = "";
      for (let i = 0; i < 15; i++) {
        const cand = buildDynamicNaturalChat();
        if (!isTooSimilarToRecent(cand)) {
          chosen = cand;
          break;
        }
      }
      if (!chosen) {
        chosen = buildDynamicNaturalChat();
      }
      recordChatHistory(chosen);

      if (Math.random() < 0.12 && serverState && serverState.phase === "BETTING") {
        debateState = {
          userA,
          sideA: chosen.includes("l") && !chosen.includes("c") ? "L" : "C",
          step: 1
        };
      }

      return { user: userA, text: chosen };
    }

    function getMyDisplayName() {
      if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
        const u = tg.initDataUnsafe.user;
        if (u.username) return u.username;
        const full = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
        if (full) return full;
      }
      return "Bạn";
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function appendChatMessage(user, text, vip = "", isMe = false) {
      const feed = document.getElementById("chatFeed");
      if (!feed) return;
      const item = document.createElement("div");
      item.className = "chat-msg" + (isMe ? " me" : "");
      const vipHtml = vip ? \`<span class="chat-vip">\${escapeHtml(vip)}</span>\` : "";
      item.innerHTML = \`\${vipHtml}<span class="chat-user">\${escapeHtml(user)}:</span><span class="chat-text">\${escapeHtml(text)}</span>\`;
      feed.appendChild(item);
      while (feed.children.length > 35) {
        feed.removeChild(feed.firstChild);
      }
      feed.scrollTop = feed.scrollHeight;
    }

    function dismissKeyboard() {
      const input = document.getElementById("chatInput");
      if (input) {
        input.blur();
        input.setAttribute("readonly", "readonly");
        setTimeout(() => {
          input.removeAttribute("readonly");
        }, 60);
      }
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      window.scrollTo(0, 0);
    }

    function sendPlayerChat(e) {
      if (e) e.preventDefault();
      const input = document.getElementById("chatInput");
      const val = (input.value || "").trim();
      if (!val) {
        dismissKeyboard();
        return;
      }
      const myVipBadge = myTotalWonAmount >= 5000000 ? "VIP" : "";
      const myName = getMyDisplayName();
      appendChatMessage(myName, val, myVipBadge, true);
      input.value = "";
      dismissKeyboard();
      if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");

      // Nếu người chơi chat nhắc tới tài/xỉu/cầu -> người chơi khác phản hồi tự nhiên sau 1.2s
      const lower = val.toLowerCase();
      if (lower.includes("chẵn") || lower.includes("lẻ") || lower.startsWith("c") || lower.startsWith("l") || lower.includes("cầu")) {
        setTimeout(() => {
          const responder = pickRandomUser(myName);
          const isMentionTai = lower.includes("chẵn") || /^c(\s|\d|$)/.test(lower);
          const replyText = isMentionTai
            ? \`@\${myName} chuẩn luôn, t cũng đang kết tài tay này\`
            : \`@\${myName} ngược máu r, t đang vã ngược lại xem ai húp\`;
          appendChatMessage(responder, replyText, "", false);
        }, 1200);
      }
    }

    function spawnVirtualChat() {
      const msg = generateContextualChat();
      appendChatMessage(msg.user, msg.text, "", false);

      const onlineEl = document.getElementById("onlineChatCount");
      if (onlineEl) {
        const cnt = 115 + Math.floor(Math.random() * 48);
        onlineEl.textContent = \`🟢 \${cnt}\`;
      }
    }

    let topWinners = [
      { name: "tayphu500k", amount: 48650000 },
      { name: "KhongMinh369", amount: 34200000 },
      { name: "Anhminhbao1", amount: 27850000 },
      { name: "Tay666668", amount: 19400000 },
      { name: "chinecon1234999", amount: 14750000 }
    ];

    function fmtCompactWin(n) {
      const num = Number(n || 0);
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(".0", "") + "M";
      }
      return fmtNum(num);
    }

    function renderTopWinners() {
      const listEl = document.getElementById("topWinList");
      if (!listEl) return;
      const sorted = [...topWinners].sort((a, b) => b.amount - a.amount).slice(0, 5);
      listEl.innerHTML = sorted.map((item, idx) => {
        const rank = idx + 1;
        const medal = rank === 1 ? "👑" : rank;
        return \`
          <div class="top-win-item rank-\${rank}">
            <div class="top-win-top">
              <span class="rank-badge">\${medal}</span>
              <span class="top-win-name">\${escapeHtml(item.name)}</span>
            </div>
            <div class="top-win-amount">+\${fmtCompactWin(item.amount)}</div>
          </div>
        \`;
      }).join("");
    }

    function bumpLeaderboardOnRoundResult() {
      if (!serverState || serverState.phase !== "RESULT") return;
      if (lastChatRoundAnnounced === serverState.roundId) return;
      lastChatRoundAnnounced = serverState.roundId;

      const idx = Math.floor(Math.random() * topWinners.length);
      const gain = (Math.floor(Math.random() * 18) + 5) * 100000;
      topWinners[idx].amount += gain;

      if (serverState.settlement && serverState.settlement.payout > 0) {
        myTotalWonAmount += serverState.settlement.payout;
        const myName = getMyDisplayName();
        const existing = topWinners.find(w => w.name === myName);
        if (existing) {
          existing.amount += serverState.settlement.payout;
        } else {
          topWinners.push({ name: myName, amount: serverState.settlement.payout });
        }
      }
      renderTopWinners();
      spawnVirtualChat();
    }

    function initGame() {
      if (tg) {
        tg.ready();
        tg.expand();
      }
      renderChips();
      renderBeads();
      [1, 0, 1, 0].forEach((v, i) => {
        const el = document.getElementById("coin" + (i + 1));
        if (el) el.className = "xd-coin xd-coin-" + (i + 1) + (v === 1 ? " red" : " white");
      });
      renderTopWinners();
      for (let i = 0; i < 5; i++) {
        const initMsg = generateContextualChat();
        appendChatMessage(initMsg.user, initMsg.text, "", false);
      }
      const chatInputEl = document.getElementById("chatInput");
      if (chatInputEl) {
        chatInputEl.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.keyCode === 13) {
            ev.preventDefault();
            sendPlayerChat(ev);
          }
        });
      }
      ["touchstart", "pointerdown", "mousedown"].forEach((evtName) => {
        document.addEventListener(evtName, (ev) => {
          const active = document.activeElement;
          const inputEl = document.getElementById("chatInput");
          const isInputFocused = (active && active.id === "chatInput") || (inputEl && document.activeElement === inputEl);
          if (isInputFocused && ev.target !== inputEl && !ev.target.closest(".chat-input-row")) {
            dismissKeyboard();
          }
        }, { capture: true, passive: true });
      });

      syncServerState(true);
      let lastTriggeredBoundarySec = -1;
      setInterval(() => {
        tickLocalClockFast();
        const estServerSec = Math.floor((Date.now() + serverTimeOffsetMs) / 1000);
        const mod = estServerSec % 40;
        // Chạm đúng giây mở bát (mod === 30) hoặc phiên mới (mod === 0) -> lấy kết quả & cộng tiền thưởng ngay lập tức (0ms trễ)
        if ((mod === 30 || mod === 0) && lastTriggeredBoundarySec !== estServerSec) {
          lastTriggeredBoundarySec = estServerSec;
          syncServerState(true).then(() => {
            bumpLeaderboardOnRoundResult();
            // Kiểm tra bồi thêm sau 300ms nếu có cược mà chưa nhận settlement
            if (mod === 30 && serverState && !serverState.settlement) {
              setTimeout(() => syncServerState(true).then(() => bumpLeaderboardOnRoundResult()), 300);
            }
          });
        }
      }, 100);
      setInterval(() => {
        syncServerState().then(() => bumpLeaderboardOnRoundResult());
      }, 500);
      setInterval(spawnVirtualChat, 3600);
    }

    initGame();
  </script>
</body>
</html>`;


function buildInlineKeyboard(config, origin, userId) {
  const uidParam = encodeURIComponent(String(userId));
  const taixiuUrl = `${origin}/webapp?uid=${uidParam}`;
  const xocdiaUrl = `${origin}/xocdia?uid=${uidParam}`;
  return (config.inline_keyboard || DEFAULT_CONFIG.inline_keyboard).map((row) =>
    row.map((btn) => {
      if (btn.callback_data === "game_taixiu") {
        return { text: btn.text, web_app: { url: taixiuUrl } };
      }
      if (btn.callback_data === "game_xocdia") {
        return { text: btn.text, web_app: { url: xocdiaUrl } };
      }
      if (btn.callback_data === "game_lode3mien") {
        return { text: btn.text, web_app: { url: `${origin}/lode?uid=${uidParam}` } };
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
      return handleMiniAppBalance(request, env);
    }

    if (url.pathname === "/api/taixiu/state" && request.method === "POST") {
      return handleSharedTaiXiuState(request, env);
    }

    if (url.pathname === "/api/taixiu/bet" && request.method === "POST") {
      return handleSharedTaiXiuBet(request, env);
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
      return handleSharedXocDiaState(request, env);
    }

    if (url.pathname === "/api/xocdia/bet" && request.method === "POST") {
      return handleSharedXocDiaBet(request, env);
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
      return handleMiniAppTaiXiu(request, env);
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
const MEMORY_USER_STEP_STORE = new Map();

function removeVietnameseTones(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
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
// SERVER CHUNG TÀI XỈU ĐỒNG BỘ REAL-TIME CHO TOÀN BỘ NGƯỜI CHƠI
// =========================================================================
const SHARED_ROUND_CYCLE = 40; // 30s đặt cược + 10s mở bát & trả thưởng
const SHARED_BET_WINDOW = 30;
const SHARED_LOCK_LAST = 5;

function getSharedRoundClock() {
  const nowSec = Math.floor(Date.now() / 1000);
  const roundId = 7000000 + Math.floor(nowSec / SHARED_ROUND_CYCLE);
  const elapsedInRound = nowSec % SHARED_ROUND_CYCLE;
  const isBetting = elapsedInRound < SHARED_BET_WINDOW;
  const timeLeft = isBetting
    ? SHARED_BET_WINDOW - elapsedInRound
    : SHARED_ROUND_CYCLE - elapsedInRound;
  const canBet = isBetting && timeLeft > SHARED_LOCK_LAST;
  return {
    roundId,
    elapsedInRound,
    phase: isBetting ? "BETTING" : "RESULT",
    timeLeft,
    canBet,
  };
}

// Sinh 3 viên xúc xắc nhất quán trên toàn server cho mỗi phiên (deterministic theo roundId + secret)
async function getDeterministicRoundDice(roundId, env) {
  const seedStr = `${roundId}:${env.ADMIN_SECRET || "GAME_BAI_HUB_2026"}`;
  const data = new TextEncoder().encode(seedStr);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hashBuf);
  const d1 = (bytes[0] % 6) + 1;
  const d2 = (bytes[1] % 6) + 1;
  const d3 = (bytes[2] % 6) + 1;
  return [d1, d2, d3];
}

// Sinh lịch sử 16 phiên gần nhất nhất quán cho mọi người chơi
async function getSharedRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 15; r <= endRound; r++) {
    const [a, b, c] = await getDeterministicRoundDice(r, env);
    list.push(a + b + c >= 11 ? 1 : 0);
  }
  return list;
}

// Quỹ bàn chung cơ sở tăng dần tự nhiên theo thời gian phiên + cộng dồn cược thật của người chơi
function getAmbientPoolStats(roundId, elapsedInRound) {
  const effectiveSec = Math.min(elapsedInRound, SHARED_BET_WINDOW - SHARED_LOCK_LAST);
  const baseTai = ((roundId * 7919) % 4500000) + 1200000;
  const baseXiu = ((roundId * 6271) % 4500000) + 1200000;
  const stepTai = ((roundId * 131) % 220000) + 140000;
  const stepXiu = ((roundId * 197) % 220000) + 140000;
  return {
    ambientTai: baseTai + effectiveSec * stepTai,
    ambientXiu: baseXiu + effectiveSec * stepXiu,
    ambientCntTai: 14 + ((roundId * 7) % 25) + Math.floor(effectiveSec * 0.9),
    ambientCntXiu: 14 + ((roundId * 11) % 25) + Math.floor(effectiveSec * 0.9),
  };
}

const MEMORY_ROUND_STORE = new Map();
const MEMORY_BALANCE_STORE = new Map();

async function getSharedRoundLedger(roundId, env) {
  const key = `TX_ROUND_${roundId}`;
  if (MEMORY_ROUND_STORE.has(key)) {
    return MEMORY_ROUND_STORE.get(key);
  }
  if (env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(key, { type: "json" });
      if (raw && typeof raw === "object") {
        const parsed = {
          totalTai: Number(raw.totalTai || 0),
          totalXiu: Number(raw.totalXiu || 0),
          cntTai: Number(raw.cntTai || 0),
          cntXiu: Number(raw.cntXiu || 0),
          users: raw.users || {},
        };
        MEMORY_ROUND_STORE.set(key, parsed);
        return parsed;
      }
    } catch (e) {}
  }
  return { totalTai: 0, totalXiu: 0, cntTai: 0, cntXiu: 0, users: {} };
}

async function saveSharedRoundLedger(roundId, ledger, env) {
  const key = `TX_ROUND_${roundId}`;
  MEMORY_ROUND_STORE.set(key, ledger);
  if (MEMORY_ROUND_STORE.size > 20) {
    const firstKey = MEMORY_ROUND_STORE.keys().next().value;
    MEMORY_ROUND_STORE.delete(firstKey);
  }
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), {
      expirationTtl: 600,
    });
  } catch (e) {}
}

async function settleUserForRoundIfNeeded(roundId, userId, ledger, config, env) {
  const userEntry = ledger.users[userId];
  if (!userEntry) return null;
  const betTai = Number(userEntry.tai || 0);
  const betXiu = Number(userEntry.xiu || 0);
  const totalBet = betTai + betXiu;
  if (totalBet <= 0) return null;

  const [a, b, c] = await getDeterministicRoundDice(roundId, env);
  const total = a + b + c;
  const isBaoXiu = a === 1 && b === 1 && c === 1;
  const isBaoTai = a === 6 && b === 6 && c === 6;
  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;

  let payout = 0;
  if (isBaoXiu) {
    payout = betXiu > 0 ? Math.floor(betXiu * baoRate) : 0;
  } else if (isBaoTai) {
    payout = betTai > 0 ? Math.floor(betTai * baoRate) : 0;
  } else if (total >= 11) {
    payout = betTai > 0 ? Math.floor(betTai * rate) : 0;
  } else {
    payout = betXiu > 0 ? Math.floor(betXiu * rate) : 0;
  }

  const net = payout - totalBet;

  if (!userEntry.settled) {
    userEntry.settled = true;
    userEntry.payout = payout;
    userEntry.net = net;
    await saveSharedRoundLedger(roundId, ledger, env);
    // Chỉ cộng tiền thắng vào tài khoản Telegram liên kết
    if (payout > 0) {
      const curBal = await getUserBalance(userId, config, env);
      await setUserBalance(userId, curBal + payout, env);
    }
  }

  return {
    totalBet,
    payout: userEntry.payout ?? payout,
    net: userEntry.net ?? net,
  };
}

async function buildSharedClientState(userId, config, env, preloaded = {}) {
  const clock = preloaded.clock || getSharedRoundClock();
  const [ledger, history, balance] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getSharedRoundLedger(clock.roundId, env),
    getSharedRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : getUserBalance(userId, config, env),
  ]);
  const ambient = getAmbientPoolStats(clock.roundId, clock.elapsedInRound);
  const userEntry = ledger.users[userId] || { tai: 0, xiu: 0 };

  let dice = null;
  let settlement = null;
  let finalBalance = balance;
  if (clock.phase === "RESULT") {
    dice = await getDeterministicRoundDice(clock.roundId, env);
    const wasSettled = Boolean(userEntry.settled);
    settlement = await settleUserForRoundIfNeeded(clock.roundId, userId, ledger, config, env);
    if (!wasSettled && settlement && settlement.payout > 0) {
      finalBalance = balance + settlement.payout;
    }
  }

  return {
    serverNow: Date.now(),
    roundId: clock.roundId,
    elapsedInRound: clock.elapsedInRound,
    phase: clock.phase,
    timeLeft: clock.timeLeft,
    canBet: clock.canBet,
    poolTAI: ambient.ambientTai + ledger.totalTai,
    poolXIU: ambient.ambientXiu + ledger.totalXiu,
    cntTAI: ambient.ambientCntTai + ledger.cntTai,
    cntXIU: ambient.ambientCntXiu + ledger.cntXiu,
    myBetTAI: Number(userEntry.tai || 0),
    myBetXIU: Number(userEntry.xiu || 0),
    dice,
    settlement,
    history,
    balance: finalBalance,
  };
}

function extractVerifiedTelegramUserId(body) {
  if (body && typeof body.initData === "string" && body.initData.length > 0) {
    try {
      const params = new URLSearchParams(body.initData);
      const userJson = params.get("user");
      if (userJson) {
        const userObj = JSON.parse(userJson);
        if (userObj && userObj.id) {
          return String(userObj.id);
        }
      }
    } catch (e) {}
  }
  const rawId = body && body.userId ? String(body.userId).trim() : "";
  if (rawId && rawId !== "undefined" && rawId !== "null") {
    return rawId;
  }
  return "guest_demo";
}

async function handleSharedTaiXiuState(request, env) {
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const state = await buildSharedClientState(userId, config, env);
  return new Response(JSON.stringify({ ok: true, state }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

async function handleSharedTaiXiuBet(request, env) {
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const side = body.side === "XIU" ? "XIU" : "TAI";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const clock = getSharedRoundClock();
  if (!clock.canBet) {
    return new Response(
      JSON.stringify({ ok: false, error: "⛔ Đã hết thời gian đặt cược cho phiên này!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const [currentBalance, ledger] = await Promise.all([
    getUserBalance(userId, config, env),
    getSharedRoundLedger(clock.roundId, env),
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
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const newBalance = Math.max(0, currentBalance - betAmount);

  if (!ledger.users[userId]) {
    ledger.users[userId] = { tai: 0, xiu: 0, settled: false };
  }
  if (side === "TAI") {
    if (ledger.users[userId].tai === 0) ledger.cntTai += 1;
    ledger.users[userId].tai += betAmount;
    ledger.totalTai += betAmount;
  } else {
    if (ledger.users[userId].xiu === 0) ledger.cntXiu += 1;
    ledger.users[userId].xiu += betAmount;
    ledger.totalXiu += betAmount;
  }

  const [, , state] = await Promise.all([
    setUserBalance(userId, newBalance, env),
    saveSharedRoundLedger(clock.roundId, ledger, env),
    buildSharedClientState(userId, config, env, { clock, ledger, balance: newBalance }),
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



// =========================================================================
// SERVER CHUNG XÓC ĐĨA ĐỒNG BỘ REAL-TIME CHO TOÀN BỘ NGƯỜI CHƠI
// =========================================================================
async function getDeterministicXocDiaCoins(roundId, env) {
  const seedStr = `XOCDIA:${roundId}:${env.ADMIN_SECRET || "GAME_BAI_HUB_2026"}`;
  const data = new TextEncoder().encode(seedStr);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hashBuf);
  return [
    bytes[0] % 2,
    bytes[1] % 2,
    bytes[2] % 2,
    bytes[3] % 2,
  ];
}

async function getSharedXocDiaRecentHistory(currentRoundId, includeCurrent, env) {
  const endRound = includeCurrent ? currentRoundId : currentRoundId - 1;
  const list = [];
  for (let r = endRound - 44; r <= endRound; r++) {
    const coins = await getDeterministicXocDiaCoins(r, env);
    const redCnt = coins.reduce((s, v) => s + v, 0);
    list.push(redCnt); // 0: 4 trắng (0), 1: 3 trắng 1 đỏ (3), 2: 2 đỏ 2 trắng (2), 3: 1 trắng 3 đỏ (1), 4: 4 đỏ (4)
  }
  return list;
}

function getAmbientXocDiaPoolStats(roundId, elapsedInRound) {
  const effectiveSec = Math.min(elapsedInRound, SHARED_BET_WINDOW - SHARED_LOCK_LAST);
  const baseChan = ((roundId * 8317) % 4500000) + 1200000;
  const baseLe = ((roundId * 6947) % 4500000) + 1200000;
  const stepChan = ((roundId * 149) % 220000) + 140000;
  const stepLe = ((roundId * 181) % 220000) + 140000;
  return {
    ambientChan: baseChan + effectiveSec * stepChan,
    ambientLe: baseLe + effectiveSec * stepLe,
    ambientCntChan: 14 + ((roundId * 5) % 25) + Math.floor(effectiveSec * 0.9),
    ambientCntLe: 14 + ((roundId * 13) % 25) + Math.floor(effectiveSec * 0.9),
  };
}

async function getSharedXocDiaLedger(roundId, env) {
  const key = `XD_ROUND_${roundId}`;
  if (MEMORY_ROUND_STORE.has(key)) {
    return MEMORY_ROUND_STORE.get(key);
  }
  if (env.BOT_KV) {
    try {
      const raw = await env.BOT_KV.get(key, { type: "json" });
      if (raw && typeof raw === "object") {
        const parsed = {
          totalTai: Number(raw.totalTai || 0),
          totalXiu: Number(raw.totalXiu || 0),
          cntTai: Number(raw.cntTai || 0),
          cntXiu: Number(raw.cntXiu || 0),
          users: raw.users || {},
        };
        MEMORY_ROUND_STORE.set(key, parsed);
        return parsed;
      }
    } catch (e) {}
  }
  return { totalTai: 0, totalXiu: 0, cntTai: 0, cntXiu: 0, users: {} };
}

async function saveSharedXocDiaLedger(roundId, ledger, env) {
  const key = `XD_ROUND_${roundId}`;
  MEMORY_ROUND_STORE.set(key, ledger);
  if (MEMORY_ROUND_STORE.size > 40) {
    const firstKey = MEMORY_ROUND_STORE.keys().next().value;
    MEMORY_ROUND_STORE.delete(firstKey);
  }
  if (!env.BOT_KV) return;
  try {
    await env.BOT_KV.put(key, JSON.stringify(ledger), {
      expirationTtl: 600,
    });
  } catch (e) {}
}

async function settleUserForXocDiaRoundIfNeeded(roundId, userId, ledger, config, env) {
  const userEntry = ledger.users[userId];
  if (!userEntry) return null;
  const betChan = Number(userEntry.tai || 0);
  const betLe = Number(userEntry.xiu || 0);
  const betW4 = Number(userEntry.W4 || 0);
  const betR4 = Number(userEntry.R4 || 0);
  const betR3W1 = Number(userEntry.R3W1 || 0);
  const betW3R1 = Number(userEntry.W3R1 || 0);
  const betR2W2 = Number(userEntry.R2W2 || 0);
  const totalBet = betChan + betLe + betW4 + betR4 + betR3W1 + betW3R1 + betR2W2;
  if (totalBet <= 0) return null;

  const coins = await getDeterministicXocDiaCoins(roundId, env);
  const redCnt = coins.reduce((s, v) => s + v, 0);
  const isEven = redCnt % 2 === 0;
  const rate = config.xocdia_payout_rate || 1.95;
  const tuRate = config.xocdia_tu_rate || 14.5;
  const baRate = config.xocdia_ba_rate || 3.95;
  const haiRate = config.xocdia_hai_rate || 2.5;

  let payout = 0;
  if (isEven && betChan > 0) payout += Math.floor(betChan * rate);
  if (!isEven && betLe > 0) payout += Math.floor(betLe * rate);
  if (redCnt === 0 && betW4 > 0) payout += Math.floor(betW4 * tuRate);       // 4 Trắng 1:14.5
  if (redCnt === 4 && betR4 > 0) payout += Math.floor(betR4 * tuRate);       // 4 Đỏ 1:14.5
  if (redCnt === 3 && betR3W1 > 0) payout += Math.floor(betR3W1 * baRate);   // 3 Đỏ 1 Trắng 1:3.95
  if (redCnt === 1 && betW3R1 > 0) payout += Math.floor(betW3R1 * baRate);   // 3 Trắng 1 Đỏ 1:3.95
  if (redCnt === 2 && betR2W2 > 0) payout += Math.floor(betR2W2 * haiRate);  // 2 Đỏ 2 Trắng 1:2.5

  const net = payout - totalBet;

  if (!userEntry.settled) {
    userEntry.settled = true;
    userEntry.payout = payout;
    userEntry.net = net;
    await saveSharedXocDiaLedger(roundId, ledger, env);
    if (payout > 0) {
      const curBal = await getUserBalance(userId, config, env);
      await setUserBalance(userId, curBal + payout, env);
    }
  }

  return {
    totalBet,
    payout: userEntry.payout ?? payout,
    net: userEntry.net ?? net,
  };
}

async function buildSharedXocDiaClientState(userId, config, env, preloaded = {}) {
  const clock = preloaded.clock || getSharedRoundClock();
  const [ledger, history, balance] = await Promise.all([
    preloaded.ledger ? Promise.resolve(preloaded.ledger) : getSharedXocDiaLedger(clock.roundId, env),
    getSharedXocDiaRecentHistory(clock.roundId, clock.phase === "RESULT", env),
    typeof preloaded.balance === "number" ? Promise.resolve(preloaded.balance) : getUserBalance(userId, config, env),
  ]);
  const ambient = getAmbientXocDiaPoolStats(clock.roundId, clock.elapsedInRound);
  const userEntry = ledger.users[userId] || {};

  let coins = null;
  let settlement = null;
  let finalBalance = balance;
  if (clock.phase === "RESULT") {
    coins = await getDeterministicXocDiaCoins(clock.roundId, env);
    const wasSettled = Boolean(userEntry.settled);
    settlement = await settleUserForXocDiaRoundIfNeeded(clock.roundId, userId, ledger, config, env);
    if (!wasSettled && settlement && settlement.payout > 0) {
      finalBalance = balance + settlement.payout;
    }
  }

  return {
    serverNow: Date.now(),
    roundId: clock.roundId,
    elapsedInRound: clock.elapsedInRound,
    phase: clock.phase,
    timeLeft: clock.timeLeft,
    canBet: clock.canBet,
    poolTAI: ambient.ambientChan + ledger.totalTai,
    poolXIU: ambient.ambientLe + ledger.totalXiu,
    cntTAI: ambient.ambientCntChan + ledger.cntTai,
    cntXIU: ambient.ambientCntLe + ledger.cntXiu,
    myBetTAI: Number(userEntry.tai || 0),
    myBetXIU: Number(userEntry.xiu || 0),
    myBetW4: Number(userEntry.W4 || 0),
    myBetR4: Number(userEntry.R4 || 0),
    myBetR3W1: Number(userEntry.R3W1 || 0),
    myBetW3R1: Number(userEntry.W3R1 || 0),
    myBetR2W2: Number(userEntry.R2W2 || 0),
    coins,
    settlement,
    history,
    balance: finalBalance,
  };
}

async function handleSharedXocDiaState(request, env) {
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const state = await buildSharedXocDiaClientState(userId, config, env);
  return new Response(JSON.stringify({ ok: true, state }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

async function handleSharedXocDiaBet(request, env) {
  const [config, body] = await Promise.all([
    loadBotConfig(env),
    request.json().catch(() => ({})),
  ]);
  const userId = extractVerifiedTelegramUserId(body);
  const allowedSides = ["TAI", "XIU", "W4", "R4", "R3W1", "W3R1", "R2W2"];
  const side = allowedSides.includes(body.side) ? body.side : "TAI";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(JSON.stringify({ ok: false, error: config.maintenance_msg }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const clock = getSharedRoundClock();
  if (!clock.canBet) {
    return new Response(
      JSON.stringify({ ok: false, error: "⛔ Đã hết thời gian đặt cược cho phiên này!" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const [currentBalance, ledger] = await Promise.all([
    getUserBalance(userId, config, env),
    getSharedXocDiaLedger(clock.roundId, env),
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
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const newBalance = Math.max(0, currentBalance - betAmount);

  if (!ledger.users[userId]) {
    ledger.users[userId] = { tai: 0, xiu: 0, W4: 0, R4: 0, R3W1: 0, W3R1: 0, R2W2: 0, settled: false };
  }
  if (side === "TAI") {
    if (!ledger.users[userId].tai) ledger.cntTai += 1;
    ledger.users[userId].tai = (ledger.users[userId].tai || 0) + betAmount;
    ledger.totalTai += betAmount;
  } else if (side === "XIU") {
    if (!ledger.users[userId].xiu) ledger.cntXiu += 1;
    ledger.users[userId].xiu = (ledger.users[userId].xiu || 0) + betAmount;
    ledger.totalXiu += betAmount;
  } else {
    ledger.users[userId][side] = (ledger.users[userId][side] || 0) + betAmount;
    if (side === "W4" || side === "R4" || side === "R2W2") {
      ledger.totalTai += betAmount;
    } else {
      ledger.totalXiu += betAmount;
    }
  }

  const [, , state] = await Promise.all([
    setUserBalance(userId, newBalance, env),
    saveSharedXocDiaLedger(clock.roundId, ledger, env),
    buildSharedXocDiaClientState(userId, config, env, { clock, ledger, balance: newBalance }),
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

// =========================================================================
// API MINI APP DÀNH RIÊNG CHO TÀI XỈU
// =========================================================================
async function handleMiniAppBalance(request, env) {
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = extractVerifiedTelegramUserId(body);
  const balance = await getUserBalance(userId, config, env);

  return new Response(
    JSON.stringify({
      ok: true,
      balance,
      rates: {
        taixiu_payout_rate: config.taixiu_payout_rate,
        taixiu_bao_rate: config.taixiu_bao_rate,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

async function handleMiniAppTaiXiu(request, env) {
  const config = await loadBotConfig(env);
  const body = await request.json().catch(() => ({}));
  const userId = extractVerifiedTelegramUserId(body);
  const side = body.side === "XIU" ? "XIU" : "TAI";

  if (config.maintenance_mode && !isAdmin(userId, env)) {
    return new Response(
      JSON.stringify({ ok: false, error: config.maintenance_msg }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }

  const currentBalance = await getUserBalance(userId, config, env);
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
        JSON.stringify({
          ok: false,
          error: `Số dư không đủ (${currentBalance.toLocaleString("vi-VN")}đ)!`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const rate = config.taixiu_payout_rate || 1.95;
  const baoRate = config.taixiu_bao_rate || 3.0;

  const a = Math.floor(Math.random() * 6) + 1;
  const b = Math.floor(Math.random() * 6) + 1;
  const c = Math.floor(Math.random() * 6) + 1;
  const total = a + b + c;
  const isBaoXiu = a === 1 && b === 1 && c === 1;
  const isBaoTai = a === 6 && b === 6 && c === 6;

  let isWin = false;
  let winAmount = 0;
  let headline = "";

  if (isBaoXiu) {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(betAmount * baoRate) : 0;
    headline = isWin ? `💥 NỔ BÃO XỈU (1-1-1) x${baoRate}!` : `💥 NỔ BÃO XỈU (1-1-1) — THUA`;
  } else if (isBaoTai) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(betAmount * baoRate) : 0;
    headline = isWin ? `💥 NỔ BÃO TÀI (6-6-6) x${baoRate}!` : `💥 NỔ BÃO TÀI (6-6-6) — THUA`;
  } else if (total >= 11) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? `⚫ TÀI (${total} điểm) — THẮNG!` : `⚫ TÀI (${total} điểm) — THUA`;
  } else {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(betAmount * rate) : 0;
    headline = isWin ? `⚪ XỈU (${total} điểm) — THẮNG!` : `⚪ XỈU (${total} điểm) — THUA`;
  }

  const netProfit = isWin ? winAmount - betAmount : -betAmount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  return new Response(
    JSON.stringify({
      ok: true,
      isWin,
      betAmount,
      winAmount,
      newBalance,
      headline,
      dice: [a, b, c],
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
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
  const taixiuUrl = `${origin}/webapp?uid=${encodeURIComponent(String(userId))}`;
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

  const kb = {
    inline_keyboard: [
      [{ text: "✅ Đã chuyển tiền", callback_data: `deposit_confirm_${amount}` }],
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
    const amount = parseInt(data.replace("deposit_confirm_", ""), 10) || 0;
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
      `• 💥 <b>NỔ BÃO</b>: Về <b>1-1-1</b> cửa <b>XỈU</b> ăn <b>x${baoRate}</b>, về <b>6-6-6</b> cửa <b>TÀI</b> ăn <b>x${baoRate}</b>!`,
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
  // GAME 2: XÓC ĐĨA ⚪ (CHẴN / LẺ + 5 CỬA VỊ - 4 ĐỒNG XU 🔴⚪️)
  // =========================================================================
  if (data === "game_xocdia") {
    const rate = config.xocdia_payout_rate || 1.95;
    const tuRate = config.xocdia_tu_rate || 14.5;
    const baRate = config.xocdia_ba_rate || 3.95;
    const haiRate = config.xocdia_hai_rate || 2.5;
    const guideText = [
      "⚪ <b>GAME XÓC ĐĨA - XÓC 4 ĐỒNG XU 🔴⚪️</b> ⚪",
      "",
      "📖 <b>Tỷ lệ trả thưởng:</b>",
      `• <b>CHẴN / LẺ:</b> <b>1:${rate}</b>`,
      `• <b>⚪️⚪️⚪️⚪️ (4 Trắng) / 🔴🔴🔴🔴 (4 Đỏ):</b> <b>1:${tuRate}</b>`,
      `• <b>🔴🔴🔴⚪️ (3 Đỏ) / ⚪️⚪️⚪️🔴 (3 Trắng):</b> <b>1:${baRate}</b>`,
      `• <b>🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng):</b> <b>1:${haiRate}</b>`,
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
            [
              { text: `⚪️⚪️⚪️⚪️ (1:${tuRate})`, callback_data: "xd_side_W4" },
              { text: `🔴🔴🔴🔴 (1:${tuRate})`, callback_data: "xd_side_R4" },
            ],
            [
              { text: `🔴🔴🔴⚪️ (1:${baRate})`, callback_data: "xd_side_R3W1" },
              { text: `⚪️⚪️⚪️🔴 (1:${baRate})`, callback_data: "xd_side_W3R1" },
            ],
            [
              { text: `🔴🔴⚪️⚪️ (1:${haiRate})`, callback_data: "xd_side_R2W2" },
            ],
            [{ text: "🎮 Chọn game khác", callback_data: "back_to_games" }],
          ],
        },
      },
      botToken
    );
    return;
  }

  if (data.startsWith("xd_side_")) {
    const side = data.replace("xd_side_", "");
    const xdLabels = {
      CHAN: "🔴 ĐẶT CHẴN",
      LE: "⚪️ ĐẶT LẺ",
      W4: "⚪️⚪️⚪️⚪️ (4 Trắng)",
      R4: "🔴🔴🔴🔴 (4 Đỏ)",
      R3W1: "🔴🔴🔴⚪️ (3 Đỏ 1 Trắng)",
      W3R1: "⚪️⚪️⚪️🔴 (3 Trắng 1 Đỏ)",
      R2W2: "🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng)",
    };
    const sideLabel = xdLabels[side] || side;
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
// 1. LOGIC TÀI XỈU 🎲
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

  await sleep(1000);

  const isBaoXiu = v1 === 1 && v2 === 1 && v3 === 1;
  const isBaoTai = v1 === 6 && v2 === 6 && v3 === 6;
  let resultText = "";
  let isWin = false;
  let winAmount = 0;

  if (isBaoXiu) {
    isWin = side === "XIU";
    winAmount = isWin ? Math.floor(amount * baoRate) : 0;
    resultText = `💥 NỔ BÃO XỈU (1-1-1) - XỈU THẮNG X${baoRate}`;
  } else if (isBaoTai) {
    isWin = side === "TAI";
    winAmount = isWin ? Math.floor(amount * baoRate) : 0;
    resultText = `💥 NỔ BÃO TÀI (6-6-6) - TÀI THẮNG X${baoRate}`;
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
      ? (isBaoXiu || isBaoTai)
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
// 2. LOGIC XÓC ĐĨA 🔴⚪️
// =========================================================================
async function playXocDiaRound(chatId, messageId, userId, side, amount, isAllIn, config, env, botToken) {
  const xdLabels = {
    CHAN: "🔴 ĐẶT CHẴN",
    LE: "⚪️ ĐẶT LẺ",
    W4: "⚪️⚪️⚪️⚪️ (4 Trắng)",
    R4: "🔴🔴🔴🔴 (4 Đỏ)",
    R3W1: "🔴🔴🔴⚪️ (3 Đỏ 1 Trắng)",
    W3R1: "⚪️⚪️⚪️🔴 (3 Trắng 1 Đỏ)",
    R2W2: "🔴🔴⚪️⚪️ (2 Đỏ 2 Trắng)",
  };
  const sideLabel = xdLabels[side] || side;
  const betTag = isAllIn ? `🔥 TẤT TAY (${amount.toLocaleString("vi-VN")}đ)` : `${amount.toLocaleString("vi-VN")}đ`;
  const rate = config.xocdia_payout_rate || 1.95;
  const tuRate = config.xocdia_tu_rate || 14.5;
  const baRate = config.xocdia_ba_rate || 3.95;
  const haiRate = config.xocdia_hai_rate || 2.5;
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
    await sleep(350);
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

  await sleep(350);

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

  const isEven = redCount % 2 === 0;
  let resultText = isEven
    ? `🔴 CHẴN (${redCount} Đỏ - ${whiteCount} Trắng)`
    : `⚪️ LẺ (${redCount} Đỏ - ${whiteCount} Trắng)`;
  let isWin = false;
  let winAmount = 0;

  if (side === "CHAN" && isEven) {
    isWin = true;
    winAmount = Math.floor(amount * rate);
  } else if (side === "LE" && !isEven) {
    isWin = true;
    winAmount = Math.floor(amount * rate);
  } else if (side === "W4" && redCount === 0) {
    isWin = true;
    winAmount = Math.floor(amount * tuRate);
  } else if (side === "R4" && redCount === 4) {
    isWin = true;
    winAmount = Math.floor(amount * tuRate);
  } else if (side === "R3W1" && redCount === 3) {
    isWin = true;
    winAmount = Math.floor(amount * baRate);
  } else if (side === "W3R1" && redCount === 1) {
    isWin = true;
    winAmount = Math.floor(amount * baRate);
  } else if (side === "R2W2" && redCount === 2) {
    isWin = true;
    winAmount = Math.floor(amount * haiRate);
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

  const isBullseye = dartValue === 6;
  const isWin = isBullseye;
  const winAmount = isWin ? Math.floor(amount * bullseyeRate) : 0;

  const netProfit = isWin ? winAmount - amount : -amount;
  const newBalance = Math.max(0, currentBalance + netProfit);
  await setUserBalance(userId, newBalance, env);

  let dartDetail = "";
  if (dartValue === 1) dartDetail = "❌ Phi tiêu bay trượt khỏi bia";
  else if (dartValue <= 5) dartDetail = `⚪ Trúng vành ngoài (Vòng ${dartValue - 1})`;
  else dartDetail = "💥 CHÍNH XÁC HỒNG TÂM Ở GIỮA (BULLSEYE)!";

  const summaryLines = [
    "🎯 <b>KẾT QUẢ PHIÊN BẮN BIA</b> 🎯",
    "━━━━━━━━━━━━━━━━━━",
    `🏹 Diễn biến: <b>${dartDetail}</b>`,
    `📊 Kết quả: <b>${isWin ? `💥 TRÚNG HỒNG TÂM GIỮA (X${bullseyeRate})` : "❌ TRÚNG VÀNH NGOÀI / TRƯỢT (THUA)"}</b>`,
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

  const picked = prizes[chosenJar - 1];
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

  // Telegram 🎳 values: 1=0 chai, 2=1 chai, 3=3 chai, 4=4 chai, 5=5 chai, 6=6 chai (Hết chai - Strike)
  const pinMap = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5, 6: 6 };
  const knockedPins = pinMap[bowlValue] ?? 0;
  const remainingPins = 6 - knockedPins;

  const isStrike = bowlValue === 6;
  const isWin = isStrike;
  const winAmount = isWin ? Math.floor(amount * strikeRate) : 0;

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