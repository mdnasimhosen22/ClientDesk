# ClientDesk — Backend (Node.js + Express + SQLite)

Client management system er API. Frontend (React) ei API te kotha bole.

## Chalanor niyom
```bash
cd server
npm install          # shudhu prothom bar
npm start            # http://localhost:5000
```

> **SQLite alada install korte hobe na** — Node 22+ er built-in `node:sqlite` module use kora hoy.
> Prothom bar chalale database file `data/clientdesk.db` automatic bane, ar demo data diye bhore dey (mockDb er same data).

## Env setup (optional)
`.env.example` copy kore `.env` banao ar secret change koro. Na thakleo default value te cholbe.

## Demo account
| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@clientdesk.com     | admin123   |
| Manager | manager@clientdesk.com   | manager123 |
| Staff   | staff@clientdesk.com     | staff123   |

## API list
Base URL: `http://localhost:5000/api`

- `POST /auth/login` → `{ token, user }`
- `GET  /auth/me` → current user
- `POST /auth/logout`
- `GET/POST /users`, `PUT/DELETE /users/:id` (admin only)
- `GET/POST /organizations`, `GET/PUT/DELETE /organizations/:id`
- `GET/POST /clients`, `GET/PUT/DELETE /clients/:id`
- `GET/POST /tasks`, `PUT /tasks/:id`, `PATCH /tasks/:id/toggle`, `DELETE /tasks/:id`
- `POST /interactions`, `DELETE /interactions/:id`, `PATCH /interactions/:id/complete`, `PATCH /interactions/:id/reopen`
- `POST /documents` (multipart), `DELETE /documents/:id`
- `GET /dashboard`

## Database reset
```bash
rm data/clientdesk.db    # tarpor abar npm start — fresh demo data asbe
```

## Folder structure
- `config/` env + database connection + seed
- `models/` SQL query (data access)
- `services/` business logic (permission, data shaping)
- `controllers/` request/response handle
- `routes/` URL + middleware mapping
- `middleware/` auth, permission, upload, error
- `validators/` input validation
- `migrations/` SQL schema
