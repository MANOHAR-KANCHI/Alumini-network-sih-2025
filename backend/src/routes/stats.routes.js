const { Router } = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');
const Event = require('../models/Event');
const MentorSlot = require('../models/MentorSlot');

const router = Router();

router.get('/leaderboard', async (_req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.json([]);
		const top = await User.find({}, 'name points role').sort({ points: -1 }).limit(20);
		res.json(top);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

router.get('/summary', async (_req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.json({ users: 0, events: 0, mentorSlots: 0 });
		const [users, events, mentorSlots] = await Promise.all([
			User.countDocuments(),
			Event.countDocuments(),
			MentorSlot.countDocuments()
		]);
		res.json({ users, events, mentorSlots });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

module.exports = router;
