import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Info, EmptyState } from '../components/Info.jsx';

const SAMPLE_POSTS = [
	{ _id: 's1', user: { name: 'Priya Sharma' }, text: 'Excited to mentor students on resume building this week! 🚀', createdAt: new Date().toISOString(), likes: [1,2,3], comments: [{ text: 'Amazing!' }] },
	{ _id: 's2', user: { name: 'Rahul Verma' }, text: 'We are hiring frontend interns at TechNova. DM me your GitHub!', createdAt: new Date(Date.now()-3600_000).toISOString(), likes: [1], comments: [] },
];

export default function Feed() {
	const { user } = useAuth();
	const [posts, setPosts] = useState([]);
	const [text, setText] = useState('');

	async function load() {
		const { data } = await api.get('/feed');
		setPosts((data && data.length) ? data : SAMPLE_POSTS);
	}
	useEffect(() => { load(); }, []);

	async function createPost() {
		if (!text.trim()) return;
		try {
			await api.post('/feed', { text });
			setText('');
			load();
		} catch {
			// fallback: add to local sample for demo
			setPosts([{ _id: String(Math.random()), user: { name: user?.email || 'You' }, text, createdAt: new Date().toISOString(), likes: [], comments: [] }, ...posts]);
			setText('');
		}
	}

	async function like(id) {
		try {
			await api.post(`/feed/${id}/like`);
			load();
		} catch {
			setPosts(posts.map(p => p._id === id ? { ...p, likes: (p.likes||[]).length ? [] : [1] } : p));
		}
	}

	async function comment(id, value) {
		if (!value.trim()) return;
		try {
			await api.post(`/feed/${id}/comment`, { text: value });
			load();
		} catch {
			setPosts(posts.map(p => p._id === id ? { ...p, comments: [...(p.comments||[]), { text: value }] } : p));
		}
	}

	return (
		<div className="container py-8 grid md:grid-cols-[2fr_1fr] gap-6">
			<div className="space-y-4">
				<Info title="Feed (beta)">Share updates, milestones, and opportunities with your network.</Info>
				{user && (
					<div className="card space-y-3">
						<textarea className="input" rows={3} placeholder="Share something with your network..." value={text} onChange={(e) => setText(e.target.value)} />
						<div className="flex justify-end">
							<button className="btn" onClick={createPost}>Post</button>
						</div>
					</div>
				)}

				{posts.length === 0 && <EmptyState title="No posts yet" description="Be the first to share an update or achievement." />}
				<div className="space-y-4">
					{posts.map((p) => (
						<div key={p._id} className="card">
							<div className="text-sm text-gray-600 dark:text-gray-400">{p.user?.name || 'User'} • {new Date(p.createdAt).toLocaleString()}</div>
							<div className="mt-2">{p.text}</div>
							<div className="mt-3 flex items-center gap-3 text-sm">
								<button className="btn-outline" onClick={() => like(p._id)}>Like ({p.likes?.length || 0})</button>
							</div>
							<div className="mt-3 space-y-2">
								{(p.comments||[]).map((c, idx) => (
									<div key={idx} className="text-sm text-gray-700 dark:text-gray-300">• {c.text}</div>
								))}
								<div className="flex gap-2">
									<input className="input" placeholder="Write a comment..." onKeyDown={(e) => { if (e.key === 'Enter') { comment(p._id, e.currentTarget.value); e.currentTarget.value=''; } }} />
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
			<aside className="space-y-4">
				<div className="card">
					<div className="card-title">People you may know</div>
					<p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Coming soon: suggestions based on skills and grad year.</p>
				</div>
				<div className="card">
					<div className="card-title">Trending</div>
					<p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Upcoming events and highlights will appear here.</p>
				</div>
			</aside>
		</div>
	);
}
