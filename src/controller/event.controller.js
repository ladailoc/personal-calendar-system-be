import eventSchema from "../models/event.model.js";

class EventController {
    // [POST] /events
    async createEvent(req, res) {
        try {
            const newEvent = new eventSchema(req.body);
            const userId = req.user._id;

            newEvent.user_id = userId;
            const saved = await newEvent.save();
            res.status(201).json(saved);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [GET] /events
    async getAllEvents(req, res) {
        try {
            const userId = req.user._id;

            const events = await eventSchema
                .find({ user_id: userId })
                .populate("user_id category_id reminder_id");
            res.json(events);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [GET] /events/:id
    async getEventById(req, res) {
        try {
            const userId = req.user._id;

            const event = await eventSchema.findOne({
                _id: req.params.id,
                user_id: userId,
            });
            if (!event)
                return res
                    .status(404)
                    .json({ message: "eventSchema not found" });
            res.json(event);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [PUT] /events/:id
    async updateEvent(req, res) {
        try {
            const userId = req.user._id;

            const updated = await eventSchema.findOneAndUpdate(
                { _id: req.params.id, user_id: userId },
                req.body,
                { new: true }
            );
            res.json(updated);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [DELETE] /events/:id
    async deleteEvent(req, res) {
        try {
            const userId = req.user._id;

            await eventSchema.findOneAndDelete({
                _id: req.params.id,
                user_id: userId,
            });
            res.json({ message: "eventSchema deleted" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    // [GET] /events/search
    async searchEvents(req, res) {
        try {
            const { q } = req.query;
            const userId = req.user._id;

            const result = await eventSchema.find({
                $or: [
                    { title: new RegExp(q, "i") },
                    { description: new RegExp(q, "i") },
                ],
                user_id: userId,
            });
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

export default new EventController();
