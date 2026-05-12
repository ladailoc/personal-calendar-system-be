import express from "express";
import categoryRoutes from "./category.route.js";
import userRoutes from "./user.route.js";
import reminderRoutes from "./reminder.route.js";
import logEmailRoutes from "./logemail.route.js";
import eventRoutes from "./event.route.js";
import authRoutes from "./auth.route.js";
import notificationRoutes from "./notification.route.js";

const route = express.Router();

route.use("/categories", categoryRoutes);
route.use("/users", userRoutes);
route.use("/reminders", reminderRoutes);
route.use("/logs/email", logEmailRoutes);
route.use("/events", eventRoutes);
route.use("/auth", authRoutes);
route.use("/notifications", notificationRoutes);

export default route;
