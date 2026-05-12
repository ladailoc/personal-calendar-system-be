import cron from "node-cron";
import { sendEmail } from "../utils/sendEmail.js";
import Event from "../models/event.model.js";
import Reminder from "../models/reminder.model.js";
import User from "../models/user.model.js";

// cron.schedule("0 8 * * *", async () => {
//   console.log("Cron nhắc nhở hàng ngày đang chạy lúc:", new Date());
//   const now = new Date();

//   const events = await Event.find({ reminded: false })
//     .populate("user_id", "email userName")
//     .populate("reminder_id")
//     .lean();

//   for (const event of events) {
//      const reminder = await Reminder.findOne({ user_id: event.user_id._id });
//     if (!reminder || !reminder.notifi) continue;
//     // Chỉ nhắc các sự kiện diễn ra trong ngày hôm nay
//     const eventDate = new Date(event.start);
//     if (
//       eventDate.getFullYear() === now.getFullYear() &&
//       eventDate.getMonth() === now.getMonth() &&
//       eventDate.getDate() === now.getDate()
//     ) {
//       const subject = `[MyCalendar] Nhắc nhở: ${
//         event.title
//       } hôm nay lúc ${formatTime(event.start)}`;
//       const html = `
//         <p>Thân gửi ${event.user_id.userName || "bạn"},</p>
//         <p>Đây là lời nhắc sự kiện diễn ra trong ngày hôm nay:</p>
//         <ul>
//           <li><b>Sự kiện:</b> ${event.title}</li>
//           <li><b>Thời gian:</b> ${formatTime(event.start)} ngày ${formatDate(
//         event.start
//       )}</li>
//           <li><b>Địa điểm:</b> ${event.place || "(không có)"}</li>
//           <li><b>Mô tả:</b> ${event.description || "(không có)"}</li>
//         </ul>
//         <p>Chúc bạn một ngày làm việc hiệu quả!</p>
//         <p>Trân trọng,<br>Đội ngũ MyCalendar.</p>
//         <p style="color:gray;font-size:12px;">Lưu ý: Đây là email tự động, vui lòng không trả lời.</p>
//       `;
//       try {
//         await sendEmail({
//           to: event.user_id.email,
//           subject,
//           html,
//         });
//         await Event.updateOne({ _id: event._id }, { reminded: true });
//       } catch (err) {
//         console.error("Lỗi gửi email:", err);
//       }
//     }
//   }
// });

cron.schedule("*/30 * * * *", async () => {
  console.log("Cron nhắc nhở tự động đang chạy lúc:", new Date());
  const now = new Date();

  const reminders = await Reminder.find({ brief: true }).lean();

  for (const reminder of reminders) {
    // Lấy giờ và phút từ timeBrief ("08:00")
    const [briefHour, briefMinute] = reminder.timeBrief.split(":").map(Number);
    const nowHour = now.getHours();
    const nowMinute = now.getMinutes();
    // Nếu giờ/phút hiện tại trùng với timeBrief thì gửi mail
    if (nowHour === briefHour && nowMinute === now.getMinutes()) {
      // Lấy user và các event hôm nay của user này
      const user = await User.findById(reminder.user_id);
      const events = await Event.find({
        user_id: reminder.user_id,
        start: {
          $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
          $lt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
        },
      });
      if (events.length === 0) continue;
      let html = `<p>Thân gửi ${
        user.displayName || user.username || "bạn"
      },</p>`;
      html += `<p>Đây là tổng hợp sự kiện của bạn trong ngày hôm nay:</p><ul>`;
      for (const event of events) {
        html += `<li><b>${event.title}</b> lúc ${formatTime(event.start)} tại ${
          event.place || "(không có)"
        }</li>`;
      }
      html += `</ul><p>Chúc bạn một ngày làm việc hiệu quả!</p><p>Trân trọng,<br>Đội ngũ MyCalendar.</p>`;
      try {
        await sendEmail({
          to: user.email,
          subject: "[MyCalendar] Tổng hợp sự kiện hôm nay",
          html,
        });
        console.log(
          `Đã gửi nhắc nhở tự động cho user ${user.email} lúc ${reminder.timeBrief}`
        );
      } catch (err) {
        console.error("Lỗi gửi email tự động:", err);
      }
    }
  }
});

function formatTime(date) {
  const d = new Date(date);
  return d.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString("vi-VN");
}
