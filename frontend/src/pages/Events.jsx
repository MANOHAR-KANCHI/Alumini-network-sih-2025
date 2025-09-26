import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { Info, EmptyState } from '../components/Info.jsx';

export default function Events() {
	const [events, setEvents] = useState([]);

	useEffect(() => {
		api.get('/events').then(({ data }) => setEvents(data));
	}, []);

	async function rsvp(id) {
		await api.post(`/events/${id}/rsvp`);
		const { data } = await api.get('/events');
		setEvents(data);
	}

	return (
		<div className="container py-10 space-y-4">
			<h1 className="text-2xl font-semibold">Events</h1>
			<Info title="How it works">
				Admins create events with capacity. Click RSVP to join. If full, you'll be waitlisted automatically.
			</Info>
			{events.length === 0 && (
				<EmptyState
					title="No events yet"
					description="When events are published, you'll see them here. As a sample, imagine a Career Fair on 25th Oct at 5 PM."
					action={<div className="text-sm text-gray-500 dark:text-gray-400">Example: Career Fair • 25 Oct • 5 PM • Main Hall</div>}
				/>
			)}
			<div className="grid md:grid-cols-2 gap-4">
				{events.map((e) => (
					<div key={e._id} className="card">
						<div className="card-title">{e.title}</div>
						<div className="text-sm text-gray-600 dark:text-gray-400">{new Date(e.date).toLocaleString()} • {e.location}</div>
						<div className="mt-2">{e.description}</div>
						<div className="mt-2 text-sm">{e.attendees.length}/{e.capacity} attending</div>
						<button className="btn mt-2" onClick={() => rsvp(e._id)}>RSVP</button>
					</div>
				))}
			</div>
		</div>
	);
}
