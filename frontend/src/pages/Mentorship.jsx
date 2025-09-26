import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Info, EmptyState } from '../components/Info.jsx';

const SAMPLE_SLOTS = [
	{ _id: 'm1', topic: 'Resume Review', start: new Date().toISOString(), end: new Date(Date.now()+30*60000).toISOString(), alumni: { name: 'Priya Sharma' }, isBooked: false },
	{ _id: 'm2', topic: 'Career Guidance', start: new Date(Date.now()+3600*1000).toISOString(), end: new Date(Date.now()+5400*1000).toISOString(), alumni: { name: 'Rahul Verma' }, isBooked: true },
];

export default function Mentorship() {
	const { user } = useAuth();
	const [slots, setSlots] = useState([]);
	const [start, setStart] = useState('');
	const [end, setEnd] = useState('');
	const [topic, setTopic] = useState('');

	async function load() {
		try {
			const { data } = await api.get('/mentorship/slots');
			setSlots((data && data.length) ? data : SAMPLE_SLOTS);
		} catch {
			setSlots(SAMPLE_SLOTS);
		}
	}
	useEffect(() => { load(); }, []);

	async function createSlot() {
		try {
			await api.post('/mentorship/slots', { start, end, topic });
			setStart(''); setEnd(''); setTopic('');
			load();
		} catch {
			setStart(''); setEnd(''); setTopic('');
		}
	}
	async function book(id) {
		try {
			await api.post(`/mentorship/slots/${id}/book`);
			load();
		} catch {
			setSlots(slots.map(s => s._id === id ? { ...s, isBooked: true } : s));
		}
	}

	return (
		<div className="container py-10 space-y-4">
			<h1 className="text-2xl font-semibold">Mentorship</h1>
			<Info title="How it works">
				Alumni set 15–30 min slots. Students book directly. Use skills or location to find the best match.
			</Info>
			{user?.role === 'alumni' && (
				<div className="card space-y-2">
					<div className="card-title">Create mentoring slot</div>
					<input className="input" type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} />
					<input className="input" type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} />
					<input className="input" placeholder="Topic (optional)" value={topic} onChange={(e) => setTopic(e.target.value)} />
					<button className="btn" onClick={createSlot}>Create Slot</button>
				</div>
			)}

			{slots.length === 0 && (
				<EmptyState
					title="No slots available"
					description="When mentors add slots, you'll find them here. For example: 'Resume Review with Priya, Tue 3:00 PM.'"
				/>
			)}
			<div className="grid md:grid-cols-2 gap-4">
				{slots.map((s) => (
					<div key={s._id} className="card">
						<div className="card-title">{s.topic || 'General mentoring'}</div>
						<div className="text-sm text-gray-600 dark:text-gray-400">{new Date(s.start).toLocaleString()} - {new Date(s.end).toLocaleString()}</div>
						<div className="text-sm">Mentor: {s.alumni?.name || s.alumni}</div>
						{s.isBooked ? (
							<div className="text-gray-500 text-sm mt-1">Booked</div>
						) : (
							<button className="btn mt-2" onClick={() => book(s._id)}>Book</button>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
