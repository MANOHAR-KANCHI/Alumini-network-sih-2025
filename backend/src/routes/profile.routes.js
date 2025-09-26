const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const User = require('../models/User');

const router = Router();

router.get('/me', requireAuth, async (req, res) => {
	const user = await User.findById(req.user.id).select('-passwordHash');
	res.json(user);
});

router.put('/me', requireAuth, async (req, res) => {
	const allowed = ['name','graduationYear','course','currentJob','skills','location','achievements'];
	const update = {};
	for (const key of allowed) if (key in req.body) update[key] = req.body[key];
	const user = await User.findByIdAndUpdate(req.user.id, update, { new: true }).select('-passwordHash');
	res.json(user);
});

module.exports = router;
