import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { connectToDatabase } from './lib/db';
import authRouter from './routes/auth.routes';
import healthRouter from './routes/health.routes';

dotenv.config();

const app: Application = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);

app.get('/', (_req: Request, res: Response) => {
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
