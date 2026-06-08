# RepoLens AI

A developer productivity platform that helps users understand unfamiliar Node.js / TypeScript codebases.

## Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://localhost:27017`)
- Redis running locally (optional for Day 1 — caching degrades gracefully)

## Quick Start

### Backend

```bash
cd backend
cp .env.example .env   # edit values if needed
npm install
npm run dev
```

API runs at http://localhost:5000

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App runs at http://localhost:5173

## Project Structure

```
backend/src/
  config/       # env, MongoDB, Redis
  controllers/  # request handlers
  services/     # business logic
  models/       # Mongoose schemas
  routes/       # Express routes
  middlewares/  # auth, rate limiting
  validators/   # Zod schemas
  analyzers/    # repo scanning
  cache/        # Redis helpers
  utils/        # shared utilities
  types/        # TypeScript types

frontend/src/
  api/          # API client functions
  components/   # reusable UI
  pages/        # page views
  layouts/      # page shells
  hooks/        # custom React hooks
  routes/       # routing (added later)
  types/        # TypeScript types
  utils/        # helpers
```
