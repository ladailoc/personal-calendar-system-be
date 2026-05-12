import express from "express";
import CategoryController from "../controller/category.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", CategoryController.createCategory);
router.get("/", CategoryController.getAllCategories);
router.put("/:id", CategoryController.updateCategory);
router.delete("/:id", CategoryController.deleteCategory);

export default router;
