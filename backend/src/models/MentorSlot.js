const { Schema, model } = require('mongoose');

const mentorSlotSchema = new Schema(
	{
		alumni: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		start: { type: Date, required: true },
		end: { type: Date, required: true },
		isBooked: { type: Boolean, default: false },
		bookedBy: { type: Schema.Types.ObjectId, ref: 'User' },
		topic: { type: String },
	},
	{ timestamps: true }
);

module.exports = model('MentorSlot', mentorSlotSchema);
