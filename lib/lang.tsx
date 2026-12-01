'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { Lang, L } from '@/content/site';
import { ui, type UiKey } from '@/content/ui';

const STORAGE_KEY = 'gods-coffee:lang';
const DEFAULT_LANG: Lang = 'ro';

/* ---------------------------------------------------------------------------
   The language choice lives in localStorage, which is an external store, so it
   is read through useSyncExternalStore. The prerendered HTML uses the server
   snapshot (Romanian) and React re-renders after hydration if the visitor had
   previously chosen English - no hydration mismatch, no setState in an effect.
   --------------------------------------------------------------------------- */

const listeners = new Set<() => void>();
let snapshot: Lang | null = null;

function readStored(): Lang {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'ro' || value === 'en' ? value : DEFAULT_LANG;
  } catch {
    // Storage can be unavailable (private mode, blocked site data).
    return DEFAULT_LANG;
  }
}

function getSnapshot(): Lang {
  if (snapshot === null) snapshot = readStored();
  return snapshot;
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    snapshot = readStored();
    for (const listener of listeners) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function writeLang(next: Lang): void {
  snapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore: the choice still applies for this page view.
  }
  for (const listener of listeners) listener();
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the active language out of a bilingual value. */
  t: (value: L) => string;
  /** Look up a key in the small UI dictionary. */
  u: (key: UiKey) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setLang = useCallback((next: Lang) => writeLang(next), []);

  // Keep <html lang> in step with what is on screen.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (bilingual: L) => bilingual[lang],
      u: (key: UiKey) => ui[key][lang],
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const context = useContext(LangContext);
  if (!context) throw new Error('useLang must be used inside <LangProvider>');
  return context;
}
