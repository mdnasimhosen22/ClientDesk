// Organization table এর query গুলো।
import { db } from '../config/db.js';

const FIELDS = 'id, name, industry, city, address, website, phone, email, created_at AS createdAt';

export function listOrganizations() {
  return db.prepare(`SELECT ${FIELDS} FROM organizations`).all();
}

export function getOrganization(id) {
  return db.prepare(`SELECT ${FIELDS} FROM organizations WHERE id = ?`).get(id);
}

export function createOrganization(o) {
  db.prepare(
    'INSERT INTO organizations (id, name, industry, city, address, website, phone, email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(o.id, o.name, o.industry ?? null, o.city ?? null, o.address ?? null, o.website ?? null, o.phone ?? null, o.email ?? null, o.createdAt ?? null);
  return getOrganization(o.id);
}

export function updateOrganization(id, fields) {
  const cur = getOrganization(id);
  if (!cur) return null;
  const n = { ...cur, ...fields };
  db.prepare(
    'UPDATE organizations SET name = ?, industry = ?, city = ?, address = ?, website = ?, phone = ?, email = ? WHERE id = ?'
  ).run(n.name, n.industry ?? null, n.city ?? null, n.address ?? null, n.website ?? null, n.phone ?? null, n.email ?? null, id);
  return getOrganization(id);
}

export function deleteOrganization(id) {
  db.prepare('DELETE FROM organizations WHERE id = ?').run(id);
}
