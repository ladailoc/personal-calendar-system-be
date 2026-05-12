import userSchema from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../utils/constants.js";
import { uploadToCloudinary } from "../lib/cloudinary.js";
import { sendResetPasswordEmail, sendEmail } from "../utils/sendEmail.js";
import Reminder from "../models/reminder.model.js";

class UserController {
  async registerUser(req, res) {
    try {
      const { email, password, displayName, username } = req.body;

      // Kiểm tra email đã tồn tại
      const existingUser = await userSchema.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
      }

      // Hash password
      const hashed = await bcrypt.hash(password, 10);

      // Tạo verification token
      const verificationToken = crypto.randomBytes(32).toString("hex");
      const verificationTokenHash = crypto
        .createHash("sha256")
        .update(verificationToken)
        .digest("hex");
      console.log("Generated verification token hash:", verificationTokenHash);
      // Tạo user với trạng thái chưa verify
      const user = await userSchema.create({
        email,
        username,
        displayName,
        password_hash: hashed,
        verified: false, // Đặt false ban đầu
        verificationToken: verificationTokenHash,
        verificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000), // Expire sau 24h
      });

      // Tạo reminder mặc định cho user mới
      await Reminder.create({
        user_id: user._id,
        remind_at: new Date(),
        timeRemind: 10,
        timeBrief: "08:00",
        brief: true,
        notifi: true,
      });

      // Gửi email xác nhận
      const verificationLink = `${
        process.env.FRONTEND_URL || "http://localhost:3001"
      }/verify-email?token=${verificationToken}`;

      const subject = "[MyCalendar] Xác nhận tài khoản của bạn";
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Chào mừng bạn đến với MyCalendar!</h2>
          
          <p>Xin chào <strong>${displayName || username}</strong>,</p>
          
