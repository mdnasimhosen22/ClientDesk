# Client Management System (ClientDesk)

Frontend: React + Vite (`client/`)
Backend: Node.js + Express + SQLite (`server/`)

## Chalate chaile

### 1. Backend (server)
```bash
cd server
npm install
npm start          # http://localhost:5000
```
SQLite alada install lagbe na (Node built-in `node:sqlite`). Prothom bar chalale database + demo data automatic bane.

### 2. Frontend (client)
```bash
cd client
npm install
npm run dev        # http://localhost:5173
```

Frontend backend er sathe `http://localhost:5000/api` te kotha bole (default). Alada URL chaile `client/.env` e `VITE_API_URL` dao.

## Demo account
| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@clientdesk.com     | admin123   |
| Manager | manager@clientdesk.com   | manager123 |
| Staff   | staff@clientdesk.com     | staff123   |

## Tech stack
- **Frontend:** React, Vite, React Router, Recharts, Axios
- **Backend:** Node.js, Express, SQLite (node:sqlite), JWT (jsonwebtoken), bcryptjs, multer

## Docs
- `docs/` — requirements, database design, api list
- `server/README.md` — backend run + API list
- `client/README.md` — frontend details
