import { DB } from '../types'

const KEY = "candidate-eval-db-v2";

export const defaultDB = (): DB => ({
  organizations: [],
  jobs: [],
  candidates: []
});

export function loadDB(): DB {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const db = defaultDB();
    localStorage.setItem(KEY, JSON.stringify(db));
    return db;
  }
  try {
    return JSON.parse(raw) as DB;
  } catch {
    const db = defaultDB();
    localStorage.setItem(KEY, JSON.stringify(db));
    return db;
  }
}

export function saveDB(db: DB) {
  localStorage.setItem(KEY, JSON.stringify(db));
}
