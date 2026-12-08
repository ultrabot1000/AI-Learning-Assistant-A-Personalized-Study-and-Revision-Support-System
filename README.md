# AI Learning Assistant: A Personalized Study and Revision Support System

A student-focused application that helps university students organize course materials, ask questions about their own documents, revise efficiently, and learn through personalized AI support.

**Course:** CSE4104 – AI-Based Software Development Project  
**Team:** CSE4104-7G-T10 | **Section:** 7G  
**Team Leader:** Sarder Sajidur Rahaman

## Team Members and Initial Responsibilities

| Member | Initial responsibility |
|---|---|
| Sarder Sajidur Rahaman (Leader) | Coordination, project planning, documentation, repository management |
| Md. Mainul Hasan | Research on existing systems and UI design |
| Tashin Jehad | AI/API options and document-based Q&A approach |
| Badhon Kumar Das | Database and backend design, testing requirements |

## Project Objectives

- Upload or paste lecture materials and organize them by course.
- Answer questions using relevant passages from a student's own materials, with source references.
- Generate concise summaries and key points.
- Create quizzes and flashcards, with answer explanations.
- Explain concepts in English or Bangla at selectable difficulty levels.
- Support responsible AI use, privacy, and verification of generated content.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, responsive CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL; pgvector integration is planned for the retrieval phase |
| Authentication | JWT and bcrypt |
| Validation | Zod |
| Document processing | Multer and pdf-parse (PDF upload and text extraction endpoint added) |
| AI integration | OpenAI API or Gemini API; final provider selection remains pending |
| API testing | Postman |

## Repository Structure

```
backend/            # Express API, authentication and course endpoints
database/           # PostgreSQL schema
documentation/      # Weekly reports and project documents
design/             # UI/UX screens and wireframes
diagrams/           # Architecture, ER, UML and activity diagrams
postman/            # API test collection
frontend/           # React application
README.md
```

## Backend Setup (Week 6)

Requirements: Node.js 20+, PostgreSQL, and npm.

1. Create a PostgreSQL database named `ai_learning_assistant`.
2. Copy `backend/.env.example` to `backend/.env` and configure the database URL, a unique JWT secret (at least 32 characters), and frontend CORS origin.
3. From the backend directory install dependencies: `npm install`.
4. Apply the schema from the repository root: `psql "$DATABASE_URL" -f database/schema.sql`.
5. Start the development server from `backend/`: `npm run dev`.
6. Check `GET http://localhost:5000/api/health`.

Never commit the real `.env` file, credentials, or API keys.

## Implemented API Endpoints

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
| GET | /api/documents | Bearer JWT |
| POST | /api/documents/text | Bearer JWT |
| POST | /api/documents/upload | Bearer JWT |
| GET | /api/documents/:id | Bearer JWT |
| DELETE | /api/documents/:id | Bearer JWT |

Passwords are hashed with bcrypt. Login returns a JWT. Protected endpoints require an Authorization Bearer token. Course operations are scoped to the authenticated user. Request validation, parameterized SQL, centralized error handling, Helmet, CORS configuration, and rate limiting are included.

## Database Entities

The initial schema implements the SRS data model: `users`, `courses`, `documents`, `document_chunks`, `chat_messages`, `quizzes`, `questions`, and `quiz_results`. Primary keys, foreign keys, unique constraints, checks, and indexes are included. The vector column is intentionally deferred until the embedding model and vector dimension are chosen.

## API Testing

Import `postman/AI-Learning-Assistant.postman_collection.json` into Postman. Set the base URL to `http://localhost:5000`, register and log in, then run the protected requests. The collection saves the returned token for subsequent requests.

**Testing status:** the collection and requests are prepared, but the backend and database still need to be run in the team's environment. Do not treat screenshots or test outcomes as completed until actual results have been captured.

## Development Roadmap

- Weeks 1–2: Idea, research, proposal, repository setup, wireframes, database design
- Weeks 3–4: Authentication, base UI, file upload, text extraction
- Weeks 5–7: Embeddings, retrieval, document Q&A with source references
- Weeks 8–9: Summaries, quizzes, flashcards, English–Bangla support
- Weeks 10–11: Dashboard, progress tracking, notifications
- Weeks 12–13: Testing, answer-quality evaluation, security and privacy review
- Week 14: Deployment, documentation, final presentation

## Weekly Assignment Status

- **Week 1 – Project Proposal:** located in project materials.
- **Week 2:** a distinct assignment deliverable remains unverified.
- **Week 3 – SRS:** located in project materials.
- **Week 4 – System Design & Software Architecture:** located in project materials.
- **Week 5 – UI/UX Design & Development Planning:** located in project materials.
- **Week 6 – Backend Development and Database Implementation:** initial backend code, database schema, Postman collection, and progress-report draft added. Runtime testing and screenshots are still pending.

## Week 6 Deliverables

- Backend source: `backend/`
- PostgreSQL schema: `database/schema.sql`
- Postman collection: `postman/AI-Learning-Assistant.postman_collection.json`
- Backend setup guide: `backend/README.md`
- Progress report draft: `documentation/Week06_Backend_Progress.md`

## Week 7 Deliverables

- React/Vite frontend: `frontend/`
- Frontend setup guide: `frontend/README.md`
- Frontend progress report: `documentation/Week07_Frontend_Progress.md`
- Screenshot instructions: `screenshots/README.md`
- Frontend CI build workflow: `.github/workflows/frontend-ci.yml`

The frontend build passed in GitHub Actions. Live backend/database end-to-end tests and genuine UI screenshots still require the team to run the application locally.

## Not Yet Implemented

Document upload and extraction, chunking and vector embeddings, document-grounded chat, AI summaries, quiz generation and attempt APIs, password reset, refresh tokens, and admin-management APIs remain future work. The current backend is an initial functional scaffold; it is not yet a complete implementation of the full SRS. The Week 7 frontend currently integrates the available authentication, profile, course, and document APIs; AI interaction and admin screens are not implemented because matching backend endpoints are unavailable.

## Contribution Workflow

- Work on a separate feature branch when practical.
- Use meaningful commit messages describing actual changes.
- Review changes before merging into `main`.
- Keep documentation updated as implementation and tests progress.
- Add teammates as collaborators through GitHub repository settings.

## Academic Note

This repository records actual implementation progress. Proposed or planned features are identified as such; API test success, screenshots, deployment, and completion are not claimed until verified.
