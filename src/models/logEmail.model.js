import mongoose from "mongoose";

const logEmailSchema = new mongoose.Schema(
    {
        to: { type: String, required: true },
        subject: { type: String },
        text: { type: String },
        sentAt: { type: Date, default: Date.now },
        status: { type: String, enum: ["success", "fail"], required: true },
        error: { type: String },
    },
    { timestamps: false }
);

export default mongoose.model("LogEmail", logEmailSchema);
