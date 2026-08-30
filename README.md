# Backend Development Tasks — Submission (Tasks 1, 2, 3)

## Task 1 — Web Request Inspector & Raw HTTP Server
Folder: `task1-raw-http/`
No dependencies, no build step — built only with Node's built-in `http` module.

```
cd task1-raw-http
node server.js
```

Test in Postman or curl:
- `GET http://localhost:3000/` → 200, welcome JSON
- `GET http://localhost:3000/api/users` → 200, user list
- `GET http://localhost:3000/api/health` → 200, uptime/platform/timestamp (bonus)
- Anything else → 404 JSON

## Task 2 — Fault-Tolerant Async Data Engine
Folder: `task2-async-engine/`
Strict TypeScript (`noImplicitAny`, `strictNullChecks`), queries 3 public
JSONPlaceholder endpoints in parallel with `Promise.allSettled`, maps raw
JSON into typed domain interfaces (no `any`), and isolates per-endpoint
failures so one bad request never halts the others.

```
cd task2-async-engine
npm install
npm run build
npm start
```

Or for quick iteration without a build step: `npm run dev`.
`UV_THREADPOOL_SIZE=8` is set and logged before the run (bonus requirement).

## Task 3 — Observability & Modular Express API Architecture
Folder: `task3-express-api/`
Express + TypeScript, split into Routes / Controllers / Services. Includes
a global observability middleware (logs ISO timestamp, method, path,
execution time for every request) and the bonus `requireAPIKey` middleware
(checks `x-api-key` header, 401s writes without it).

```
cd task3-express-api
npm install
npm run build
npm start
```

Test with Postman:
- `GET http://localhost:4000/api/users` → 200, list (no key needed)
- `GET http://localhost:4000/api/users/1` → 200, single user
- `POST http://localhost:4000/api/users` with header `x-api-key: dev-secret-key`
  and JSON body `{ "name": "...", "email": "..." }` → 201
- Same `POST` without the header → 401
- `PUT` / `DELETE` `http://localhost:4000/api/users/:id` (with the key) → 200 / 204
- Watch the terminal for the observability log line on every request.

All three were built and verified to run, typecheck (strict mode), and
respond correctly on all documented status codes before submission.
