import jwt from "jsonwebtoken";
import userSchema from "../models/user.model.js";

export default async (req, res, next) => {
    const token =
        req.cookies.token || req.headers["authorization"]?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await userSchema
            .findById(decoded.id)
            .select("-password_hash"); // Lấy thông tin user từ DB
        next();
    } catch (error) {
        return res
            .status(401)
            .json({ message: "Token không hợp lệ hoặc đã hết hạn" });
    }
};
