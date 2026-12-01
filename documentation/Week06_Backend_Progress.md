# Week 06 – Backend Development and Database Implementation

**Project:** AI Learning Assistant: A Personalized Study and Revision Support System  
**Course / Team:** CSE4104 / CSE4104-7G-T10  
**Team leader:** Sarder Sajidur Rahaman

## Technology stack

- Node.js 20+ and Express.js
- PostgreSQL
- JWT and bcrypt
- Zod request validation
- Postman collection for manual API testing

## Database design summary

The initial PostgreSQL schema follows the SRS entities: users, courses, documents, document_chunks, chat_messages, quizzes, questions, and quiz_results. Primary keys use UUIDs; foreign keys express ownership and parent-child relationships; constraints validate roles, source types, processing status, quiz difficulty, scores, and unique email addresses. User-owned records cascade on user deletion. Document embeddings are deferred until the embedding model and vector dimension are selected.

## Implemented APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | API and database connectivity check |
| POST | /api/auth/register | Create account with bcrypt password hash |
| POST | /api/auth/login | Verify credentials and issue JWT |
| POST | /api/auth/logout | Invalidate existing JWTs for the user |
| GET | /api/users/profile | Read authenticated profile |
| PUT | /api/users/profile | Update authenticated profile |
| GET | /api/courses | List the signed-in user's courses |
| POST | /api/courses | Create a course |
| GET | /api/courses/:id | Read an owned course |
| DELETE | /api/courses/:id | Delete an owned course |

## Authentication workflow

1. A user submits full name, email, and password to registration.
2. The server validates input and stores a bcrypt hash; the plaintext password is not stored.
3. Login verifies the password hash and issues a signed JWT.
4. Protected routes require an Authorization Bearer token.
5. Logout increments a token version, invalidating previously issued tokens.

## Error handling and security controls

Zod validates request bodies; SQL uses parameterized queries; authentication checks token validity; course operations are scoped to the authenticated user; Helmet, CORS configuration, request rate limiting, body-size limits, and centralized error handling are configured. Secrets are provided through environment variables and excluded from Git.

## Current development progress

The backend source scaffold, authentication routes, profile routes, course routes, database schema, setup guide, and Postman collection have been committed to GitHub. The implementation is an initial development version and still requires local dependency installation, PostgreSQL configuration, migration execution, and runtime verification.

## API testing evidence

The Postman collection is provided at `postman/AI-Learning-Assistant.postman_collection.json`. It includes health, registration, login, logout, profile, and course requests. **No successful API test results or screenshots are claimed yet** because the API and database have not been run in the team's environment. The team must execute the collection and add genuine screenshots showing database tables, API responses, authentication, backend folder structure, and the GitHub repository.

## GitHub

https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System