          <p>Cảm ơn bạn đã đăng ký tài khoản MyCalendar. Để hoàn tất quá trình đăng ký, vui lòng xác nhận địa chỉ email của bạn bằng cách nhấp vào nút bên dưới:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationLink}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
              Xác nhận tài khoản
            </a>
          </div>
          
          <p>Hoặc bạn có thể copy và paste link sau vào trình duyệt:</p>
          <p style="background-color: #f3f4f6; padding: 10px; border-radius: 4px; word-break: break-all; font-family: monospace; font-size: 14px;">
            ${verificationLink}
          </p>
          
          <p><strong>Lưu ý:</strong> Link xác nhận này sẽ hết hạn sau 24 giờ.</p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
          
          <p>Nếu bạn không đăng ký tài khoản MyCalendar, vui lòng bỏ qua email này.</p>
          
          <p>Trân trọng,<br>
          <strong>Đội ngũ MyCalendar</strong></p>
          
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
            Đây là email tự động, vui lòng không trả lời email này.
          </p>
        </div>
      `;

      try {
        await sendEmail({
          to: email,
          subject,
          html,
        });

        res.status(201).json({
          message:
            "Đăng ký thành công! Vui lòng kiểm tra email để xác nhận tài khoản.",
          email: email,
          // Trong development, trả về token để test
          ...(process.env.NODE_ENV !== "production" && {
            verificationToken,
            verificationLink,
          }),
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);

        // Xóa user nếu gửi email thất bại (tùy chọn)
        // await userSchema.findByIdAndDelete(user._id);
        // await Reminder.deleteOne({ user_id: user._id });

        if (process.env.NODE_ENV !== "production") {
          res.status(201).json({
            message:
              "Đăng ký thành công nhưng email gửi thất bại (Development mode)",
            email: email,
            error: "Email service not configured properly",
            verificationToken,
            verificationLink,
          });
        } else {
          res.status(500).json({
            message:
              "Đăng ký thành công nhưng có lỗi khi gửi email xác nhận. Vui lòng liên hệ admin.",
          });
        }
      }
    } catch (err) {
      console.error("Register error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/verify-email - Xác nhận email
  async verifyEmail(req, res) {
    try {
      const { token } = req.body;
      console.log("Received verification token:", token);

      if (!token) {
        return res
          .status(400)
          .json({ message: "Verification token is required" });
      }

      // Hash token để so sánh
      const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

      // Tìm user với token hợp lệ và chưa expire
      const user = await userSchema.findOne({
        verificationToken: hashedToken,
        verificationExpires: { $gt: new Date() },
        verified: false,
      });

      if (!user) {
        return res.status(400).json({
          message: "Invalid or expired verification token",
        });
      }

      // Cập nhật user đã verify
      user.verified = true;
      user.verificationToken = null;
      user.verificationExpires = null;
      await user.save();

      res.json({
        message: "Email verified successfully! You can now login.",
      });
    } catch (err) {
      console.error("Email verification error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/resend-verification - Gửi lại email xác nhận
  async resendVerification(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await userSchema.findOne({ email, verified: false });
      if (!user) {
        return res.status(404).json({
          message: "User not found or already verified",
        });
      }

      // Tạo token mới
      const verificationToken = crypto.randomBytes(32).toString("hex");
      const verificationTokenHash = crypto
        .createHash("sha256")
        .update(verificationToken)
        .digest("hex");

      user.verificationToken = verificationTokenHash;
      user.verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
      await user.save();

      // Gửi email xác nhận lại
      const verificationLink = `${
        process.env.FRONTEND_URL || "http://localhost:3001"
      }/verify-email?token=${verificationToken}`;

      const subject = "[MyCalendar] Gửi lại link xác nhận tài khoản";
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Xác nhận tài khoản MyCalendar</h2>
          
          <p>Xin chào <strong>${user.displayName || user.username}</strong>,</p>
          
          <p>Bạn đã yêu cầu gửi lại link xác nhận tài khoản. Vui lòng nhấp vào nút bên dưới để xác nhận:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationLink}" 
               style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; font-weight: bold;">
              Xác nhận tài khoản
            </a>
          </div>
          
          <p>Link này sẽ hết hạn sau 24 giờ.</p>
          
          <p>Trân trọng,<br>
          <strong>Đội ngũ MyCalendar</strong></p>
        </div>
      `;

      await sendEmail({
        to: email,
        subject,
        html,
      });

      res.json({
        message: "Verification email sent successfully!",
      });
    } catch (err) {
      console.error("Resend verification error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // Cập nhật hàm loginUser để kiểm tra verified
  async loginUser(req, res) {
    try {
      const { email, password } = req.body;
      const user = await userSchema.findOne({ email });

      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Kiểm tra user đã verify email chưa
      if (!user.verified) {
        return res.status(401).json({
          message: "Please verify your email before logging in",
          needVerification: true,
          email: user.email,
        });
      }

      const reminder = await Reminder.findOne({ user_id: user._id });
      console.log("Check reminder for user:", user._id, "Result:", reminder);

      let created = null;
      if (!reminder) {
        created = await Reminder.create({
          user_id: user._id,
          remind_at: new Date(),
          timeRemind: 10,
          timeBrief: "08:00",
          brief: true,
          notifi: true,
        });
        console.log("Reminder created:", created);
      } else {
        console.log("Reminder already exists for user:", user._id);
      }

      // Tạo JWT token
      const token = jwt.sign({ id: user._id }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
      });

      res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({ message: "Đăng nhập thành công" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [GET] /api/users/me/profile
  async getUserProfile(req, res) {
    try {
      const user = req.user;
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      if (user.activity === false) {
        return res.status(403).json({ message: "User is deactivated" });
      }
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/logout
  async logoutUser(req, res) {
    try {
      res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "None",
        path: "/",
      });
      return res.json({ message: "Đăng xuất thành công" });
    } catch (error) {
      return res
        .status(500)
        .json({ message: "Có lôĩ xảy ra. Vui lòng thử lại sao!!!" });
    }
  }
  //upload info user
  async uploadInfoUser(req, res) {
    try {
      const userId = req.user._id;
      const { username, displayName } = req.body;
      const updateData = { username, displayName };

      // Xử lý file upload
      if (req.files && req.files.avatar) {
        const avatarFile = req.files.avatar;
        const cloudinaryUrl = await uploadToCloudinary(avatarFile);
        updateData.avtUrl = cloudinaryUrl;
        updateData.avtId = avatarFile.name;
      }

      const updatedUser = await userSchema.findByIdAndUpdate(
        userId,
        updateData,
        { new: true, select: "-password_hash" }
      );

      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json(updatedUser);
    } catch (err) {
      console.error("Error uploading user info:", err);
      res.status(500).json({ error: err.message });
    }
  }
  //Delete user
  async deleteUser(req, res) {
    try {
      const userId = req.user._id;
      await userSchema.findByIdAndUpdate(userId, { activity: false });
      res.json({ message: "User deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/forgot-password
  async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await userSchema.findOne({ email });
      if (!user) {
        return res
          .status(404)
          .json({ message: "User not found with this email" });
      }

      // Tạo reset token
      const resetToken = crypto.randomBytes(32).toString("hex");
      const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

      // Lưu token vào database (expire sau 10 phút)
      user.forgotPasswordToken = resetTokenHash;
      user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();

      try {
        await sendResetPasswordEmail(email, resetToken);
        res.json({
          message:
            "Email khôi phục mật khẩu đã được gửi! Vui lòng kiểm tra hộp thư của bạn.",
          // Trong development trả token để test
          ...(process.env.NODE_ENV !== "production" && { resetToken }),
        });
      } catch (emailError) {
        // Nếu gửi email thất bại, vẫn trả về thành công để không lộ thông tin user
        console.error("Email sending failed:", emailError);

        // Trong development, trả lỗi chi tiết và token để test
        if (process.env.NODE_ENV !== "production") {
          res.json({
            message:
              "Email gửi thất bại nhưng token vẫn được tạo (Development mode)",
            error: "Email service not configured properly",
            resetToken: resetToken,
            resetLink: `${
              process.env.FRONTEND_URL || "http://localhost:3001"
            }/reset-password?token=${resetToken}`,
          });
        } else {
          // Production: giữ bí mật, chỉ báo thành công
          res.json({
            message: "Nếu email tồn tại, link khôi phục đã được gửi.",
          });
        }

        return; // Không xóa token để user vẫn có thể reset
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/reset-password
  async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
        return res
          .status(400)
          .json({ message: "Token and new password are required" });
      }

      if (newPassword.length < 6) {
        return res
          .status(400)
          .json({ message: "Password must be at least 6 characters long" });
      }

      // Hash token để so sánh
      const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

      // Tìm user với token hợp lệ và chưa expire
      const user = await userSchema.findOne({
        forgotPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      });

      if (!user) {
        return res
          .status(400)
          .json({ message: "Invalid or expired reset token" });
      }

      // Hash password mới
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Cập nhật password và xóa token
      user.password_hash = hashedPassword;
      user.forgotPasswordToken = null;
      user.resetPasswordExpires = null;
      await user.save();

      res.json({ message: "Password reset successfully" });
    } catch (err) {
      console.error("Reset password error:", err);
      res.status(500).json({ error: err.message });
    }
  }

  // [POST] /api/users/change-password (cho user đã đăng nhập)
  async changePassword(req, res) {
    try {
      const userId = req.user._id;
      const { currentPassword, newPassword } = req.body;

      if (!currentPassword || !newPassword) {
        return res
          .status(400)
          .json({ message: "Current password and new password are required" });
      }

      if (newPassword.length < 6) {
        return res
          .status(400)
          .json({ message: "New password must be at least 6 characters long" });
      }

      const user = await userSchema.findById(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Kiểm tra password hiện tại
      const isValidPassword = await bcrypt.compare(
        currentPassword,
        user.password_hash
      );
      if (!isValidPassword) {
        return res
          .status(400)
          .json({ message: "Current password is incorrect" });
      }

      // Hash password mới
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password_hash = hashedPassword;
      await user.save();

      res.json({ message: "Password changed successfully" });
    } catch (err) {
      console.error("Change password error:", err);
      res.status(500).json({ error: err.message });
    }
  }
}

export default new UserController();
