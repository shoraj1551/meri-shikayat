# Meri Shikayat

Citizen grievance redressal platform for submitting, tracking, and resolving municipal complaints with role-based admin workflows, real-time updates, offline-capable PWA support, and optional ML auto-categorization.

## Architecture

| Directory | Description |
| :--- | :--- |
| `client/` | Vite 5 SPA with lazy-loaded routes, route-scoped CSS, Leaflet maps, Chart.js, Socket.IO, and PWA service worker (`manifest.json`, `service-worker.js`, `offline.html`). |
| `server/` | Express 4 API (`node src/index.js`), MongoDB (Mongoose 8), Socket.IO (optional Redis adapter), Winston structured logging, Helmet, rate limiting, Joi validation, and opt-in Sentry v10 error tracking. |
| `ml-services/` | Optional FastAPI microservice for complaint categorization, sentiment, and image analysis (`complaints.csv` balanced across 9 categories). |
| `shared/` | Canonical category taxonomy (`complaint-categories.json`) shared by API and ML training. |
| `scripts/` | Toolchain check, isolated API test runners, container verification, and client build verification. |

## Prerequisites

- **Node.js:** `24.19.0` (see `.node-version`)
- **npm:** `11.11.0`
- **Database:** MongoDB 8.0
- **Optional:** Redis 7 (recommended in production for distributed rate limiting and horizontal Socket.IO scaling), Docker Desktop, Python 3.10+ (for `ml-services/`)

## Local Setup

```bash
npm ci
cp server/.env.example server/.env
# Configure MONGODB_URI, JWT_SECRET (64+ chars), and optional EMAIL_*, VAPID_*, REDIS_URL
```

Run client and API in separate terminals:

```bash
npm run dev --workspace server   # http://localhost:5000
npm run dev --workspace client   # http://localhost:3000 (proxies /api and /socket.io)
```

Or run the local stack with Docker Compose:

```bash
JWT_SECRET=<64-plus-char-random-secret> docker compose up --build
```

## Verification Commands

```bash
npm run test:tooling             # Toolchain, CI, pilot, and secret-hygiene checks
npm test --workspace client      # Client contract & security tests
npm run test:bootstrap           # Server bootstrap, env, model-index, controller & observability tests
npm run test:api                 # Server unit tests
npm run lint --workspace server  # ESLint
npm run build-client             # Vite production build + precache & build verification
npm run test:api:integration     # Real MongoDB + Redis integration tests
```

## Beta Restrictions

During beta, these endpoints deliberately return `403 BETA_FEATURE_DISABLED` (see `server/src/middleware/betaRestrictions.js`):

- `POST /api/v1/auth/register/super-admin` (use `server/src/scripts/privilegedAccess.js` for operator provisioning)
- `/api/v1/complaints/guest`
- `/api/v1/complaints/:complaintId/claim`

## Deployment

- **Frontend (Vercel):** Deployed via `vercel.json` (`vercel.dev.json` / `vercel.uat.json` for pilot targets) building `client/dist` with `npm run build-client`.
- **Backend (Render):** Defined in `render.yaml` using `server/Dockerfile`, health check `/api/v1/health/ready`, and a persistent disk at `/var/data/uploads`.
- **Environment variables:** See [server/.env.production.template](server/.env.production.template). Required in `NODE_ENV=production`: `MONGODB_URI`, `JWT_SECRET` (64+ chars), `EMAIL_USER`, `EMAIL_PASSWORD`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`. Optional: `REDIS_URL`, `FAST2SMS_API_KEY`, `SENTRY_DSN`, `ML_SERVICE_ENABLED` / `ML_SERVICE_URL`.
- **Seeding:** Run `npm run seed --workspace server` or `node server/src/scripts/seedCategories.js` to populate the canonical taxonomy.

## Branching Workflow

`dev` (active development) → `uat` (acceptance testing) → `main` (production)
