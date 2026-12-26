import { useSyncExternalStore } from 'react';

// Which docs this reader has opened. Kept in their own browser only.
const KEY = 'tungstensaurus.discovered';
const EMPTY = [];
const listeners = new Set();
let cache = null;

export const normalise = (path) => path.replace(/\/$/, '');

function read() {
  if (cache) return cache;
  try {
    const stored = JSON.parse(window.localStorage.getItem(KEY));
    cache = Array.isArray(stored) ? stored : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: progress still works until the tab closes.
  }
  listeners.forEach((notify) => notify());
}

export function discover(path) {
  const clean = normalise(path);
  if (!read().includes(clean)) write([...read(), clean]);
}

export const forgetAll = () => write(EMPTY);

function subscribe(notify) {
  const onStorage = (event) => {
    if (event.key !== KEY && event.key !== null) return;
    cache = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener('storage', onStorage);
  };
}

export const useDiscovered = () =>
  useSyncExternalStore(subscribe, read, () => EMPTY);
