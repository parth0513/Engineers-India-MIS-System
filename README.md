# Engineers India MIS System

Full-stack MIS system scaffold:
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)

## Folder structure
```
Engineers-India-MIS-System/
  client/                       # React frontend (Vite)
    src/
      components/               # Reusable UI components
      pages/                    # Page-level components
      services/                 # API clients / business logic
    index.html
    package.json
    vite.config.js
  server/                       # Express backend
    app.js
    server.js                  # Starts server + connects MongoDB
    config/db.js               # Mongoose connection
    controllers/              # Route handlers
    middleware/               # Error handling
    models/                   # Mongoose models
    routes/                   # Express routes
    package.json
  .env                           # Environment variables (do not commit)
  .env.example
  package.json                  # Root scripts (runs client+server concurrently)
```

## Installation steps (PowerShell)
1. Install root deps (for `concurrently`):
   - `npm install`
2. Install client deps:
   - `npm install --prefix client`
3. Install server deps:
   - `npm install --prefix server`

Prerequisites:
- Make sure MongoDB is running locally (or update `MONGODB_URI` in `.env`).
- `VITE_API_BASE_URL` should point to your backend (`http://localhost:5000/api` by default).

## Run commands
Start both frontend and backend concurrently:
- `npm run dev`

Server-only:
- `npm run start --prefix server`

Client-only:
- `npm run dev --prefix client`

## Verify
- Backend health endpoint: `GET http://localhost:5000/api/health`
- Frontend should show the health response on the home page.

