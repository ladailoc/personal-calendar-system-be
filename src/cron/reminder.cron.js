import cron from "node-cron";
import { sendEmail } from "../utils/sendEmail.js";
import Event from "../models/event.model.js";
import Reminder from "../models/reminder.model.js";
import Notification from "../models/notification.model.js";

cron.schedule("*/10 * * * * *", async () => {
  // console.log("Cron đang chạy lúc:", new Date());
  const now = new Date();

  const events = await Event.find({ reminded: false })
    .populate("user_id", "email displayName avtUrl")
    .populate("category_id", "name color") // Thêm populate category
    .populate("reminder_id")
    .lean();

  for (const event of events) {
    // Debug category
    // console.log("Event:", event.title);
    // console.log("Category_id:", event.category_id);
    // console.log("Category name:", event.category_id?.name);
    // console.log("Category color:", event.category_id?.color);

    const reminder = await Reminder.findOne({ user_id: event.user_id._id });
    if (!reminder || !reminder.notifi) continue;

    const timeRemind = reminder.timeRemind || 10;
    const later = new Date(now.getTime() + timeRemind * 60 * 1000);
    // console.log(event.start);
    if (event.start >= now && event.start <= later) {
      const existingNotification = await Notification.findOne({
        event_id: event._id,
        type: "reminder",
      });
      // console.log("Kiểm tra existingNotification:", existingNotification);

      if (!existingNotification) {
        const categoryData = {
          name: event.category_id?.name || "Không có danh mục",
          color: event.category_id?.color || "#c91717ff",
        };

        console.log("Sẽ lưu category:", categoryData);

        await Notification.create({
          user_id: event.user_id._id,
          event_id: event._id,
          title: "Sắp tới",
          message: event.title,
          category: categoryData,
          userAvatar: event.user_id.avtUrl || "",
          deadline: event.start,
          timeBeforeEvent: `${timeRemind} phút trước`,
          type: "reminder",
        });
      }

      //email
      const subject = `[MyCalendar] Nhắc nhở: ${event.title} lúc ${formatTime(
        event.start
      )}`;
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px;">
            
            <h2 style="margin-bottom: 20px;"> Nhắc nhở sự kiện</h2>
            
            <p>Xin chào <strong>${
              event.user_id.displayName || "bạn"
            }</strong>,</p>
            
            <p>Bạn có sự kiện sắp tới:</p>
            
            <div style="background-color: white; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <h3 style="margin: 0 0 10px 0; color: #1f2937;">${
                event.title
              }</h3>
              
              <p style="margin: 5px 0;"><strong>Thời gian:</strong> ${formatTime(
                event.start
              )} - ${formatDate(event.start)}</p>
              
              ${
                event.place
                  ? `<p style="margin: 5px 0;"><strong>Địa điểm:</strong> ${event.place}</p>`
                  : ""
              }
              
              <p style="margin: 5px 0;"><strong>Danh mục:</strong> <span style="color: ${
                event.category_id?.color || "#666"
              };">${event.category_id?.name || "Không có danh mục"}</span></p>
              
              ${
                event.description
                  ? `<p style="margin: 5px 0;"><strong>Mô tả:</strong> ${
                      event.description || "Không có mô tả"
                    }</p>`
                  : ""
              }

            </div>
            
            <p>Chúc bạn một ngày tốt lành!</p>
            
            <hr style="margin: 20px 0; border: 1px solid #ddd;">
            
            <p style="color: #666; font-size: 12px;">
              Trân trọng,<br>
              Đội ngũ MyCalendar<br><br>
              <em>Đây là email tự động, vui lòng không trả lời.</em>
            </p>
            
          </div>
        </div>
      `;

      try {
        await sendEmail({
          to: event.user_id.email,
          subject,
          html,
        });
        await Event.updateOne({ _id: event._id }, { reminded: true });
      } catch (err) {
        console.error("Lỗi gửi email:", err);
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
