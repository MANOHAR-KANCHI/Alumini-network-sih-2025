import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';

export default function Leaderboard() {
	const [users, setUsers] = useState([]);
	useEffect(() => {
		api.get('/stats/leaderboard').then(({ data }) => setUsers(data || []));
	}, []);
	return (
		<div className="mx-auto max-w-3xl p-6 space-y-4">
			<h1 className="text-2xl font-semibold">Leaderboard</h1>
			<div className="grid gap-3">
				{users.map((u, idx) => (
					<div key={u._id || idx} className="border p-4 bg-white rounded flex justify-between">
						<div>{idx+1}. {u.name} <span className="text-xs text-gray-500">({u.role})</span></div>
						<div className="font-semibold">{u.points} pts</div>
					</div>
				))}
				{users.length === 0 && <div className="text-gray-600">No data yet.</div>}
			</div>
		</div>
	);
}
