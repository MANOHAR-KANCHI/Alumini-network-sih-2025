const { Schema, model } = require('mongoose');

const eventSchema = new Schema(
	{
		title: { type: String, required: true },
		description: { type: String },
		date: { type: Date, required: true },
		location: { type: String },
		capacity: { type: Number, default: 100 },
		attendees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
		waitlist: [{ type: Schema.Types.ObjectId, ref: 'User' }],
		meetingLink: { type: String },
		hybridProvider: { type: String, enum: ['zoom', 'google', null], default: null },
	},
	{ timestamps: true }
);

module.exports = model('Event', eventSchema);
