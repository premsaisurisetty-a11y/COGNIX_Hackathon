# COGNIX '27 — Hackathon Portal Backend API (MongoDB)

Node.js + Express + TypeScript + **MongoDB** CMS, Admin Dashboard, and Live Public Portal powering **COGNIX '27 (ACM KLH Student Chapter, Bachupally)**, the hackathon of ACM Mahotsav 2027.

## Features
- **Live Public Portal (`/`) & Admin CMS Dashboard (`/admin`)** styled strictly to the **ACM KLH Visual Identity & Colour Reference (2026–27)**.
- **MongoDB / MongoDB Atlas Storage**: Uses the official `mongodb` Node driver with automatic index creation, auto-increment integer IDs (`counters` collection), and idempotent default seeding on startup.
- **Persistent Screenshot Storage in MongoDB**: Uploaded showcase screenshots (`POST /api/admin/uploads/screenshot`) are stored in the `uploaded_files` collection (`Binary`) and served at `GET /uploads/:filename` — zero local disk dependency, fully compatible with Vercel Serverless.
- **Pre-Release Embargo / Gating**:
  - Public `/api/problems` masks unpublished track names and statement content until `problemsReleased` is toggled ON.
  - Public `/api/results` masks winners and showcase details until `resultsPublished` is toggled ON.
- **Admin Auth**: Bearer JWT (`scrypt` salted password hashing + login rate limiting). Accepts `Admin` or `admin@acmklh.org`.

## Deploying to Vercel + MongoDB Atlas
1. Create a free M0 cluster at **https://cloud.mongodb.com** (MongoDB Atlas):
   - Create a database user & password.
   - Under **Network Access**, add IP `0.0.0.0/0` (required so Vercel serverless IPs can connect).
   - Click **Connect → Drivers → Node.js** and copy your `mongodb+srv://...` connection string.
2. In **Vercel → Project Settings → Environment Variables**, add:
   - `MONGODB_URI` = `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/cognix_db?retryWrites=true&w=majority`
   - `MONGODB_DB_NAME` = `cognix_db`
   - `JWT_SECRET` = *(long random secret string)*
   - `ADMIN_NAME` = *(your organizer username)*
   - `ADMIN_EMAIL` = *(your organizer email)*
   - `ADMIN_PASSWORD` = *(strong private password)*
   - `NODE_ENV` = `production`
3. Set **Root Directory** to `backend` and **Redeploy**.

## Local Quick Start
```bash
cd backend
docker compose up -d   # Optional: starts local MongoDB 7 on 127.0.0.1:27017
npm install
npm run dev
```

## Scripts
- `npm run dev` — Start dev server with hot reload (`tsx watch`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server
- `npm run apply-plan` — Show how the COGNIX ’27 plan (`src/db/eventPlan.ts`) would change an existing database; add `-- --yes` to apply it (replaces schedule, brief sections and FAQs, updates event settings)
- `npm run seed` — Initialize MongoDB indexes, seed defaults, and sync admin credentials from `.env`
- `npm test` — Run Vitest + Supertest integration suite
- `npm run typecheck` — TypeScript strict type check

## COGNIX ’27 timeline (ACM Mahotsav 2027)
| Date | What happens |
| --- | --- |
| 19 – 30 Dec 2026 | Registrations open for the hackathon, esports and cultural events |
| 5 Jan 2027 | Hackathon Kickstarter shared on the ACM Mahotsav WhatsApp group |
| 6 Jan 2027, 6:00 PM | Problem statements released (toggle **problemsReleased** in `/admin`) |
| 7 Jan 2027 | Hackathon: 8:30 AM – 12:30 PM build, 12:30 – 1:30 PM lunch, 1:30 – 3:30 PM evaluation, winners in the evening |
| 8 Jan 2027 | Esports (BGMI, CODM) and cultural events — not part of this portal |

Edit `src/db/eventPlan.ts` to change the defaults, then run `npm run apply-plan -- --yes` to push them to the live database.

## Organizer CMS
Access the organizer portal directly at `/admin` using the credentials configured in your environment variables (password can be rotated anytime under **Account**).
