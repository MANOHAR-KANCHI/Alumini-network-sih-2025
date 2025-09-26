const { Router } = require('express');
const mongoose = require('mongoose');
const { requireAuth } = require('../middleware/auth');
const Post = require('../models/Post');

const router = Router();

router.get('/', async (_req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.json([]);
		const posts = await Post.find().sort({ createdAt: -1 }).limit(50).populate('user', 'name role currentJob');
		res.json(posts);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

router.post('/', requireAuth, async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const { text } = req.body;
		if (!text) return res.status(400).json({ error: 'text required' });
		const post = await Post.create({ user: req.user.id, text });
		res.status(201).json(post);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

router.post('/:id/like', requireAuth, async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const post = await Post.findById(req.params.id);
		if (!post) return res.status(404).json({ error: 'Not found' });
		const liked = post.likes.some((u) => String(u) === req.user.id);
		if (liked) post.likes = post.likes.filter((u) => String(u) !== req.user.id);
		else post.likes.push(req.user.id);
		await post.save();
		res.json({ likes: post.likes.length });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

router.post('/:id/comment', requireAuth, async (req, res) => {
	try {
		if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'DB not connected' });
		const { text } = req.body;
		if (!text) return res.status(400).json({ error: 'text required' });
		const post = await Post.findById(req.params.id);
		if (!post) return res.status(404).json({ error: 'Not found' });
		post.comments.push({ user: req.user.id, text });
		await post.save();
		res.json({ comments: post.comments.length });
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'Server error' });
	}
});

module.exports = router;
