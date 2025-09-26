import { useState } from 'react';
import { api } from '../lib/api.js';

export default function Donate() {
	const [amount, setAmount] = useState('500');
	const [provider, setProvider] = useState('stripe');
	const [response, setResponse] = useState(null);

	async function donate() {
		const { data } = await api.post('/donations/create-intent', { amount: Number(amount), provider });
		setResponse(data);
	}

	return (
		<div className="container py-10 space-y-4">
			<h1 className="text-2xl font-semibold">Donate</h1>
			<div className="max-w-md card space-y-3">
				<input className="input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
				<select className="input" value={provider} onChange={(e) => setProvider(e.target.value)}>
					<option value="stripe">Stripe</option>
					<option value="razorpay">Razorpay</option>
				</select>
				<button className="btn" onClick={donate}>Create Intent</button>
			</div>
			{response && <pre className="card bg-gray-900 text-gray-100 p-3 rounded text-sm overflow-auto">{JSON.stringify(response, null, 2)}</pre>}
		</div>
	);
}
