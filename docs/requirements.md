# Requirements — ClientDesk

A simple client management system (CRM) for a small team.

## Overview
ClientDesk lets a team keep track of the companies they work with (organizations),
the people they talk to (clients), every conversation (interactions), the work they
owe (tasks), and important files (documents).

## Roles & permissions

| Action             | Admin | Manager | Staff |
|--------------------|:-----:|:-------:|:-----:|
| Manage users       |  ✓    |         |       |
| Create/edit org    |  ✓    |   ✓     |       |
| Delete org         |  ✓    |         |       |
| Create/edit client |  ✓    |   ✓     |       |
| Delete client      |  ✓    |         |       |
| Assign clients     |  ✓    |   ✓     |       |
| Log interactions   |  ✓    |   ✓     |   ✓   |
| Delete interactions|  ✓    |   ✓     |       |
| Create tasks       |  ✓    |   ✓     |   ✓   |
| Delete tasks       |  ✓    |   ✓     |       |
| Assign tasks       |  ✓    |   ✓     |       |
| Upload documents   |  ✓    |   ✓     |   ✓   |
| Delete documents   |  ✓    |   ✓     |       |

**Visibility rule:** Staff can only see clients they own (owner = themselves).
Admin and Manager see everything.

## Functional modules
- **Auth** — login/logout, JWT session.
- **Dashboard** — follow-ups (overdue/today/upcoming), client base counts,
  weekly interaction chart, recent activity, my open tasks.
- **Organizations** — list, search/filter, create, edit, delete, detail (with clients).
- **Clients** — list, detail (tabs: activity, tasks, documents), create, edit, delete.
- **Tasks** — list (open/overdue/done/all), create, edit, toggle done, delete.
- **Interactions** — log call/meeting/email/note, follow-up date, mark done/undo.
- **Documents** — upload file (metadata stored), delete.
- **Users** — admin only: create, edit, delete, role/status.

## Non-functional
- Dates stored as `YYYY-MM-DD` strings to avoid timezone issues.
- Passwords hashed with bcrypt.
- Authentication via JWT (Bearer token).
- Input validated on both frontend and backend.
