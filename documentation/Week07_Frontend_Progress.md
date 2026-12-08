# Week 07 – Frontend Development and API Integration

## Frontend Progress Report

**Project:** AI Learning Assistant: A Personalized Study and Revision Support System  
**Course:** CSE4104 – AI-Based Software Development Project  
**Official Team:** CSE4104-7G-T10 | **Section:** 7G / T10  
**Team Leader:** Sarder Sajidur Rahaman  
**Team Members:** Md. Mainul Hasan; Tashin Jehad; Badhon Kumar Das  
**Submitted To:** Md. Riaz Mahmud, Assistant Professor  
**Institution:** Northern University of Business and Technology, Khulna

## 1. Week 07 Objectives
Build a responsive React frontend, implement student-facing screens, connect the frontend to the existing Week 06 REST API, protect authenticated routes, and document implementation and verification status.

## 2. Frontend Stack
- React 18 and React Router 6
- Vite development and production build tooling
- Axios API client
- Responsive CSS layouts
- Bearer JWT authentication using the existing backend API

## 3. Implemented Screens and Workflows
- Public landing page with feature overview and navigation
- Student registration and login forms with validation and feedback
- Protected student dashboard route
- Student dashboard with course and study-material summaries
- Profile name editing
- Course creation, listing, and deletion
- Pasted study-note submission
- PDF upload, listing, and deletion
- Logout and local session cleanup
- Responsive styling for desktop and smaller screens

## 4. Backend API Integration
The frontend is mapped to existing backend routes: authentication (`/auth/register`, `/auth/login`, `/auth/logout`); profile (`/users/profile`); courses (`/courses`); and documents (`/documents`, `/documents/text`, `/documents/upload`). The API client attaches the saved JWT as a Bearer token. The dashboard normalizes profile response fields because login returns `fullName` while the profile endpoint returns `full_name`.

## 5. UX and Validation
Forms use required/type/length validation and display request errors. Dashboard loading and success feedback are implemented. Protected dashboard access redirects to login when no token is stored, and a 401 response clears the local session.

## 6. Build and CI
A GitHub Actions workflow has been added to install frontend dependencies and run `npm run build` for relevant pushes and pull requests. The workflow file is committed; a successful workflow run has not yet been confirmed.

## 7. Feature Boundary and Limitations
The Week 04 design describes document-grounded AI Q&A, summaries, quizzes, flashcards, English/Bangla explanations, and difficulty selection. The current Week 06 backend does not expose those AI endpoints. These AI functions are therefore not presented as operational in the Week 07 frontend and require later AI-service implementation and API integration.

## 8. Verification Status
| Check | Status |
|---|---|
| Frontend source and routes committed | Completed |
| Registration/login API wiring | Implemented; runtime test pending |
| Protected route and bearer-token handling | Implemented; runtime test pending |
| Profile update API wiring | Implemented; runtime test pending |
| Course create/list/delete UI | Implemented; runtime test pending |
| Text and PDF document UI | Implemented; runtime test pending |
| Responsive layouts | Implemented in CSS; browser/device verification pending |
| Production build | CI workflow added; successful run not confirmed |
| Live PostgreSQL integration | Pending local backend/database setup |
| Genuine UI/API screenshots | Pending actual application execution |
| Final evidence PDF | Pending build/runtime verification and genuine screenshots |

## 9. Local Setup
1. Follow backend setup instructions in `backend/.env.example` and `documentation/Week06_Backend_Progress.md`.
2. Start the backend on port 5000.
3. In another terminal, run `cd frontend`, `npm install`, copy `.env.example` to `.env`, then run `npm run dev`.
4. Open http://localhost:5173.
5. Run `npm run build` in the frontend directory to verify the production bundle.

## 10. Repository and Branch
Repository: https://github.com/ultrabot1000/AI-Learning-Assistant-A-Personalized-Study-and-Revision-Support-System  
Working branch: `week-07-frontend`

## 11. Next Steps
- Run the backend with PostgreSQL and apply `database/schema.sql`.
- Execute registration, login, profile, course, note, PDF, and logout flows end to end.
- Resolve runtime issues and verify desktop/tablet/mobile layouts.
- Capture genuine application and API screenshots.
- Produce the final Week 07 PDF report with evidence.
- Merge the completed branch into the team's main branch after review.

---
**Evidence note:** This report distinguishes source-code implementation from runtime verification. No test result or screenshot is claimed unless it has actually been captured.
