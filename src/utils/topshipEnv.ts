import {useSyncExternalStore} from 'react';

export type TopshipEnv = 'sandbox' | 'live';

export const BASE_URLS: Record<TopshipEnv, string> = {
  sandbox: 'https://topship-staging.africa',
  live: 'https://api-topship.com',
};

const STORAGE_KEY = 'topship-docs-env';
const CHANGE_EVENT = 'topship-env-change';
const DEFAULT_ENV: TopshipEnv = 'sandbox';

function readEnv(): TopshipEnv {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'live' ? 'live' : DEFAULT_ENV;
  } catch {
    return DEFAULT_ENV;
  }
}

export function setTopshipEnv(env: TopshipEnv): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, env);
  } catch {
    // Storage can be blocked (private mode). The switch still works for this page view.
    memoryEnv = env;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

let memoryEnv: TopshipEnv | null = null;

function subscribe(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage); // Keep other tabs in sync
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/** Current environment. Renders as sandbox on the server, then the saved choice on the client. */
export function useTopshipEnv(): TopshipEnv {
  return useSyncExternalStore(
    subscribe,
    () => memoryEnv ?? readEnv(),
    () => DEFAULT_ENV,
  );
}

/**
 * Rewrites sandbox URLs in a code sample to live URLs.
 */
export function toLiveCode(code: string): string {
  return code
    .replace(/https:\/\/topship-staging\.africa/g, BASE_URLS.live)
    .replace(
      /(?:Switch to|Use) https:\/\/api-topship\.com(\S*) for live/g,
      `Live URL. Use ${BASE_URLS.sandbox}$1 for testing`,
    );
}

