import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        color: { type: String },
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        is_default: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
