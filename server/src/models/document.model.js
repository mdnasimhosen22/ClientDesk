// Document table এর query। File এর আসল কনটেন্ট uploads/ ফোল্ডারে থাকে,
// এখানে শুধু metadata (name, size, kake upload korlo) রাখি।
import { db } from '../config/db.js';

const FIELDS = 'id, client_id AS clientId, name, size, uploaded_by AS uploadedBy, uploaded_at AS uploadedAt';

export function listByClient(clientId) {
  return db.prepare(`SELECT ${FIELDS} FROM documents WHERE client_id = ?`).all(clientId);
}

export function getDocument(id) {
  return db.prepare(`SELECT ${FIELDS} FROM documents WHERE id = ?`).get(id);
}

export function createDocument(d) {
  db.prepare(
    'INSERT INTO documents (id, client_id, name, size, uploaded_by, uploaded_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(d.id, d.clientId, d.name, d.size, d.uploadedBy, d.uploadedAt || null);
  return getDocument(d.id);
}

export function deleteDocument(id) {
  db.prepare('DELETE FROM documents WHERE id = ?').run(id);
}
