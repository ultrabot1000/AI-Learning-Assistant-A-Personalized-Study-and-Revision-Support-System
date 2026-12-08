# AI Learning Assistant — Frontend

React 18 + Vite frontend for **CSE4104-7G-T10**.

## Requirements
- Node.js 20 or newer
- npm
- The project backend and PostgreSQL database running locally

## Run locally
1. Start PostgreSQL and configure the backend using `backend/.env.example`.
2. Start the backend from the repository root:

   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your PostgreSQL connection string and a JWT secret (at least 32 characters).
   npm run dev
   ```

3. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

4. Open http://localhost:5173. The backend health endpoint is http://localhost:5000/api/health.

## Environment
Set `VITE_API_BASE_URL` in `frontend/.env`. It defaults to `http://localhost:5000/api`.
The backend CORS origin must include the frontend URL (see `backend/.env.example`).

## Implemented frontend workflows
- Responsive public landing page and navigation
- Registration and login using the existing JWT endpoints
- Bearer-token authenticated student dashboard and protected route
- Profile name editing
- Create, list, and delete courses
- Paste study notes and upload text-based PDFs (backend limit: 10 MB)
- List and delete saved study materials
- Loading, validation, success, and API error feedback
- Logout and local session cleanup

## Backend API mapping
- `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`
- `GET /users/profile`, `PUT /users/profile`
- `GET /courses`, `POST /courses`, `DELETE /courses/:id`
- `GET /documents`, `POST /documents/text`, `POST /documents/upload`, `DELETE /documents/:id`

The frontend normalizes the profile API's snake_case database fields and the login API's camelCase fields.

## Not implemented yet
Document-grounded AI chat, generated summaries, quizzes, flashcards, bilingual AI responses, and quiz history are not represented as working features because matching AI endpoints are not currently exposed by the backend. The design specification describes these as intended project capabilities; they require a separate AI-service implementation and integration.

## Build and manual verification
Run `npm run build` to create the production bundle. A GitHub Actions workflow runs this build for pushes and pull requests affecting `frontend/**`.

Manual end-to-end verification requires a configured PostgreSQL database and a running backend. Check registration, login, protected-route redirect, profile update, course create/delete, text save, PDF upload, document delete, logout, and responsive layouts at desktop and mobile widths. Do not mark these runtime checks as passed until they have actually been run against the configured backend.
