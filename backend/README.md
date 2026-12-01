# Backend API

Node.js 20+ and Express backend for the CSE4104 AI Learning Assistant.

## Setup

1. Install PostgreSQL and create a database named `ai_learning_assistant`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, a unique random `JWT_SECRET` (at least 32 characters), and `CORS_ORIGIN`.
3. From this directory run:

```bash
npm install
psql "$DATABASE_URL" -f ../database/schema.sql
npm run dev
```

The API listens on port 5000 by default. Health check: `GET /api/health`.

## Implemented endpoints

| Method | Endpoint | Authentication |
|---|---|---|
| GET | /api/health | No |
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| POST | /api/auth/logout | Bearer JWT |
| GET | /api/users/profile | Bearer JWT |
| PUT | /api/users/profile | Bearer JWT |
| GET | /api/courses | Bearer JWT |
| POST | /api/courses | Bearer JWT |
| GET | /api/courses/:id | Bearer JWT |
| DELETE | /api/courses/:id | Bearer JWT |

## Authentication

Passwords are hashed with bcrypt (12 salt rounds). Login returns a signed JWT. Send it as `Authorization: Bearer <token>`. Logout increments the user's token version, invalidating previously issued tokens. The API never returns password hashes.

## Current scope / not yet implemented

Document upload and extraction, chunking and vector embeddings, document-grounded chat, summaries, quizzes/questions/results APIs, password reset, refresh tokens, and admin-management APIs remain future work. The schema includes the SRS data entities so these modules can be added incrementally.

## Validation and errors

Request bodies are validated with Zod. SQL statements use parameterized queries. Helmet, CORS configuration, JSON body limits, rate limiting, and centralized error handling are enabled. Each course query is scoped to the authenticated user.

## Testing

Import `../postman/AI-Learning-Assistant.postman_collection.json` into Postman. Set `baseUrl` to `http://localhost:5000`; register and login first. The login request stores the JWT in the collection variable for subsequent requests. Test results must be captured from a locally running API and database; no test screenshots are claimed by this repository yet.
