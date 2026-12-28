# Deployment Record

## Project Information
- **Project:** Campus Lost & Found System (`CampusLostFoundNode`)
- **Technology:** Node.js, Express.js, EJS, and MySQL
- **Deployment Status:** Live in production on Render + Aiven Cloud MySQL (`defaultdb`, SSL)
- **Live URL:** https://campuslostfoundnode.onrender.com
- **Branch / Commit:** `main` (`8dca06ab29329468b00591bcc124f3f5f1d5806d`)

## Deployment Preparation
- Configured the application to use a dynamic `PORT` environment variable (`10000` on Render).
- Added production database configuration using environment variables (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL`).
- Configured MySQL session storage for production (`express-mysql-session`).
- Enabled secure cookies and proxy trust in production.
- Added `.env.example` and kept `.gitignore` updated to exclude `.env` and uploaded files.
- Added the `/health` endpoint.

## Production & Smoke Testing Results
- Render build and startup succeeded (`Database connection established.`).
- `GET /health` returned `HTTP/1.1 200 OK` with JSON status.
- Unauthenticated `GET /dashboard` returned `HTTP/1.1 302 Found` redirecting to `/login`.
- Student registration/login/logout, lost & found item reporting, and admin status updates verified.

## Security Audit Notes
- No `.env` or production credentials committed to Git history.
- Production `DB_PASSWORD` and `SESSION_SECRET` are stored in Render Environment Variables (rotate any credentials shown in logs/screenshots after defense).
- Render build reported 2 npm audit advisories (1 moderate, 1 high); scheduled for follow-up remediation.

## Rollback
- In Render Dashboard -> `campuslostfoundnode` -> **Events / Deploys** -> select the previous healthy deploy -> **Rollback to this deploy**.