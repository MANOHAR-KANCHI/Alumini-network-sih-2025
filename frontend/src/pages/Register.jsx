import { useState } from 'react';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
	const { setToken } = useAuth();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [role, setRole] = useState('student');
	const [error, setError] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const { data } = await api.post('/auth/register', { email, password, role, name });
			setToken(data.token);
		} catch (e) {
			setError('Registration failed');
		}
	}

	return (
		<div className="container py-10">
			<div className="max-w-md mx-auto card">
				<h1 className="text-2xl font-semibold mb-4">Create account</h1>
				<form onSubmit={onSubmit} className="space-y-3">
					<input className="input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
					<input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
					<input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
					<select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
						<option value="student">Student</option>
						<option value="alumni">Alumni</option>
					</select>
					{error && <div className="text-red-600 text-sm">{error}</div>}
					<button className="btn w-full">Create account</button>
				</form>
			</div>
		</div>
	);
}
