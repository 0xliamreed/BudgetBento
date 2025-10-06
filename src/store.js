import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { dirname } from 'path';

const DB_PATH = './data/bento.json';

function ensureFile() {
  const dir = dirname(DB_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  if (!existsSync(DB_PATH)) writeFileSync(DB_PATH, JSON.stringify({ expenses: [], envelopes: {} }, null, 2));
}

export function load() {
  ensureFile();
  return JSON.parse(readFileSync(DB_PATH, 'utf8'));
}

export function save(db) {
  writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

