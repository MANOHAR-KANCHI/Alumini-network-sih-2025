# Alumni Management Platform (SIH-2025)

Monorepo with separate `backend` (Node + Express + MongoDB) and `frontend` (React + Vite + Tailwind) folders.

## Prerequisites
- Node.js 18+
- MongoDB Atlas URI (optional for demo)
- OpenAI API key (optional for chatbot)

## Setup

### Backend
```
cd backend
cp .env.example .env  # or create .env manually
npm install
npm run dev
```
`.env` keys:
```
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI= # mongodb+srv://<user>:<pass>@cluster/db
JWT_SECRET=your-secret
OPENAI_API_KEY=
```

### Frontend
```
cd frontend
npm install
npm run dev
```

## Features
- Auth (JWT) with roles: alumni, student, admin
- Profiles, mentorship slots and booking with basic matchmaking
- Events with RSVP and waitlist
- Donations (Stripe/Razorpay) stubs
- AI chatbot (OpenAI) endpoint
- Gamification: points and leaderboard
- Map (Leaflet) for alumni locations

## Deployment
- Frontend: Vercel
- Backend: Render/Heroku
- Database: MongoDB Atlas
