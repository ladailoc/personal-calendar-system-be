import nodemailer from "nodemailer";
import LogEmail from "../models/logemail.model.js";
import {
  GMAIL_USER,
  GMAIL_PASS,
  BASE_URL,
  FRONTEND_URL,
} from "../utils/constants.js";
import {
  createResetPasswordHtmlTemplate,
  createResetPasswordTextTemplate,
} from "./emailTemplates.js";

// Hàm tạo transporter mỗi lần gửi để tránh lỗi connection pool
const createTransporter = () =>
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_PASS,
    },
  });

// Hàm gửi email chung, hỗ trợ cc, html/text, log
export const sendEmail = async ({
  to,
  cc = "",
  subject,
  html = "",
  text = "",
}) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: GMAIL_USER,
    to,
    cc,
    subject,
    html,
    text,
  };
  try {
    const result = await transporter.sendMail(mailOptions);
    // Gửi thành công, ghi log
    const logEmail = new LogEmail({
      to,
      cc,
      subject,
      text: html || text,
      sentAt: new Date(),
      status: "success",
    });
    await logEmail.save();
    return result;
  } catch (error) {
    // Gửi thất bại, ghi log lỗi
    const logEmail = new LogEmail({
      to,
      cc,
      subject,
      text: html || text,
      sentAt: new Date(),
      status: "fail",
      error: error.message,
    });
    await logEmail.save();
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

export const sendVerificationEmail = async (to, token) => {
  const subject = "Email Verification";
  const text = `Please verify your email by clicking on the following link: ${BASE_URL}/api/auth/verify-email?token=${token}`;
  return sendEmail({ to, subject, text });
};

export const sendResetPasswordEmail = async (to, token) => {
  const subject = "[MyCalendar] Yêu cầu đặt lại mật khẩu";
  const resetLink = `${FRONTEND_URL}/reset-password?token=${token}`;

  const html = createResetPasswordHtmlTemplate(resetLink);
  const text = createResetPasswordTextTemplate(resetLink);

  return sendEmail({ to, subject, html, text });
};
