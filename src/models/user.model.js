import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    username: { type: String, default: null },
    password_hash: { type: String },
    displayName: { type: String },
    avtUrl: { type: String },
    avtId: { type: String },
    activity: { type: Boolean, default: true },
    verified: { type: Boolean, default: false },
    verificationToken: { type: String, default: null },
    verificationExpires: { type: Date },
    forgotPasswordToken: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null },
    facebookId: { type: String, default: null },
    googleId: { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
