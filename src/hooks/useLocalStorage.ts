"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = () => callback();
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function notifyAll() {
  for (const listener of listeners) {
    listener();
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const getSnapshot = useCallback((): T => {
    if (typeof window === "undefined") return initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      const cached = snapshotCache.get(key);
      if (cached && cached.raw === raw) {
        return cached.parsed as T;
      }
      const parsed = raw !== null ? (JSON.parse(raw) as T) : initialValue;
      snapshotCache.set(key, { raw, parsed });
      return parsed;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const getServerSnapshot = useCallback((): T => initialValue, [initialValue]);

  const storedValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      const current = getSnapshot();
      const nextValue = value instanceof Function ? value(current) : value;
      try {
        const raw = JSON.stringify(nextValue);
        window.localStorage.setItem(key, raw);
        snapshotCache.set(key, { raw, parsed: nextValue });
      } catch {
        // Ignore quota/storage errors
      }
      notifyAll();
    },
    [getSnapshot, key]
  );

  return [storedValue, setValue];
}
