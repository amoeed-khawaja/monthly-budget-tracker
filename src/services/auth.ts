import type { UserSession } from '../types';
import { clearSession, getSession, saveSession } from './storage';

const VALID_USERNAME = 'shahid';
const VALID_PASSWORD = '123';

export function login(username: string, password: string): boolean {
  const normalized = username.trim().toLowerCase();
  if (normalized !== VALID_USERNAME || password !== VALID_PASSWORD) {
    return false;
  }

  const session: UserSession = {
    username: VALID_USERNAME,
    loggedInAt: new Date().toISOString(),
  };
  saveSession(session);
  return true;
}

export function logout(): void {
  clearSession();
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

/** Alias used by auth UI components. */
export function isLoggedIn(): boolean {
  return isAuthenticated();
}

export function getCurrentUser(): UserSession | null {
  return getSession();
}
