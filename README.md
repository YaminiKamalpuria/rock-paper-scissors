# Rock Paper Scissors

A fully functional Rock Paper Scissors game with a Node.js/Express/MongoDB backend for user authentication and a vanilla JavaScript frontend. Built as a JavaScript module project with a clean multi-screen UI.

🔗 **[Live Demo](https://cool-smakager-1ae347.netlify.app/)** · **[GitHub Repo](https://github.com/YaminiKamalpuria/rock-paper-scissors)**

---

## Features

### 🎮 Game
- Play Rock, Paper, or Scissors against a random PC opponent
- Three screens: **Start** (pick your move) → **Result** (see outcome) → **Hurray** (win celebration)
- Winner gets a glowing highlight around their choice
- Result text: `YOU WIN AGAINST PC` / `YOU LOST AGAINST PC` / `TIE UP`
- **Play Again** returns to the start screen; winning triggers a **Next** button leading to the celebration screen
- **Rules modal** — opens/closes via button, explains the game rules inline

### 📊 Score Tracking
- User and PC scores persist across sessions via `localStorage`
- Scores update live after every round

### 🔐 Auth (Backend)
- User registration and login via REST API
- JWT-based authentication (1-day expiry)
- Passwords hashed with bcryptjs (10 rounds)
- Protected route example: `GET /api/protected` (requires Bearer token)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Storage | Browser `localStorage` (scores) |
| Deployment | Netlify (frontend), backend separately |

---

## Project Structure

```
rock-paper-scissors/
├── frontend/
│   ├── index.html
│   ├── js/
│   │   └── app.js          # Game logic, score tracking, screen switching
│   └── css/
│       ├── base.css
│       ├── components.css
│       ├── layout.css
│       └── modal.css
└── backend/
    ├── config/db.js         # MongoDB connection
    ├── controllers/
    │   └── authController.js  # Register & login logic
    ├── middleware/
    │   └── authMiddleware.js  # JWT protect middleware
    ├── models/
    │   └── user.js            # User schema (name, email, password)
    ├── routes/
    │   └── authRoutes.js      # POST /register, POST /login
    └── server.js
```

---

## Getting Started

**Backend:**
```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

```bash
npm run dev
```

**Frontend:**

Open `frontend/index.html` directly in a browser, or serve it with any static file server.

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user |
| `POST` | `/api/auth/login` | ❌ | Login, returns JWT |
| `GET` | `/api/protected` | ✅ | Example protected route |

---

## Key Implementation Highlights

- **Multi-screen navigation** — three separate `div` screens (`startScreen`, `resultScreen`, `hurrayScreen`) toggled via `classList.add/remove("hidden")` — no router needed
- **Winner glow effect** — the winning player's choice circle gets a CSS `glow` class added dynamically after each round
- **Score persistence** — scores are read from `localStorage` on page load and written back after every round, so progress survives refreshes
- **Stateless game logic** — `checkWinner(user, pc)` is a pure function with no side effects, making the win/loss/tie determination clean and testable
