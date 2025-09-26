const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const { connectToDatabase } = require('./lib/db');
const authRouter = require('./routes/auth.routes');
const healthRouter = require('./routes/health.routes');
const mentorshipRouter = require('./routes/mentorship.routes');
const eventsRouter = require('./routes/events.routes');
const donationsRouter = require('./routes/donations.routes');
const aiRouter = require('./routes/ai.routes');
const profileRouter = require('./routes/profile.routes');
const statsRouter = require('./routes/stats.routes');
const feedRouter = require('./routes/feed.routes');

dotenv.config();

const app = express();

app.use(cors({ origin: (process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : '*'), credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/mentorship', mentorshipRouter);
app.use('/api/events', eventsRouter);
app.use('/api/donations', donationsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/profile', profileRouter);
app.use('/api/stats', statsRouter);
app.use('/api/feed', feedRouter);

app.get('/', (_req, res) => {
	res.json({ status: 'ok', service: 'alumni-platform-api' });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

async function start() {
	await connectToDatabase();
	app.listen(PORT, () => {
		console.log(`API listening on http://localhost:${PORT}`);
	});
}

start().catch((err) => {
	console.error('Failed to start server:', err);
	process.exit(1);
});
