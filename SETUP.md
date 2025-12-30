# FlowMind — Smart Task Dependency Manager

A premium, production-ready full-stack web application for startups and remote teams to manage task dependencies, blockers, and team workflow clarity.

## 🎯 Features

- **Task Dependencies** — Define direct and transitive task dependencies
- **Bottleneck Detection** — Auto-detect tasks blocking multiple others with Block Impact Score
- **Smart Blocking** — Tasks auto-marked as Blocked if dependencies incomplete
- **Workflow Visualization** — Task Flow Board with status indicators
- **Team Analytics** — See who and what is slowing the team
- **Real-time Alerts** — Notifications when tasks blocked/resolved
- **Dark Mode Support** — Premium SaaS-style dashboard design

## 🛠 Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS (premium SaaS design)
- Framer Motion (smooth animations)
- Recharts (dependency analytics charts)
- Zustand (state management)
- Axios (API client)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Dependency validation logic
- Bottleneck analyzer service

## 📁 Project Structure

```
├── client/
│   ├── src/
│   │   ├── pages/         # Landing, Login, Register, Dashboard
│   │   ├── components/    # Reusable UI components
│   │   ├── services/      # API and auth services
│   │   ├── store/         # Zustand stores
│   │   ├── utils/         # Task helpers and utilities
│   │   └── App.jsx        # Main router
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── models/            # User, Task schemas
│   ├── routes/            # Auth, Tasks API
│   ├── services/          # Bottleneck analyzer, notifications
│   ├── middleware/        # Auth, error handling
│   ├── utils/             # Validation, DB connection
│   ├── seed/              # Demo data seeding
│   ├── server.js          # Entry point
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd server
npm install

# Create .env from .env.example
cp .env.example .env

# Update .env with your MongoDB URI and JWT secret
# MONGO_URI=mongodb://localhost:27017/flowmind
# JWT_SECRET=your-secret-key

# Seed demo users and tasks
node seed/seed.js

# Start server
node server.js
```

Server will run on `http://localhost:4000`

### 2. Frontend Setup

```bash
cd client
npm install

# Start Vite dev server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` — Create account
  - Body: `{ name, email, password }`
- `POST /api/auth/login` — Sign in
  - Body: `{ email, password }`
  - Returns: `{ token, user }`

### Tasks
- `GET /api/tasks` — List all tasks (requires auth)
- `POST /api/tasks` — Create task
  - Body: `{ title, description, assignee, priority, dependsOn, dueDate }`
- `PUT /api/tasks/:id` — Update task
  - Rules: Cannot move to "In Progress" if dependencies incomplete
- `DELETE /api/tasks/:id` — Delete task
- `GET /api/tasks/bottlenecks` — Get top blocking tasks & users

## 🔐 Task Model

```json
{
  "title": "string",
  "description": "string",
  "assignee": "userId",
  "priority": "Low|Medium|High",
  "status": "Blocked|In Progress|Completed",
  "dependsOn": ["taskId1", "taskId2"],
  "dueDate": "ISO 8601 date",
  "createdAt": "timestamp"
}
```

## 📊 Bottleneck Analyzer

Calculates Block Impact Score based on:
- Number of tasks blocked by each task
- Priority weight (High=2x, Medium=1x, Low=0.5x)
- Returns top 3 bottleneck tasks and top blocking users

## 🎨 UI/UX

- Soft shadows & rounded cards
- Smooth page transitions & scroll animations
- Micro-interactions on hover
- Dark mode support
- Responsive design
- Accessibility-first components

## 🧪 Demo Users

After seeding, login with:
- **alice@demo.com** / password
- **bob@demo.com** / password
- **carol@demo.com** / password

## 📝 Environment Variables

Create `.env` in `server/` folder:

```
MONGO_URI=mongodb://localhost:27017/flowmind
JWT_SECRET=your-secret-key-here
PORT=4000
NODE_ENV=development
```

## 🔄 Workflow

1. User creates task with dependencies
2. System auto-marks task as "Blocked" if dependencies incomplete
3. Task cannot move to "In Progress" until all dependencies complete
4. Bottleneck analyzer detects tasks blocking multiple others
5. Notifications alert team when blockers resolve
6. Dashboard shows real-time workflow clarity

## 🚨 Important Notes

- This is NOT a basic todo app — it's a dependency-first task manager
- Every action respects task dependency rules
- Bottleneck detection is automated, not manual
- Visual design follows Linear/Notion/ClickUp patterns
- Code assumes senior engineer review

## 📦 Dependencies Overview

**Client:**
- react, react-dom, react-router-dom
- framer-motion, zustand, recharts
- @dnd-kit/core, @dnd-kit/sortable
- tailwindcss, vite, axios

**Server:**
- express, mongoose, bcryptjs
- jsonwebtoken, cors, dotenv

## 🔗 File Locations

- Frontend entry: `client/src/main.jsx`
- Backend entry: `server/server.js`
- Database models: `server/models/*.js`
- API routes: `server/routes/*.js`
- Seed script: `server/seed/seed.js`

## 💡 Next Steps

1. Install dependencies on both client & server
2. Configure MongoDB connection in `.env`
3. Seed demo data
4. Start backend and frontend servers
5. Log in with demo users
6. Create tasks with dependencies
7. View bottleneck analytics on dashboard

## 📞 Support

For issues or enhancements, refer to the respective `README.md` in `client/` and `server/` folders.

---

**Built with ❤️ for teams that care about workflow clarity.**
