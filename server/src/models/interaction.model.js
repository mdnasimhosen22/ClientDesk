// Interaction (call/meeting/email/note) table এর query।
// follow_up_done DB তে 0/1 (integer), কিন্তু frontend true/false চায় — তাই shapeInteraction দিয়ে convert করি।
import { db } from '../config/db.js';

const FIELDS =
  'id, client_id AS clientId, type, summary, date, follow_up_date AS followUpDate, follow_up_done AS followUpDone, user_id AS userId';

export const shapeInteraction = (row) => (row ? { ...row, followUpDone: !!row.followUpDone } : row);

export function listInteractions() {
  return db.prepare(`SELECT ${FIELDS} FROM interactions`).all().map(shapeInteraction);
}

export function listByClient(clientId) {
  return db.prepare(`SELECT ${FIELDS} FROM interactions WHERE client_id = ?`).all(clientId).map(shapeInteraction);
}

export function getInteraction(id) {
  return shapeInteraction(db.prepare(`SELECT ${FIELDS} FROM interactions WHERE id = ?`).get(id));
}

export function createInteraction(i) {
  db.prepare(
    'INSERT INTO interactions (id, client_id, type, summary, date, follow_up_date, follow_up_done, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(i.id, i.clientId, i.type, i.summary, i.date ?? null, i.followUpDate ?? null, i.followUpDone ? 1 : 0, i.userId ?? null);
  return getInteraction(i.id);
}

export function setFollowUpDone(id, done) {
  db.prepare('UPDATE interactions SET follow_up_done = ? WHERE id = ?').run(done ? 1 : 0, id);
  return getInteraction(id);
}

export function deleteInteraction(id) {
  db.prepare('DELETE FROM interactions WHERE id = ?').run(id);
}
