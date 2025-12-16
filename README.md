# Family Microservice

Simple TypeScript Express microservice with stubbed DB calls. Provides REST endpoints for authentication and family data.

Quick start (Windows PowerShell):

1. Install dependencies

```powershell
cd c:\jsPlayground\server
npm install
```

2. Run in dev mode

```powershell
npm run dev
```

API endpoints

- POST /login  { username, password } -> { token, user }
- POST /logout  Authorization: Bearer <token> or { token } -> { ok: true }
- GET /family/:id  Authorization: Bearer <token> -> { family }
- POST /family  Authorization: Bearer <token> { name, members } -> { family }

The DB calls are stubbed and use an in-memory store. This is intended for local development/demo only.
