const { Router } = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');
const Event = require('../models/Event');
const mongoose = require('mongoose');

const router = Router();

// Admin create event
router.post('/', requireAuth, requireRole('admin'), async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const event = await Event.create(req.body);
		res.status(201).json(event);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

// List events
router.get('/', async (_req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.json([]);
		const events = await Event.find().sort({ date: 1 });
		res.json(events);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

// RSVP
router.post('/:id/rsvp', requireAuth, async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const event = await Event.findById(req.params.id);
		if (!event) return res.status(404).json({ error: 'Not found' });
		const already = event.attendees.find((u) => String(u) === req.user.id);
		if (already) return res.json({ ok: true, status: 'attending' });
		if (event.attendees.length < event.capacity) {
			event.attendees.push(req.user.id);
			await event.save();
			return res.json({ ok: true, status: 'attending' });
		}
		const onWait = event.waitlist.find((u) => String(u) === req.user.id);
		if (!onWait) event.waitlist.push(req.user.id);
		await event.save();
		return res.json({ ok: true, status: 'waitlisted' });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

module.exports = router;
