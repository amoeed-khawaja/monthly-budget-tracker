export type RecordType = 'expense' | 'credit';

export interface Record {
  id: string;
  title: string;
  amount: number;
  /** ISO 8601 date string */
  date: string;
  type: RecordType;
  notes?: string;
}

export interface UserSession {
  username: string;
  /** ISO 8601 timestamp when the session was created */
  loggedInAt: string;
}

/** Alias for report utilities */
export type BudgetRecord = Record;
