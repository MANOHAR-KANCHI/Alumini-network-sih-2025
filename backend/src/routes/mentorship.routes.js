const { Router } = require('express');
const { requireAuth, requireRole } = require('../middleware/auth');
const User = require('../models/User');
const MentorSlot = require('../models/MentorSlot');
const mongoose = require('mongoose');

const router = Router();

// Create mentoring slot (alumni)
router.post('/slots', requireAuth, requireRole('alumni', 'admin'), async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const { start, end, topic } = req.body;
		if (!start || !end) return res.status(400).json({ error: 'start and end required' });
		const slot = await MentorSlot.create({ alumni: req.user.id, start, end, topic });
		// award points to alumni for creating slot
		await User.findByIdAndUpdate(req.user.id, { $inc: { points: 5 } });
		res.status(201).json(slot);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

// List available slots (optionally by alumni)
router.get('/slots', async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.json([]);
		const { alumni } = req.query;
		const filter = { isBooked: false };
		if (alumni) filter.alumni = alumni;
		const slots = await MentorSlot.find(filter).populate('alumni', 'name skills location currentJob');
		res.json(slots);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

// Book a slot (student)
router.post('/slots/:id/book', requireAuth, requireRole('student'), async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const slot = await MentorSlot.findById(req.params.id);
		if (!slot || slot.isBooked) return res.status(400).json({ error: 'Slot unavailable' });
		slot.isBooked = true;
		slot.bookedBy = req.user.id;
		await slot.save();
		// award points: student +10, alumni +15
		await Promise.all([
			User.findByIdAndUpdate(req.user.id, { $inc: { points: 10 } }),
			User.findByIdAndUpdate(slot.alumni, { $inc: { points: 15 } })
		]);
		res.json({ success: true, slot });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

// Simple matchmaker stub based on skills/location
router.post('/match', async (req, res) => {
	try {
		const { skills = [], location } = req.body || {};
		const query = { role: 'alumni' };
		if (location) query.location = location;
		const alumni = (mongoose.connection.readyState !== 1) ? [] : await User.find(query).select('name skills location currentJob');
		const scored = alumni.map((a) => {
			const overlap = (a.skills || []).filter((s) => skills.includes(s)).length;
			return { alumni: a, score: overlap };
		}).sort((x, y) => y.score - x.score).slice(0, 10);
		res.json(scored);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

module.exports = router;
