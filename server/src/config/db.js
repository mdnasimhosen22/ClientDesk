import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './env.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
// server/src/config -> server (root)
const serverRoot = resolve(__dirname, '../..');

const dbPath = resolve(serverRoot, env.dbFile);
mkdirSync(dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON;');

export function applySchema() {
  const schema = readFileSync(resolve(serverRoot, 'migrations/001_init.sql'), 'utf8');
  db.exec(schema);
}

export function count(table) {
  return db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get().c;
}

export function getDbPath() {
  return dbPath;
}
