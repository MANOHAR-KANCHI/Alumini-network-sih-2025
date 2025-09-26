import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';

export default function Profile() {
	const [profile, setProfile] = useState(null);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		api.get('/profile/me').then(({ data }) => setProfile(data));
	}, []);

	if (!profile) return <div className="container py-10">Loading...</div>;

	async function save() {
		setSaving(true);
		await api.put('/profile/me', {
			name: profile.name,
			course: profile.course,
			currentJob: profile.currentJob,
			skills: profile.skills,
			location: profile.location,
			achievements: profile.achievements,
		});
		setSaving(false);
	}

	return (
		<div className="container py-10">
			<div className="grid md:grid-cols-2 gap-4">
				<div className="card space-y-3">
					<h1 className="text-2xl font-semibold">My Profile</h1>
					<input className="input" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
					<input className="input" placeholder="Course" value={profile.course || ''} onChange={(e) => setProfile({ ...profile, course: e.target.value })} />
					<input className="input" placeholder="Current Job" value={profile.currentJob || ''} onChange={(e) => setProfile({ ...profile, currentJob: e.target.value })} />
					<input className="input" placeholder="Location" value={profile.location || ''} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
					<textarea className="input" placeholder="Skills (comma separated)" value={(profile.skills || []).join(', ')} onChange={(e) => setProfile({ ...profile, skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
					<textarea className="input" placeholder="Achievements (comma separated)" value={(profile.achievements || []).join(', ')} onChange={(e) => setProfile({ ...profile, achievements: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
					<button disabled={saving} onClick={save} className="btn">{saving ? 'Saving...' : 'Save'}</button>
				</div>
				<div className="card">
					<div className="card-title">Preview</div>
					<div className="text-sm text-gray-600">{profile.name}</div>
					<div className="text-sm text-gray-600">{profile.course}</div>
					<div className="text-sm text-gray-600">{profile.currentJob}</div>
					<div className="text-sm text-gray-600">{profile.location}</div>
					<div className="mt-2 text-sm"><span className="font-medium">Skills:</span> {(profile.skills||[]).join(', ')}</div>
					<div className="mt-1 text-sm"><span className="font-medium">Achievements:</span> {(profile.achievements||[]).join(', ')}</div>
				</div>
			</div>
		</div>
	);
}
