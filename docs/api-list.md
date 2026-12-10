# API Reference — ClientDesk

Base URL: `http://localhost:5000/api`

Auth: JWT Bearer token (`Authorization: Bearer <token>`). All routes except
`/auth/login` require authentication.

## Auth
| Method | Path           | Auth | Description                          |
|--------|----------------|------|--------------------------------------|
| POST   | /auth/login    | –    | `{ email, password }` → `{ token, user }` |
| GET    | /auth/me       | ✓    | Current user                          |
| POST   | /auth/logout   | ✓    | Acknowledge logout                    |

## Users (admin only)
| Method | Path          | Auth | Description                    |
|--------|---------------|------|--------------------------------|
| GET    | /users        | ✓    | List users (with clientCount, openTasks) |
| POST   | /users        | ✓    | Create user                    |
| PUT    | /users/:id    | ✓    | Update user                    |
| DELETE | /users/:id    | ✓    | Delete user                    |

## Organizations
| Method | Path                   | Auth | Permission | Description        |
|--------|------------------------|------|------------|--------------------|
| GET    | /organizations         | ✓    | –          | List (with clientCount) |
| GET    | /organizations/:id     | ✓    | –          | Detail (with clients) |
| POST   | /organizations         | ✓    | org:create | Create             |
| PUT    | /organizations/:id     | ✓    | org:edit   | Update             |
| DELETE | /organizations/:id     | ✓    | org:delete | Delete             |

## Clients
| Method | Path              | Auth | Permission    | Description                  |
|--------|-------------------|------|---------------|------------------------------|
| GET    | /clients          | ✓    | –             | List (orgName, ownerName, lastContact, nextFollowUp) |
| GET    | /clients/:id      | ✓    | –             | Detail (org, interactions, tasks, documents) |
| POST   | /clients          | ✓    | client:create | Create                       |
| PUT    | /clients/:id      | ✓    | client:edit   | Update                       |
| DELETE | /clients/:id      | ✓    | client:delete | Delete (cascade)             |

## Tasks
| Method | Path               | Auth | Permission    | Description             |
|--------|--------------------|------|---------------|-------------------------|
| GET    | /tasks             | ✓    | –             | List (clientName, orgName, assigneeName) |
| POST   | /tasks             | ✓    | task:create   | Create                  |
| PUT    | /tasks/:id         | ✓    | assignee/manager | Update               |
| PATCH  | /tasks/:id/toggle  | ✓    | assignee/manager | Toggle done/pending |
| DELETE | /tasks/:id         | ✓    | task:delete   | Delete                  |

## Interactions
| Method | Path                       | Auth | Permission           | Description           |
|--------|----------------------------|------|----------------------|-----------------------|
| POST   | /interactions              | ✓    | interaction:create   | Create                |
| DELETE | /interactions/:id          | ✓    | interaction:delete   | Delete                |
| PATCH  | /interactions/:id/complete | ✓    | –                    | Mark follow-up done   |
| PATCH  | /interactions/:id/reopen   | ✓    | –                    | Undo follow-up done   |

## Documents
| Method | Path             | Auth | Permission      | Description                        |
|--------|------------------|------|-----------------|------------------------------------|
| POST   | /documents       | ✓    | document:upload | Multipart: `clientId` + `file`     |
| DELETE | /documents/:id   | ✓    | document:delete | Delete                             |

## Dashboard
| Method | Path        | Auth | Description                                   |
|--------|-------------|------|-----------------------------------------------|
| GET    | /dashboard  | ✓    | counts, followUps, weekly, recent, myTasks     |

## Errors
All errors return JSON: `{ "message": "..." }` with appropriate HTTP status
(400 validation, 401 unauthenticated, 403 forbidden, 404 not found, 500 server).
