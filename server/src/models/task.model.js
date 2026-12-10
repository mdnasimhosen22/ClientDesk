// Task table এর query।
import { db } from '../config/db.js';

const FIELDS =
  'id, client_id AS clientId, title, assignee_id AS assigneeId, due_date AS dueDate, status, priority';

export function listTasks() {
  return db.prepare(`SELECT ${FIELDS} FROM tasks`).all();
}

export function listByClient(clientId) {
  return db.prepare(`SELECT ${FIELDS} FROM tasks WHERE client_id = ?`).all(clientId);
}

export function getTask(id) {
  return db.prepare(`SELECT ${FIELDS} FROM tasks WHERE id = ?`).get(id);
}

export function createTask(t) {
  db.prepare(
    'INSERT INTO tasks (id, client_id, title, assignee_id, due_date, status, priority) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(t.id, t.clientId, t.title, t.assigneeId ?? null, t.dueDate ?? null, t.status, t.priority);
  return getTask(t.id);
}

export function updateTask(id, fields) {
  const cur = getTask(id);
  if (!cur) return null;
  const n = { ...cur, ...fields };
  db.prepare('UPDATE tasks SET client_id = ?, title = ?, assignee_id = ?, due_date = ?, status = ?, priority = ? WHERE id = ?').run(
    n.clientId,
    n.title,
    n.assigneeId ?? null,
    n.dueDate ?? null,
    n.status,
    n.priority,
    id
  );
  return getTask(id);
}

export function toggleTask(id) {
  const t = getTask(id);
  if (!t) return null;
  const next = t.status === 'Done' ? 'Pending' : 'Done';
  db.prepare('UPDATE tasks SET status = ? WHERE id = ?').run(next, id);
  return getTask(id);
}

export function deleteTask(id) {
  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
}
