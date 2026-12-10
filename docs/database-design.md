# Database Design — ClientDesk

Database: SQLite (via Node.js built-in `node:sqlite`).

All primary keys are string IDs (e.g. `u1`, `c_ab12cd34`). Dates are stored as
`YYYY-MM-DD` text strings.

## Tables

### users
| Column        | Type    | Notes                    |
|---------------|---------|--------------------------|
| id            | TEXT PK |                          |
| name          | TEXT    | not null                 |
| email         | TEXT    | unique                   |
| password_hash | TEXT    | bcrypt                   |
| role          | TEXT    | admin / manager / staff  |
| status        | TEXT    | Active / Inactive        |
| created_at    | TEXT    | date string              |

### organizations
| Column     | Type    | Notes |
|------------|---------|-------|
| id         | TEXT PK |       |
| name       | TEXT    |       |
| industry   | TEXT    |       |
| city       | TEXT    |       |
| address    | TEXT    |       |
| website    | TEXT    |       |
| phone      | TEXT    |       |
| email      | TEXT    |       |
| created_at | TEXT    |       |

### clients
| Column      | Type    | Notes                          |
|-------------|---------|--------------------------------|
| id          | TEXT PK |                                |
| org_id      | TEXT FK | → organizations.id             |
| name        | TEXT    |                                |
| email       | TEXT    |                                |
| phone       | TEXT    |                                |
| designation | TEXT    |                                |
| status      | TEXT    | Active / Potential / Inactive  |
| owner_id    | TEXT FK | → users.id                     |
| created_at  | TEXT    |                                |

### interactions
| Column         | Type    | Notes                          |
|----------------|---------|--------------------------------|
| id             | TEXT PK |                                |
| client_id      | TEXT FK | → clients.id (ON DELETE CASCADE) |
| type           | TEXT    | Call / Meeting / Email / Note  |
| summary        | TEXT    |                                |
| date           | TEXT    |                                |
| follow_up_date | TEXT    | nullable                       |
| follow_up_done | INTEGER | 0 / 1                          |
| user_id        | TEXT FK | → users.id                     |

### tasks
| Column      | Type    | Notes                          |
|-------------|---------|--------------------------------|
| id          | TEXT PK |                                |
| client_id   | TEXT FK | → clients.id (ON DELETE CASCADE) |
| title       | TEXT    |                                |
| assignee_id | TEXT FK | → users.id                     |
| due_date    | TEXT    |                                |
| status      | TEXT    | Pending / Done                 |
| priority    | TEXT    | Low / Medium / High            |

### documents
| Column      | Type    | Notes                          |
|-------------|---------|--------------------------------|
| id          | TEXT PK |                                |
| client_id   | TEXT FK | → clients.id (ON DELETE CASCADE) |
| name        | TEXT    | original filename              |
| size        | INTEGER | bytes                          |
| uploaded_by | TEXT FK | → users.id                     |
| uploaded_at | TEXT    | date string                    |

## Relationships
- organization 1 ── * client
- user 1 ── * client (owner)
- user 1 ── * interaction
- user 1 ── * task (assignee)
- user 1 ── * document (uploader)
- client 1 ── * interaction / task / document
