const { Schema, model } = require('mongoose');

const userSchema = new Schema(
	{
		email: { type: String, required: true, unique: true, index: true },
		passwordHash: { type: String, required: true },
		role: { type: String, enum: ['alumni', 'student', 'admin'], required: true },
		name: { type: String, required: true },
		graduationYear: { type: Number },
		course: { type: String },
		currentJob: { type: String },
		skills: [{ type: String }],
		location: { type: String },
		achievements: [{ type: String }],
		linkedinId: { type: String },
		githubId: { type: String },
		points: { type: Number, default: 0 },
		badges: [{ type: Schema.Types.ObjectId, ref: 'Badge' }],
	},
	{ timestamps: true }
);

module.exports = model('User', userSchema);
