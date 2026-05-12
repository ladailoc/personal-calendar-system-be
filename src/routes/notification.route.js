import express from "express";
import NotificationController from "../controller/notification.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", NotificationController.getAllNotifications);
router.get("/unread", NotificationController.getUnread);
router.put("/:id/read", NotificationController.markAsRead);
router.put("/mark-all-read", NotificationController.markAllAsRead);
router.delete("/:id", NotificationController.deleteNotification);

export default router;
