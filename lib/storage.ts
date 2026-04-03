import type { QuoteSession } from '@/types/quote';

const STORAGE_KEY = 'insureWise_quoteSession';

export function saveSession(session: QuoteSession): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(session);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Failed to save session to localStorage:', error);
  }
}

export function loadSession(): QuoteSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized) as QuoteSession;
  } catch (error) {
    console.error('Failed to load session from localStorage:', error);
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear session from localStorage:', error);
  }
}
