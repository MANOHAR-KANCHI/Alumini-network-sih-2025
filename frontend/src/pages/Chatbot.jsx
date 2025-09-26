import { useState } from 'react';
import { api } from '../lib/api.js';

export default function Chatbot() {
	const [message, setMessage] = useState('Help me get started');
	const [reply, setReply] = useState('');

	async function send() {
		const { data } = await api.post('/ai/chat', { message });
		setReply(data.reply || 'No response');
	}

	return (
		<div className="container py-10 space-y-4">
			<h1 className="text-2xl font-semibold">Assistant</h1>
			<div className="card space-y-3">
				<textarea className="input" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask about events, donations, mentorship..." />
				<div className="flex justify-end">
					<button className="btn" onClick={send}>Ask</button>
				</div>
			</div>
			{reply && <div className="card">{reply}</div>}
		</div>
	);
}
