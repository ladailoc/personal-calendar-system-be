import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import helmet from "helmet";
import session from "express-session";
import fileUpload from "express-fileupload";
import connectDB from "./lib/db.js";
import cors from "cors";
import passport from "passport";
import routes from "./routes/index.route.js";
import { PORT, JWT_SECRET } from "./utils/constants.js";
import "./cron/reminder.cron.js";
import "./cron/reminderDay.cron.js";

import("./lib/passport.js").then((module) => {
  module.default(passport);
});

const app = express();
const _PORT = PORT;

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  })
);
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// Session configuration for OAuth
app.use(
  session({
    secret: JWT_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/api", routes);

app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal Server Error"
        : err.message,
  });
});

connectDB().then(() => {
  app.listen(_PORT, () => {
    console.log(`Server running on port ${_PORT}`);
  });
});

// Xử lý tắt server và đóng kết nối
const gracefulShutdown = async () => {
  console.log("\n⏳ Gracefully shutting down...");
  try {
    await mongoose.connection.close();
    console.log("✅ MongoDB connection closed");

    app.close(() => {
      console.log("🛑 HTTP server closed");
      process.exit(0);
    });
  } catch (err) {
    console.error("❌ Error during shutdown:", err);
    process.exit(1);
  }
};

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);
