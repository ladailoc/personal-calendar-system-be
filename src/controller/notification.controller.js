import notificationModel from "../models/notification.model.js";

class NotificationController {
  // [GET] /notifications
  async getAllNotifications(req, res) {
    try {
      const userId = req.user._id;
      const { page = 1, limit = 20 } = req.query;

      const notifications = await notificationModel
        .find({ user_id: userId })
        .populate({
          path: "event_id",
          select: "title start end place category_id",
          populate: {
            path: "category_id",
            select: "name color",
          },
        })
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .lean();

      const total = await notificationModel.countDocuments({ user_id: userId });

      res.json({
        notifications,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [GET] /notifications/unread - Lấy notifications chưa đọc
  async getUnread(req, res) {
    try {
      const userId = req.user._id;
      const notifications = await notificationModel
        .find({ user_id: userId, isRead: false })
        .populate({
          path: "event_id",
          select: "title start end place description category_id",
          populate: {
            path: "category_id",
            select: "name color",
          },
        })
        .sort({ createdAt: -1 })
        .limit(10) // Giới hạn 10 notifications mới nhất
        .lean();

      // Lấy số lượng notifications chưa đọc
      const count = await notificationModel.countDocuments({
        user_id: userId,
        isRead: false,
      });

      res.json({ count, notifications });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [PUT] /notifications/:id/read - Đánh dấu notification đã đọc
  async markAsRead(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user._id;

      const updated = await notificationModel.findOneAndUpdate(
        { _id: id, user_id: userId },
        { isRead: true },
        { new: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({
          message: "Không tìm thấy notification hoặc bạn không có quyền",
        });
      }

      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [PUT] /notifications/mark-all-read - Đánh dấu tất cả notifications đã đọc
  async markAllAsRead(req, res) {
    try {
      const userId = req.user._id;

      const result = await notificationModel.updateMany(
        { user_id: userId, isRead: false },
        { isRead: true }
      );

      res.json({
        message: `Đã đánh dấu ${result.modifiedCount} notifications là đã đọc`,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [DELETE] /notifications/:id
  async deleteNotification(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user._id;

      const deleted = await notificationModel.findOneAndDelete({
        _id: id,
        user_id: userId,
      }).lean();

      if (!deleted) {
        return res.status(404).json({
          message: "Không tìm thấy notification hoặc bạn không có quyền",
        });
      }

      res.json({ message: "Đã xóa notification thành công" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

export default new NotificationController();
