// User table er sathe kotha bole। Password hash alada rakhi, kabhu frontend e pathai na।
import { db } from '../config/db.js';

const PUBLIC = 'id, name, email, role, status';

export function findUserByEmail(email) {
  return db
    .prepare('SELECT id, name, email, password_hash AS passwordHash, role, status FROM users WHERE LOWER(email) = LOWER(?)')
    .get(email);
}

export function findUserById(id) {
  return db.prepare(`SELECT ${PUBLIC} FROM users WHERE id = ?`).get(id);
}

export function listUsers() {
  return db.prepare(`SELECT ${PUBLIC} FROM users ORDER BY id`).all();
}

export function emailExists(email, excludeId = null) {
  const row = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)').get(email);
  return !!row && row.id !== excludeId;
}

export function createUser(u) {
  db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(u.id, u.name, u.email, u.passwordHash, u.role, u.status, u.createdAt || null);
  return findUserById(u.id);
}

export function updateUser(id, fields) {
  const cur = findUserById(id);
  if (!cur) return null;
  const n = { ...cur, ...fields };
  db.prepare('UPDATE users SET name = ?, email = ?, role = ?, status = ? WHERE id = ?').run(
    n.name,
    n.email,
    n.role,
    n.status,
    id
  );
  // Password alada handle kori — শুধু দিলে তবেই বদলাই
  if (fields.passwordHash) {
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(fields.passwordHash, id);
  }
  return findUserById(id);
}

export function deleteUser(id) {
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
}
