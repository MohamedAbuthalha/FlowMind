FlowMind — Smart Task Dependency Manager

Full-stack scaffold with frontend (React + Tailwind) and backend (Node + Express + MongoDB).

Quick start

1) Backend

  cd server
  npm install
  # create .env from .env.example and set MONGO_URI and JWT_SECRET
  node seed/seed.js   # seeds demo users & tasks
  node server.js

2) Frontend

  cd client
  npm install
  npm run dev

What this scaffold includes:
- Landing page with animated headline (Framer Motion)
- Auth pages (JWT-based)
- Dashboard with a Task Flow Board (dependency lines)
- Bottleneck analyzer API and charts (Recharts)
- Sample seed data and demo users
