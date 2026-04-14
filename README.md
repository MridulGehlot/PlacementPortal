# placement_portal

Monorepo hackathon project with:
- `frontend` - React + Vite + Tailwind
- `backend` - Java Spring Boot + JWT + MySQL
- `ai-service` - Python FastAPI + Whisper + MediaPipe

## Folder Structure

```text
placement_portal/
	frontend/
	backend/
	ai-service/
```

## Features Implemented

- JWT authentication with role-based authorization (`STUDENT`, `TEACHER`, `ADMIN`)
- Signup, login, and code-based email verification flow
- Admin-controlled on/off switch for email verification
- Interview recording upload and analysis integration
- Admin APIs for user and interview management
- Interview review UI with timeline feedback events

## Backend APIs

- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/verify-email?code=...`
- `POST /interview/upload` (multipart: `video`, optional `audio`)
- `GET /interview/{id}`
- `GET /admin/users` (ADMIN only)
- `DELETE /admin/users/{id}` (ADMIN only)
- `GET /admin/interviews` (ADMIN only)
- `GET /admin/settings/email-verification` (ADMIN only)
- `PUT /admin/settings/email-verification` (ADMIN only)

## Quick Start

### 1) Backend
1. `cd backend`
2. Create MySQL database:
	 - `CREATE DATABASE placement_portal;`
3. Export environment variables from `.env.example`
4. Run: `mvn spring-boot:run`

### 2) AI Service
1. `cd ai-service`
2. `python -m venv .venv`
3. `.venv\Scripts\activate`
4. `pip install -r requirements.txt`
5. `uvicorn main:app --reload --port 8001`

### 3) Frontend
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` values into local environment
4. `npm run dev`

## Default Ports
- Backend: `8080`
- AI Service: `8001`
- Frontend: `5173`

## Notes

- Backend stores uploaded videos under `backend/uploads` and serves them via `/uploads/*`.
- Signup returns a verification message and, if email delivery is unavailable, a fallback verification code for local testing.
- Admin can enable or disable email verification globally from the admin dashboard.
- AI service uses Whisper and MediaPipe when available and falls back gracefully if unavailable.
