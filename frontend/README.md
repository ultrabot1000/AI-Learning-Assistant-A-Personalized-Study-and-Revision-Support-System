# AI Learning Assistant — Frontend

React + Vite frontend for the CSE4104-7G-T10 AI Learning Assistant project.

## Requirements
- Node.js 18 or newer
- npm

## Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The Vite development server runs at http://localhost:5173.

## Environment
Set `VITE_API_BASE_URL` to the backend API base URL. The default is `http://localhost:5000/api`.

## Scripts
- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build

## Current implementation
- Responsive public landing page
- React application entry point and routing foundation
- Shared Axios client with bearer-token support

Authentication screens, protected student routes, course/document workflows, and backend endpoint integration are the next implementation stages. Do not treat unimplemented AI features as operational until their backend APIs are available and tested.
