import { useState } from 'react';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
	const { setToken } = useAuth();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	async function onSubmit(e) {
		e.preventDefault();
		setError('');
		try {
			const { data } = await api.post('/auth/login', { email, password });
			setToken(data.token);
		} catch (e) {
			setError('Invalid credentials');
		}
	}

	return (
		<div className="container py-10">
			<div className="max-w-md mx-auto card">
				<h1 className="text-2xl font-semibold mb-4">Login</h1>
				<form onSubmit={onSubmit} className="space-y-3">
					<input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
					<input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
					{error && <div className="text-red-600 text-sm">{error}</div>}
					<button className="btn w-full">Login</button>
				</form>
			</div>
		</div>
	);
}
