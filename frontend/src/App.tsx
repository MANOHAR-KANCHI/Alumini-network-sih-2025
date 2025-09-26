import { Routes, Route, Link } from 'react-router-dom';

function Home() {
	return <div className="p-6">Welcome to the Alumni Platform</div>;
}

export default function App() {
	return (
		<div className="min-h-screen bg-gray-50 text-gray-900">
			<nav className="border-b bg-white">
				<div className="mx-auto max-w-6xl px-4 py-3 flex gap-4">
					<Link to="/" className="font-semibold">Alumni</Link>
					<Link to="/events">Events</Link>
					<Link to="/mentorship">Mentorship</Link>
					<Link to="/donate">Donate</Link>
				</div>
			</nav>
			<main>
				<Routes>
					<Route path="/" element={<Home />} />
				</Routes>
			</main>
		</div>
	);
}
