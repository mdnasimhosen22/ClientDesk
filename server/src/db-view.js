// Database e ki ki data ache seta terminal e dekhar jonno:
//   npm run db:view
import { db, applySchema } from './config/db.js';

applySchema();

const tables = ['users', 'organizations', 'clients', 'interactions', 'tasks', 'documents'];

for (const table of tables) {
  const rows = db.prepare(`SELECT * FROM ${table}`).all();
  console.log(`\n========== ${table.toUpperCase()}  (${rows.length} row) ==========`);
  for (const row of rows) {
    // password_hash ar sathe baki sob field print kori (hash e, plain text na)
    console.log(JSON.stringify(row));
  }
}
