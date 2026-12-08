# Week 07 – Frontend Development and Backend API Integration

## Frontend Progress Report

**Project:** AI Learning Assistant: A Personalized Study and Revision Support System  
**Course:** CSE4104 – AI-Based Software Development Project  
**Team:** CSE4104-7G-T10 | **Section:** 7G  
**Team Leader:** Sarder Sajidur Rahaman  
**Team Members:** Md. Mainul Hasan; Tashin Jehad; Badhon Kumar Das  
**Submitted To:** Md. Riaz Mahmud, Assistant Professor  
**Institution:** Northern University of Business and Technology, Khulna

## 1. Assignment Objectives
Implement the student-facing frontend, connect it to the Week 06 REST APIs, provide authentication and protected routes, validate inputs, support responsive layouts, improve user feedback, and maintain the GitHub repository.

## 2. Frontend Technology Stack
- React 18
- Vite 6
- React Router 6
- Axios
- Responsive CSS
- JWT bearer-token authentication

## 3. Implemented Pages and Workflows

| Page / workflow | Status |
|---|---|
| Landing / home page | Implemented |
| Login page | Implemented; wired to backend |
| Registration page | Implemented; wired to backend |
| Student dashboard | Implemented; loads backend data |
| Student profile | Implemented; view and update name |
| Course management | Implemented; list, create, delete |
| Study materials | Implemented; list, save text, upload PDF, delete |
| AI interaction page | Not implemented; no AI endpoint is available in current backend |
| Admin panel | Not implemented; no admin endpoint/UI is available in current backend |

## 4. Backend API Integration

The API base URL is configured by `VITE_API_BASE_URL` and defaults to `http://localhost:5000/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register student |
| POST | `/auth/login` | Authenticate and receive JWT |
| POST | `/auth/logout` | Invalidate current token |
| GET | `/users/profile` | Load signed-in user's profile |
| PUT | `/users/profile` | Update profile name |
| GET | `/courses` | List current user's courses |
| POST | `/courses` | Create a course |
| DELETE | `/courses/:id` | Delete an owned course |
| GET | `/documents` | List current user's materials |
| POST | `/documents/text` | Save pasted notes |
| POST | `/documents/upload` | Upload and extract a PDF |
| DELETE | `/documents/:id` | Delete an owned material |

Course counts, course lists, and study-material lists are read from API responses rather than hardcoded sample records.

## 5. Authentication Flow
1. Registration submits full name, email, and password.
2. On successful registration, the frontend signs in through the login endpoint.
3. Login returns a JWT and user details; the frontend stores them in local storage.
4. Axios attaches the JWT as an Authorization Bearer token.
5. The dashboard route redirects users without a stored token to login.
6. The backend authenticates dashboard API requests.
7. A 401 response clears the local session and redirects to login.
8. Logout calls the backend and clears the local session.

**Security limitation:** The current frontend stores the JWT in localStorage to match the existing bearer-token backend. A production deployment should consider secure HttpOnly cookie sessions and an appropriate content security policy.

## 6. Form Validation and UX
- Required name, email, and password fields.
- Browser email-format validation and minimum eight-character registration password.
- Name, course, and document title/text length limits.
- Notes save is disabled until at least 20 non-whitespace characters are entered.
- PDF file selection; backend validates PDF signature and enforces a 10 MB limit.
- Loading/disabled button states, success and error messages, empty states, refresh action, and delete confirmation dialogs.

## 7. Responsive Design
Responsive CSS breakpoints adapt the landing page, navigation, authentication form, dashboard cards, and content columns for desktop and smaller viewports. Browser checks at desktop, tablet, and mobile widths remain to be completed by running the application.

## 8. GitHub Repository Structure

```
frontend/
  src/api/client.js
  src/App.jsx
  src/main.jsx
  src/styles.css
  .env.example
  package.json
backend/
database/
documentation/
screenshots/
.github/workflows/frontend-ci.yml
README.md
```

## 9. Automated Build Verification
A GitHub Actions workflow named **Frontend build** installs frontend dependencies and runs `npm run build` for pushes to `main` or `week-07-frontend` that affect frontend files, and for relevant pull requests.

**Latest recorded run:** successful. This confirms the automated production build only; it does not prove live API/database integration or browser end-to-end behavior.

[View GitHub Actions](https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System/actions)

## 10. Current Progress and Verification

| Requirement | Status |
|---|---|
| React/Vite setup and modular API client | Implemented |
| Landing, login, and registration screens | Implemented in source |
| Protected dashboard and JWT handling | Implemented in source |
| Profile read/update | Implemented in source |
| Course list/create/delete | Implemented in source |
| Text notes and PDF upload/list/delete | Implemented in source |
| Form validation and user feedback | Implemented in source |
| Responsive CSS | Implemented; device/browser checks pending |
| GitHub Actions production build | Passed |
| Live PostgreSQL/API end-to-end tests | Pending team environment |
| Genuine application screenshots | Pending |
| AI chat, summaries, quizzes, flashcards | Not implemented; backend endpoints unavailable |
| Admin panel | Not implemented; no admin API/UI available |

## 11. Local Setup and Run Instructions
Requirements: Node.js 20+, npm, PostgreSQL, and configured backend environment.

1. Create the PostgreSQL database and apply `database/schema.sql`.
2. Configure `backend/.env` from `backend/.env.example`, including a unique JWT secret of at least 32 characters and `CORS_ORIGIN=http://localhost:5173`.
3. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. In another terminal, configure and start the frontend:

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

5. Open `http://localhost:5173`; check backend health at `http://localhost:5000/api/health`.
6. Test registration, login, protected-route redirect, profile update, course create/delete, notes save, PDF upload, document delete, and logout.

Never commit real environment files, passwords, JWT secrets, or API keys.

## 12. Screenshots Required
Add genuine screenshots to the `screenshots/` folder:
1. Home page (desktop)
2. Login page
3. Registration page
4. Dashboard with API-loaded data
5. Profile editing
6. Course and study-material management
7. Mobile view (tablet view if available)
8. GitHub repository and successful Actions build
9. Optional API integration evidence with passwords and tokens hidden

**Screenshot status: pending.** Screenshots must be captured from the running application; do not use mockups or fabricated images as runtime evidence.

## 13. Limitations and Next Steps
The current backend provides authentication, profile, course, and document APIs. It does not provide document-grounded AI chat, summaries, quiz generation, flashcards, quiz attempts, or admin-management endpoints. These cannot be represented as integrated features in this frontend yet.

The team must run the application with PostgreSQL, complete the manual end-to-end tests, capture genuine screenshots, and export this report to the required PDF filename before final submission.

## 14. GitHub Links
- Repository: https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System
- Week 07 branch: https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System/tree/week-07-frontend
- Frontend source: https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System/tree/week-07-frontend/frontend
- Actions: https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System/actions

---
**Evidence note:** Source implementation and the successful automated build are distinguished from live backend tests and screenshots that still require execution in the team's environment.
