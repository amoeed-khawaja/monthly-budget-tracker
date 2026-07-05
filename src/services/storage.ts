import type { Record, UserSession } from '../types';

const RECORDS_KEY = 'daddy-budget:records';
const SESSION_KEY = 'daddy-budget:session';

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- Records ---

export function getRecords(): Record[] {
  return readJson<Record[]>(RECORDS_KEY) ?? [];
}

export function saveRecords(records: Record[]): void {
  writeJson(RECORDS_KEY, records);
}

export function addRecord(record: Record): void {
  saveRecords([...getRecords(), record]);
}

/** Alias used by add-record form. */
export function saveRecord(record: Record): void {
  addRecord(record);
}

export function updateRecord(record: Record): void {
  const records = getRecords();
  const index = records.findIndex((r) => r.id === record.id);
  if (index === -1) return;
  records[index] = record;
  saveRecords(records);
}

export function deleteRecord(id: string): void {
  saveRecords(getRecords().filter((r) => r.id !== id));
}

export function getRecordById(id: string): Record | undefined {
  return getRecords().find((r) => r.id === id);
}

// --- Session ---

export function getSession(): UserSession | null {
  return readJson<UserSession>(SESSION_KEY);
}

export function saveSession(session: UserSession): void {
  writeJson(SESSION_KEY, session);
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
