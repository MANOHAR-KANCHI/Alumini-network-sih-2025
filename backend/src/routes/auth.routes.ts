import { Router } from 'express';

const router = Router();

router.post('/login', (_req, res) => {
	return res.status(501).json({ error: 'Not implemented' });
});

router.post('/register', (_req, res) => {
	return res.status(501).json({ error: 'Not implemented' });
});

export default router;
