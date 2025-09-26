import mongoose from 'mongoose';

export async function connectToDatabase(): Promise<void> {
	const uri = process.env.MONGODB_URI;
	if (!uri) {
		console.warn('MONGODB_URI not set. Skipping MongoDB connection.');
		return;
	}
	if (mongoose.connection.readyState === 1) return;
	await mongoose.connect(uri);
	console.log('Connected to MongoDB');
}
