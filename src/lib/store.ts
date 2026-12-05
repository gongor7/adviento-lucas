"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const KEY = "adviento-lucas:v1";

export type AdventStore = {
  /** Días cuya puerta se ha abierto (visitados). */
  opened: number[];
  /** Capítulos marcados como leídos. */
  read: number[];
};

const EMPTY: AdventStore = { opened: [], read: [] };
const listeners = new Set<() => void>();
let cache: AdventStore | null = null;

function read(): AdventStore {
  if (cache) return cache;
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    cache = { opened: parsed.opened ?? [], read: parsed.read ?? [] };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: AdventStore) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // localStorage no disponible (modo privado): seguimos solo en memoria.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function markOpened(day: number) {
  const store = read();
  if (store.opened.includes(day)) return;
  write({ ...store, opened: [...store.opened, day] });
}

export function markRead(day: number) {
  const store = read();
  if (store.read.includes(day)) return;
  write({ ...store, read: [...store.read, day] });
}

/** Estado compartido del calendario; `mounted` indica si ya hidrató en cliente. */
export function useAdventStore() {
  const store = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return { store, mounted, markOpened, markRead };
}
