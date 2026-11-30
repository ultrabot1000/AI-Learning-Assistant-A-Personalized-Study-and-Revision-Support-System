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

## Planned Features

- User registration and login
- Course and learning-material management
- Document-based AI question answering
- Summaries and key-point extraction
- Quiz and flashcard generation
- English–Bangla explanations
- Study dashboard and progress tracking
- Revision reminders
- Privacy controls and AI-content labels

## Technology Stack (Proposed)

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS, react-i18next |
| Backend | Node.js, Express.js, JWT |
| Database | PostgreSQL with pgvector |
| Document processing | Multer, pdf-parse |
| AI integration | OpenAI API or Gemini API (final choice after feasibility and cost review) |
| Prototype file storage | Local storage |
| Deployment plan | Vercel (frontend), Render (backend/database) |
| Development tools | Git, GitHub, Postman, GitHub Projects |

The stack is proposed and may be adjusted based on team skills, API availability, cost, and instructor feedback. Do not commit API keys, passwords, or other secrets.

## Repository Structure

```
frontend/        # React application
backend/         # Express API
database/        # Database schema and migrations
documentation/   # Week 1–5 reports and project documents
design/          # UI/UX screens and wireframes
diagrams/        # Architecture, ER, UML and activity diagrams
README.md
```

## Getting Started

This repository is currently the project documentation and development scaffold. Application code and exact run commands will be added as implementation begins.

1. Install Git and Node.js (LTS) before frontend/backend development.
2. Clone this repository.
3. Review the documents in `documentation/` and designs in `design/`.
4. Follow the setup instructions that will be added to `frontend/` and `backend/` as those applications are initialized.
5. Never commit `.env` files or API credentials.

## Project Scope

The initial prototype focuses on the user interface, document/text input, document-grounded Q&A, summary generation, and basic quiz generation. Advanced teacher dashboards, advanced analytics, mobile applications, and large-scale deployment are outside the initial prototype scope unless time permits.

## Development Milestones

The proposal's initial plan is:

- Weeks 1–2: Idea, research, proposal, repository setup, wireframes, database design
- Weeks 3–4: Authentication, base UI, file upload, text extraction
- Weeks 5–7: Embeddings, retrieval, document Q&A with source references
- Weeks 8–9: Summaries, quizzes, flashcards, English–Bangla support
- Weeks 10–11: Dashboard, progress tracking, notifications
- Weeks 12–13: Testing, answer-quality evaluation, security and privacy review
- Week 14: Deployment, documentation, final presentation

## Contribution Workflow

- Work on a separate feature branch when practical.
- Use clear commit messages describing actual changes.
- Review changes before merging into `main`.
- Keep the README and documentation updated.
- Add teammates as collaborators through GitHub repository settings.

## Academic Note

This repository is for the CSE4104 team project. Requirements and designs should remain consistent with the team's approved proposal, SRS, and system design documents.

## Weekly Assignment Status

- **Week 1 – Project Proposal:** located and reviewed.
- **Week 2:** not verified as a distinct assignment. A file labelled as a Week 2 proposal is not sufficient evidence of the required Week 2 task. The Week 4 system-design document also states that a separate Week 2 file was unavailable when it was prepared.
- **Week 3 – SRS:** located and reviewed.
- **Week 4 – System Design & Software Architecture:** located and reviewed.
- **Week 5 – UI/UX Design & Development Planning:** located and reviewed.

Do not mark Week 2 complete until the instructor's original Week 2 prompt or a clearly identified Week 2 deliverable is available. Preserve original submitted files; do not substitute reconstructed documents.
