**Project Overview**
- **Type**: Monorepo with two independent Node.js projects: `blood-donation-backend` (Express + Postgres) and `blood-donation-frontend` (Create React App).
- **Purpose**: Backend exposes simple REST endpoints for donors, blood requests and matching; frontend calls those endpoints via `src/services/api.js`.

**Where to look first**
- **Backend entry**: `blood-donation-backend/server.js` — mounts routers from `routes/` and listens on port `5000`.
- **DB config**: `blood-donation-backend/db.js` — uses `pg.Pool` with hard-coded credentials (local Postgres expected).
- **Backend routes**: `blood-donation-backend/routes/*.js` — examples:
  - `POST /api/donors/register` implemented in `donorRoutes.js`
  - `GET /api/donors` returns all donors
  - `POST /api/requests/create` and `GET /api/requests` in `requestRoutes.js`
  - `GET /api/match?blood_group=O%2B&location=City` in `matchRoutes.js`
- **Frontend API layer**: `blood-donation-frontend/src/services/api.js` — single place to change base URL or adapt request shapes.

**How to run locally**
- Start backend (from repository root or directly in the backend folder):
  ```powershell
  cd .\blood-donation-backend\
  npm install
  npm run dev
  ```
- Start frontend (in a separate terminal):
  ```powershell
  cd .\blood-donation-frontend\
  npm install
  npm start
  ```
- Note: Backend listens on `5000`, frontend (React dev server) on `3000`. The frontend `api.js` points to `http://localhost:5000/api`.

**Common patterns & conventions**
- Backend uses CommonJS modules (see `package.json` `type: commonjs`). Use `require`/`module.exports`.
- Route files return an Express `router` and are mounted in `server.js` under `/api/*`.
- SQL uses parameterized queries with `$1, $2, ...` passed to `pool.query(query, values)` — follow this pattern to avoid injection.
- Error handling is simple: catch and return `500` with an `{ error: ... }` body. Keep responses JSON-shaped as existing handlers do.

**API examples (useful when editing tests or frontend calls)**
- Register donor (backend expects body fields):
  ```json
  POST /api/donors/register
  { "name": "Alice", "blood_group": "O+", "location": "City", "last_donation": "2025-10-01" }
  ```
- Match donors by query params:
  ```text
  GET /api/match?blood_group=O%2B&location=City
  ```

**Developer workflows & debugging tips**
- If `npm run dev` fails with ENOENT, you are likely in the repo root — change into the package folder that contains `package.json`.
- Backend uses `nodemon` for hot reloads (`npm run dev`). If changes don't appear, restart nodemon or use `rs` in nodemon console.
- Database: `db.js` currently expects a local Postgres DB named `blood_donation` with user `postgres` and password `123`. If you can't run Postgres locally, either:
  - Create the DB and user locally, or
  - Update `db.js` to read credentials from environment variables (`process.env`) and add a `.env.example`.
- To change API base URL for all frontend calls, update `blood-donation-frontend/src/services/api.js`.

**When adding features**
- Add new route files in `blood-donation-backend/routes/`, export `router`, and mount in `server.js`.
- Keep DB queries parameterized and return the created/updated row with `RETURNING *` where appropriate (existing pattern).
- For frontend, keep network logic inside `src/services/api.js` rather than scattering `axios` calls across components.

**Files to reference when making changes**
- `blood-donation-backend/server.js` — routing and startup
- `blood-donation-backend/db.js` — DB connection pattern
- `blood-donation-backend/routes/*.js` — route implementations and response shapes
- `blood-donation-frontend/src/services/api.js` — central HTTP client
- `blood-donation-frontend/src/pages/` — React pages that consume the API

If anything in these notes is unclear or you'd like me to merge environment-variable support, add a root `dev` script, or scaffold `.env.example`, tell me which and I will update the repo accordingly.
