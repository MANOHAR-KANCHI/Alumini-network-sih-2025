const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');

const router = Router();

// Stubbed endpoints - implement provider-specific flows later
router.post('/create-intent', requireAuth, async (req, res) => {
	const { amount, provider = 'stripe', currency = 'INR', recurring = false } = req.body || {};
	if (!amount) return res.status(400).json({ error: 'amount required' });
	return res.json({ provider, clientSecret: 'stub-client-secret', amount, currency, recurring });
});

router.post('/webhook/stripe', (req, res) => {
	// TODO: verify signature and update Donation
	return res.json({ received: true });
});

router.post('/webhook/razorpay', (req, res) => {
	// TODO: verify signature and update Donation
	return res.json({ received: true });
});

module.exports = router;
