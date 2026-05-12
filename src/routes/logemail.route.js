import express from "express";
import LogEmailController from "../controller/logEmail.controller.js";

const router = express.Router();

router.post("/", LogEmailController.createLogEmail);
router.get("/", LogEmailController.getAllLogEmails);

export default router;
