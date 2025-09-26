const { Schema, model } = require('mongoose');

const commentSchema = new Schema(
	{
		user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		text: { type: String, required: true },
	},
	{ timestamps: true }
);

const postSchema = new Schema(
	{
		user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
		text: { type: String, required: true },
		likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
		comments: [commentSchema],
	},
	{ timestamps: true }
);

module.exports = model('Post', postSchema);
