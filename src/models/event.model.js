import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    is_all_day: { type: Boolean, default: false },
    place: { type: String },
    recurring: { type: Boolean, default: false },
    recurring_type: {
      type: String,
      enum: ["none", "daily", "weekly", "monthly", "yearly"],
      default: "none",
    },
    frequency: { type: Number },
    recurring_end: { type: Date },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    reminder_id: { type: mongoose.Schema.Types.ObjectId, ref: "Reminder" },
    status: {
      type: String,
      enum: ["scheduled", "in_progress", "completed", "cancelled"],
      default: "scheduled",
    },
    repeats: { type: Array, default: [] },
    reminded: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
