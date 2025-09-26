const { Router } = require('express');
const OpenAI = require('openai');

const router = Router();

router.post('/chat', async (req, res) => {
	try {
		const apiKey = process.env.OPENAI_API_KEY;
		const { message = 'Hello' } = req.body || {};
		if (!apiKey) {
			return res.json({ reply: 'AI is not configured. Please set OPENAI_API_KEY.' });
		}
		const client = new OpenAI({ apiKey });
		const completion = await client.chat.completions.create({
			model: 'gpt-4o-mini',
			messages: [
				{ role: 'system', content: 'You are a helpful alumni platform assistant.' },
				{ role: 'user', content: message }
			]
		});
		return res.json({ reply: completion.choices?.[0]?.message?.content || 'No response' });
	} catch (e) {
		console.error(e);
		return res.status(500).json({ error: 'AI error' });
	}
});

module.exports = router;
