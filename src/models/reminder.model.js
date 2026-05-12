import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    remind_at: { type: Date, required: true },
    timeRemind: { type: Number, required: true, default: 10 },
    timeBrief: { type: String, required: true, default: "08:00" },
    brief: { type: Boolean, default: true },
    notifi: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Reminder", reminderSchema);
