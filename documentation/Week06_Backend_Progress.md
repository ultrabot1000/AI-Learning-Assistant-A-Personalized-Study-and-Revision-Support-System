# Week 06 – Backend Development and Database Implementation
## Backend Progress Report

**Project:** AI Learning Assistant: A Personalized Study and Revision Support System  
**Course:** CSE4104 – AI-Based Software Development Project  
**Team:** CSE4104-7G-T10 | **Section:** 7G  
**Team Leader:** Sarder Sajidur Rahaman  
**Team Members:** Md. Mainul Hasan; Tashin Jehad; Badhon Kumar Das  
**Submitted To:** Md. Riaz Mahmud, Assistant Professor  
**Institution:** Northern University of Business and Technology, Khulna

---

## 1. Assignment Objectives
This report documents the Week 06 backend and database work: backend setup, database structure, authentication, core APIs, database connectivity, validation, error handling, and API-testing preparation.

## 2. Backend Technology Stack
- Node.js 20+ and Express.js 4
- PostgreSQL with the `pg` driver
- JWT (`jsonwebtoken`) and bcrypt password hashing
- Zod request validation
- Multer and pdf-parse for PDF upload and text extraction
- Helmet, CORS, and express-rate-limit for baseline API security
- Postman collection for manual API testing

## 3. Database Design Summary
The PostgreSQL schema in `database/schema.sql` is based on the Week 03 SRS and Week 04 logical ER model.

| Table | Purpose |
|---|---|
| users | Account, email, password hash, role, token version |
| courses | User-owned course records |
| documents | Uploaded PDF or pasted-text learning material |
| document_chunks | Extracted passages linked to a document |
| chat_messages | User/assistant messages and source context |
| quizzes | Quiz metadata and language/difficulty |
| questions | Quiz questions, options, answers and explanations |
| quiz_results | User quiz scores and submitted answers |

Primary keys use UUIDs. Foreign keys enforce ownership and parent-child relationships. Unique, check, and not-null constraints validate important fields. Indexes support common user/course lookups. The embedding vector column is deferred until the embedding model and vector dimensions are selected; document chunks are currently stored as text.

## 4. Implemented API Endpoints

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | /api/health | No | API and PostgreSQL connectivity check |
| POST | /api/auth/register | No | Register a student account |
| POST | /api/auth/login | No | Verify credentials and issue JWT |
| POST | /api/auth/logout | Bearer JWT | Invalidate current token version |
| GET | /api/users/profile | Bearer JWT | Retrieve signed-in user's profile |
| PUT | /api/users/profile | Bearer JWT | Update profile name |
| GET | /api/courses | Bearer JWT | List current user's courses |
| POST | /api/courses | Bearer JWT | Create a course |
| GET | /api/courses/:id | Bearer JWT | Retrieve an owned course |
| DELETE | /api/courses/:id | Bearer JWT | Delete an owned course |
| GET | /api/documents | Bearer JWT | List current user's learning materials |
| POST | /api/documents/text | Bearer JWT | Save pasted text and split it into chunks |
| POST | /api/documents/upload | Bearer JWT | Upload a PDF and extract text |
| GET | /api/documents/:id | Bearer JWT | Retrieve an owned document |
| DELETE | /api/documents/:id | Bearer JWT | Delete an owned document |

## 5. Authentication Workflow
1. A user submits a name, email, and password to `POST /api/auth/register`.
2. The backend validates the input and hashes the password with bcrypt before saving the account.
3. The user submits email and password to `POST /api/auth/login`.
4. The backend compares the password hash and issues a signed JWT on success.
5. Protected routes require `Authorization: Bearer <token>`.
6. Authentication middleware verifies the token and checks its token version against the database.
7. Logout increments the token version, invalidating previously issued tokens.

Password hashes are not returned by the API. Role values are stored in the database; fine-grained administrator endpoints are not part of this initial implementation.

## 6. Database Connectivity, Validation and Error Handling
The backend uses a PostgreSQL connection pool and parameterized SQL queries. The health endpoint executes a database query. Zod validates registration, login, profile, course, and pasted-text document inputs. PDF upload applies file-size/type checks and verifies the PDF signature before parsing. Document creation and chunk insertion use a database transaction. Centralized error handling returns JSON errors; rate limiting and Helmet provide baseline protections.

## 7. API Testing Preparation
The Postman collection is available at `postman/AI-Learning-Assistant.postman_collection.json`. It includes health, authentication, profile, course, and document requests. Login stores the returned JWT for protected requests.

**Execution status:** The collection has been prepared, but no live Postman execution or database test result is claimed in this report. Run the backend with a configured PostgreSQL instance, execute each request, and capture genuine screenshots before final submission.

## 8. Screenshots Required for Final Submission
Add real screenshots after running the project:
1. PostgreSQL tables: users, courses, documents, document_chunks, chat_messages, quizzes, questions, quiz_results.
2. Postman health check showing a successful database connection.
3. Registration and login responses (use a test account; hide passwords and tokens).
4. A successful authenticated course/document request.
5. Backend folder structure in VS Code or file explorer.
6. GitHub repository showing the Week 06 source files and commit history.

**Screenshot status:** Pending. No placeholder or fabricated screenshots are included.

## 9. Current Development Progress

| Requirement | Status |
|---|---|
| Express backend project structure | Source files added to GitHub |
| PostgreSQL schema | Schema added; live migration pending |
| Registration and login | Implemented in source; runtime test pending |
| JWT authentication and logout | Implemented in source; runtime test pending |
| Profile and course APIs | Implemented in source; runtime test pending |
| Pasted-text and PDF document APIs | Implemented in source; runtime test pending |
| PostgreSQL connectivity | Connection-pool code and health check added; live connection pending |
| Postman collection | Prepared; execution and screenshots pending |
| Final PDF with evidence | Not yet final; screenshots and runtime results required |

## 10. Setup Instructions
1. Install Node.js 20+ and PostgreSQL.
2. Create a database named `ai_learning_assistant`.
3. Copy `backend/.env.example` to `backend/.env`; set `DATABASE_URL`, a unique random `JWT_SECRET` of at least 32 characters, and `CORS_ORIGIN`.
4. From the repository root, run `psql "$DATABASE_URL" -f database/schema.sql`.
5. From `backend/`, run `npm install`, then `npm run dev`.
6. Open Postman and import the collection. Test health, register, login, profile, course, and document requests.
7. Capture the screenshots listed above. Never commit `.env`, passwords, or API keys.

## 11. GitHub Repository
https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System

## 12. Limitations and Next Steps
Document Q&A, embeddings/vector search, AI-provider integration, summaries, quiz generation, flashcard generation, and quiz-attempt APIs are not implemented in this Week 06 backend slice. The vector column is intentionally deferred until an embedding model/dimension is selected. The backend has not yet been executed against a live PostgreSQL instance in this environment. These items must not be presented as completed.

---
**Academic integrity note:** This report distinguishes source-code work committed to GitHub from tasks that still require local database setup, runtime execution, API testing, and screenshots.
