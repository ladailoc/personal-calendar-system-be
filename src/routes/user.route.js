import express from "express";
import UserController from "../controller/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", UserController.registerUser);
router.post("/login", UserController.loginUser);
router.post("/logout", UserController.logoutUser);
router.post("/forgot-password", UserController.forgotPassword);
router.post("/reset-password", UserController.resetPassword);
router.post("/verify-email", UserController.verifyEmail);
router.post("/resend-verification", UserController.resendVerification);

router.use(authMiddleware);

router.post("/upload", UserController.uploadInfoUser);
router.put("/delete", UserController.deleteUser);
router.post("/change-password", UserController.changePassword);
router.get("/me/profile", UserController.getUserProfile);

export default router;
