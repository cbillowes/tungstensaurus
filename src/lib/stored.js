import { useSyncExternalStore } from 'react';

/** A value kept in the reader's own browser and shared between their tabs. */
export function createStored(key, empty, isValid) {
  const listeners = new Set();
  let cache = null;

  function read() {
    if (cache) return cache;
    try {
      const stored = JSON.parse(window.localStorage.getItem(key));
      cache = isValid(stored) ? stored : empty;
    } catch {
      cache = empty;
    }
    return cache;
  }

  function write(next) {
    cache = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage is blocked or full: progress still works until the tab closes.
    }
    listeners.forEach((notify) => notify());
  }

  function subscribe(notify) {
    const onStorage = (event) => {
      if (event.key !== key && event.key !== null) return;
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

  const useStored = () => useSyncExternalStore(subscribe, read, () => empty);

  return { read, write, subscribe, useStored };
}
