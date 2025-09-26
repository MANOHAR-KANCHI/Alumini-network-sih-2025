import { Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Events from './pages/Events.jsx';
import Mentorship from './pages/Mentorship.jsx';
import Admin from './pages/Admin.jsx';
import Chatbot from './pages/Chatbot.jsx';
import Feed from './pages/Feed.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

function Nav() {
	const { user, logout } = useAuth();
	return (
		<nav className="navbar">
			<div className="navbar-inner">
				<Link to="/" className="brand">Alumni</Link>
				<Link to="/feed" className="link">Feed</Link>
				<Link to="/events" className="link">Events</Link>
				<Link to="/mentorship" className="link">Mentorship</Link>
				<Link to="/chat" className="link">Assistant</Link>
				<div className="ml-auto flex items-center gap-3">
					<ThemeToggle />
					{user ? (
						<>
							<span className="text-sm text-gray-600 dark:text-gray-300">{user.email} • {user.role}</span>
							<Link to="/profile" className="link text-sm">Profile</Link>
							{user.role === 'admin' && <Link to="/admin" className="link text-sm">Admin</Link>}
							<button onClick={logout} className="btn-outline text-sm">Logout</button>
						</>
					) : (
						<>
							<Link to="/login" className="btn-outline text-sm">Login</Link>
							<Link to="/register" className="btn text-sm">Register</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
}

function Home() {
	return (
		<>
			<section className="hero">
				<div className="hero-bg">
					<div className="hero-pattern" />
					<div className="blob blob-1" style={{ top: '-6rem', left: '-4rem' }} />
					<div className="blob blob-2" style={{ bottom: '-6rem', right: '-6rem' }} />
					<div className="blob blob-3" style={{ top: '30%', right: '20%' }} />
				</div>
				<div className="hero-inner">
					<div className="max-w-2xl">
						<h1 className="text-4xl md:text-5xl font-bold tracking-tight">Connect. Mentor. Grow.</h1>
						<p className="mt-3 text-gray-600 dark:text-gray-300">A unified alumni platform for mentorship, events, and meaningful networking.</p>
						<div className="mt-6 flex gap-3">
							<Link to="/feed" className="btn">Open Feed</Link>
							<Link to="/mentorship" className="btn-outline">Find a mentor</Link>
							<Link to="/events" className="btn-outline">Browse events</Link>
						</div>
					</div>
				</div>
			</section>
			<section className="container py-10 grid md:grid-cols-3 gap-4">
				<div className="card">
					<div className="card-title">Mentorship</div>
					<p className="text-gray-600 dark:text-gray-300 mt-1">Book 1:1 sessions with alumni by skills or location.</p>
					<Link to="/mentorship" className="btn mt-3">Explore</Link>
				</div>
				<div className="card">
					<div className="card-title">Events</div>
					<p className="text-gray-600 dark:text-gray-300 mt-1">Join on-campus and virtual events. RSVP and get notified.</p>
					<Link to="/events" className="btn mt-3">Explore</Link>
				</div>
			</section>
		</>
	);
}

function Footer() {
	return (
		<footer className="border-t dark:border-gray-800 mt-10">
			<div className="container py-6 text-sm text-gray-600 dark:text-gray-400 flex flex-wrap items-center gap-3">
				<div>© {new Date().getFullYear()} Alumni Platform</div>
				<div className="ml-auto flex gap-4">
					<a className="link" href="#">Privacy</a>
					<a className="link" href="#">Terms</a>
					<a className="link" href="#">Contact</a>
				</div>
			</div>
		</footer>
	);
}

export default function App() {
	return (
		<AuthProvider>
			<div className="relative min-h-screen bg-transparent text-gray-900 dark:text-gray-100">
				{/* global background */}
				<div className="page-bg" aria-hidden>
					<div className="page-gradient" />
					<div className="page-pattern" />
					<div className="page-blob page-blob-1" style={{ top: '-8rem', left: '-6rem' }} />
					<div className="page-blob page-blob-2" style={{ bottom: '-10rem', right: '-8rem' }} />
				</div>
				<Nav />
				<main className="relative z-10">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/feed" element={<Feed />} />
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/events" element={<Events />} />
						<Route path="/mentorship" element={<Mentorship />} />
						<Route path="/chat" element={<Chatbot />} />
						<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
						<Route path="/admin" element={<ProtectedRoute roles={["admin"]}><Admin /></ProtectedRoute>} />
					</Routes>
				</main>
				<Footer />
			</div>
		</AuthProvider>
	);
}
