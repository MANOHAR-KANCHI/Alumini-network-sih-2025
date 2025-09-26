const mongoose = require('mongoose');

// Disable command buffering so queries fail fast if not connected
mongoose.set('bufferCommands', false);

async function connectToDatabase() {
	const uri = process.env.MONGODB_URI;
	if (!uri) {
		console.warn('MONGODB_URI not set. Skipping MongoDB connection.');
		return;
	}
	if (mongoose.connection.readyState === 1) return;
	await mongoose.connect(uri);
	console.log('Connected to MongoDB');
}

module.exports = { connectToDatabase };
