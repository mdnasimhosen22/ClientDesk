# ClientDesk — Frontend (React)

## Chalanor niyom
```bash
cd client
npm install
npm run dev        # http://localhost:5173
```

## Demo account
| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@clientdesk.com     | admin123   |
| Manager | manager@clientdesk.com   | manager123 |
| Staff   | staff@clientdesk.com     | staff123   |

## Ekhon data kothay thake?
Backend toiri hoyni, tai `src/api/mockDb.js` browser er localStorage e demo data rakhe.
Data reset korte browser er DevTools > Application > Local Storage theke `cms_db_v1` muche dao.

## Backend jora dewar niyom
1. `.env` file banao (`.env.example` dekho) ar `VITE_API_URL` dao.
2. `src/api/*.api.js` file gulor bhitore mockDb er jaygay `src/api/axios.js` er `api` diye call koro.
   Udaharon: `listClients()` e `const { data } = await api.get('/clients'); return data;`
3. Page o component kichu bodlate hobe na, karon shob page ei api function gulo diye kaj kore.

## Role o permission
Rules `src/utils/permissions.js` e. Backend e-o same rule enforce korte hobe.

## Folder
- `api/` backend er sathe kotha bolar function
- `components/` common UI, layout, form
- `pages/` ek ekta screen
- `routes/` URL o login guard
- `context/` login o toast state
