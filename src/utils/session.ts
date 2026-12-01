/**
 * Demo session: stores only the username and an expiry in sessionStorage.
 * This is NOT security — the app has no backend, so anyone can edit this value.
 */

const SESSION_KEY = 'session';
const DEFAULT_TTL_MINUTES = 60;

interface Session {
  username: string;
  exp: number; // expiry timestamp (ms)
}

export const saveSession = (username: string, ttlMinutes = DEFAULT_TTL_MINUTES): void => {
  const session: Session = { username, exp: Date.now() + ttlMinutes * 60 * 1000 };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

/** Returns the logged-in username, or null if there is no valid session. */
export const getSessionUsername = (): string | null => {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as Session;
    if (typeof session.username !== 'string' || !(session.exp > Date.now())) {
      clearSession();
      return null;
    }
    return session.username;
  } catch {
    clearSession();
    return null;
  }
};

export const clearSession = (): void => {
  sessionStorage.removeItem(SESSION_KEY);
};
