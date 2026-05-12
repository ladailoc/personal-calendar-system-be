import categorySchema from "../models/category.model.js";
import eventSchema from "../models/event.model.js";

class CategoryController {
    // [POST] /categories
    async createCategory(req, res) {
        try {
            const { name, color } = req.body;
            const userId = req.user._id;

            const exist = await categorySchema.findOne({
                name,
                user_id: userId,
            });
            if (exist)
                return res.status(400).json({ message: "Danh mục đã tồn tại" });

            const cat = await categorySchema.create({
                name,
                color,
                user_id: userId,
            });
            res.status(201).json(cat);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [GET] /categories/
    async getAllCategories(req, res) {
        try {
            const userId = req.user._id;
            const list = await categorySchema.find({ user_id: userId });
            res.json(list);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [PUT] /categories/:id
    async updateCategory(req, res) {
        try {
            const updated = await categorySchema.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                }
            );
            res.json(updated);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [DELETE] /categories/:id
    async deleteCategory(req, res) {
        try {
            // Delete Event
            await eventSchema.deleteMany({ category_id: req.params.id });

            await categorySchema.findByIdAndDelete(req.params.id);
            res.json({ message: "Danh mục đã được xóa" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

export default new CategoryController();
