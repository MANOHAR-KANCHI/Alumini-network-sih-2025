const { Schema, model } = require('mongoose');

const badgeSchema = new Schema(
	{
		name: { type: String, required: true, unique: true },
		description: { type: String },
		icon: { type: String },
		points: { type: Number, default: 0 },
	},
	{ timestamps: true }
);

module.exports = model('Badge', badgeSchema);
