import reminderSchema from "../models/reminder.model.js";

class ReminderController {
  // [POST] /reminders
  async createReminder(req, res) {
    try {
      const { remind_at } = req.body;
      const reminder = await reminderSchema.create({ remind_at });
      res.status(201).json(reminder);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [GET] /reminders
  async getAllReminders(req, res) {
    try {
      const reminders = await reminderSchema.find();
      res.json(reminders);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [PUT] /reminders/:id
  async updateReminder(req, res) {
    try {
      const updated = await reminderSchema.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [DELETE] /reminders/:id
  async deleteReminder(req, res) {
    try {
      await reminderSchema.findByIdAndDelete(req.params.id);
      res.json({ message: "reminderSchema deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async updateReminderOptions(req, res) {
    try {
      const { timeRemind, timeBrief, brief, notifi } = req.body;
      const updated = await reminderSchema.findOneAndUpdate(
        { user_id: req.params.user_id },
        { timeRemind, timeBrief, brief, notifi },
        { new: true }
      );
      if (!updated) {
        return res
          .status(404)
          .json({ message: "Cập nhật thất bại: reminder không tồn tại" });
      }
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async getMyReminder(req, res) {
    try {
      const userId = req.user._id; // Từ middleware auth
      const reminder = await reminderSchema.findOne({ user_id: userId });

      if (!reminder) {
        return res.status(404).json({
          message: "Bạn chưa có reminder nào",
        });
      }

      res.json(reminder);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

export default new ReminderController();
