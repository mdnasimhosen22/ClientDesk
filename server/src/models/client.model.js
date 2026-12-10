// Client table এর query। Column গুলো snake_case, কিন্তু frontend camelCase চায় —
// তাই SELECT এ AS দিয়ে camelCase name দিয়ে দিই।
import { db } from '../config/db.js';

const FIELDS =
  'id, org_id AS orgId, name, email, phone, designation, status, owner_id AS ownerId, created_at AS createdAt';

export function listClients() {
  return db.prepare(`SELECT ${FIELDS} FROM clients`).all();
}

export function getClient(id) {
  return db.prepare(`SELECT ${FIELDS} FROM clients WHERE id = ?`).get(id);
}

export function createClient(c) {
  db.prepare(
    'INSERT INTO clients (id, org_id, name, email, phone, designation, status, owner_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(c.id, c.orgId, c.name, c.email ?? null, c.phone ?? null, c.designation ?? null, c.status, c.ownerId ?? null, c.createdAt ?? null);
  return getClient(c.id);
}

export function updateClient(id, fields) {
  const cur = getClient(id);
  if (!cur) return null;
  const n = { ...cur, ...fields };
  db.prepare(
    'UPDATE clients SET org_id = ?, name = ?, email = ?, phone = ?, designation = ?, status = ?, owner_id = ? WHERE id = ?'
  ).run(n.orgId, n.name, n.email ?? null, n.phone ?? null, n.designation ?? null, n.status, n.ownerId ?? null, id);
  return getClient(id);
}

export function deleteClient(id) {
  db.prepare('DELETE FROM clients WHERE id = ?').run(id);
}
