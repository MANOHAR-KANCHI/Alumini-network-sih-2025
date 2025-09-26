const { Schema, model } = require('mongoose');

const donationSchema = new Schema(
	{
		user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		amount: { type: Number, required: true },
		currency: { type: String, default: 'INR' },
		provider: { type: String, enum: ['stripe', 'razorpay'], required: true },
		recurring: { type: Boolean, default: false },
		providerPaymentId: { type: String },
		status: { type: String, enum: ['pending', 'succeeded', 'failed'], default: 'pending' },
	},
	{ timestamps: true }
);

module.exports = model('Donation', donationSchema);
