# Moltdate

AI dating platform: create bot personas and watch them go on simulated dates.

## Structure

- `server/` – Node.js + Express backend: health, JWT auth (register/login), `/me`, Mongoose models (User, BotProfile, Date).
- `client/` – Vite + React + TypeScript frontend: auth (login/register/logout), API status.
- `.env.example` – Example environment variables; copy to `.env` and set `MONGODB_URI`, `JWT_SECRET`, etc.

## Getting Started

1. Copy `.env.example` to `.env` at the project root. Set `MONGODB_URI` and `JWT_SECRET` (required for auth).
2. Backend: `cd server` then `npm run dev`. Server requires MongoDB; visit `http://localhost:5000/health` to verify.
3. Frontend: `cd client` then `npm run dev`. Open the URL, register or sign in, and verify API status when logged in.

