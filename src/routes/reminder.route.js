import express from "express";
import ReminderController from "../controller/reminder.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", ReminderController.getAllReminders);
router.post("/", ReminderController.createReminder);
router.put("/:id", ReminderController.updateReminder);
router.delete("/:id", ReminderController.deleteReminder);

router.put("/update/:user_id", ReminderController.updateReminderOptions);
router.get("/me", ReminderController.getMyReminder);

export default router;
