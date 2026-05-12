import logEmailSchema from "../models/logemail.model.js";

class LogEmailController {
    // [POST] /logemails
    async createLogEmail(req, res) {
        try {
            const log = await logEmailSchema.create(req.body);
            res.status(201).json(log);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [GET] /logemails/
    async getAllLogEmails(req, res) {
        try {
            const logs = await logEmailSchema.find().sort({ sentAt: -1 });
            res.json(logs);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

export default new LogEmailController();
