# 🏆 Real-Time Leaderboard System

A production-ready modular monolith REST API for managing real-time game leaderboards with WebSocket live updates, Redis sorted sets for instant ranking, and JWT authentication.

---

## Architecture

Client
└── api-server (port 8081)
├── Auth
├── Games
└── Scores
├── Submission → Redis sorted sets → WebSocket broadcast
├── Leaderboard queries (global + per game)
└── Reports (top players by period)
WebSocket (ws://localhost:8081)
└── Broadcasts leaderboard_updated event on every score submission

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js v26 |
| Framework | Express.js v5 |
| Database | MongoDB + Mongoose |
| Real-time | WebSocket (ws) |
| Leaderboard | Redis sorted sets (ioredis) |
| Message Broker | RabbitMQ |
| Auth | JWT |
| Container | Docker + Docker Compose |

---

## Modules

| Module | Description |
|---|---|
| Users | Registration, login, JWT auth, role-based access |
| Games | CRUD, genre categorization, active/inactive status |
| Scores | Submission, history, leaderboard queries, reports aggregation |

---

## Key Design Decisions

**A module earns its place only when it has a model and a unique purpose.**

Leaderboard and reports don't own data — they're queries against the scores module. So they live inside scores as internal services, not standalone modules. Clean and honest architecture.

---

## Getting Started

### Prerequisites
- Docker + Docker Compose

###  Clone the repo
```bash
git clone https://github.com/git-o3/real-time-leaderboard.git
cd real-time-leaderboard
```

### Configure environment variables
```bash
cp api-server/.env.example api-server/.env
```

Fill in:

PORT=8081
NODE_ENV=development
MONGO_URI=mongodb://mongo_db:27017/leaderboard
JWT_SECRET=your_jwt_secret
MESSAGE_BROKER_URL=amqp://your_user:your_pass@rabbit_mq:5672
REDIS_HOST=redis_db
REDIS_PORT=6379

###  Start the system
```bash
docker-compose up --build
```

###  Initialize MongoDB replica set
```bash
docker exec -it mongo_db mongosh --eval "rs.initiate()"
```

If replica set hostname mismatch occurs:
```bash
docker exec -it mongo_db mongosh --eval "rs.reconfig({_id: 'rs0', members: [{_id: 0, host: 'mongo_db:27017'}]}, {force: true})"
```

Then restart api-server:
```bash
docker-compose restart api-server
```

### Access the API

http://localhost:8081/api/v1

---

## Authentication

![Postman](./image/screenshot.png)

All protected routes require a JWT Bearer token.

1. Register → `POST /api/v1/auth/register`
2. Login → `POST /api/v1/auth/login`
3. Copy the token from the response
4. Add to request headers: `Authorization: Bearer <token>`

Admin routes require `role: admin`. Promote a user via:
```bash
docker exec -it mongo_db mongosh
use leaderboard
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

---

## API Endpoints

### Auth

POST /api/v1/auth/register
POST /api/v1/auth/login

### Games (admin)

GET    /api/v1/games
GET    /api/v1/games/:id
POST   /api/v1/games
PUT    /api/v1/games/:id
DELETE /api/v1/games/:id

### Scores

POST /api/v1/scores                              — submit score
GET  /api/v1/scores/my                           — my score history
GET  /api/v1/scores/my/rank                      — my global rank
GET  /api/v1/scores/my/rank?gameId=:id           — my rank in a game
GET  /api/v1/scores/leaderboard/global           — global leaderboard
GET  /api/v1/scores/leaderboard/game/:gameId     — game leaderboard
GET  /api/v1/scores/game/:gameId                 — admin: all scores for a game
GET  /api/v1/scores/reports/top-players          — admin: top players by period
GET  /api/v1/scores/reports/top-players/game/:id — admin: top players by game and period

---

## Real-Time WebSocket

Connect to `ws://localhost:8081` to receive live leaderboard updates.

Every score submission broadcasts:
```json
{
  "event": "leaderboard_updated",
  "data": {
    "topScores": ["userId", "score", ...]
  }
}
```

---

## Redis Sorted Sets

Leaderboard data is stored in Redis sorted sets:
- `leaderboard:global` — best score per user across all games
- `leaderboard:game:{gameId}` — best score per user per game

`ZADD GT` ensures only a user's personal best is tracked — lower scores never overwrite higher ones.

---

## License
ISC

[Project Reference](https://roadmap.sh/projects/realtime-leaderboard-system)