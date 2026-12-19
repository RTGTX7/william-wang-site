"use client";

/**
 * Client-side store (singleton + useSyncExternalStore): merges file defaults
 * (src/data/links.ts) with user changes persisted in localStorage — custom
 * links, overrides, ordering, favorites, recents, todos, theme, widgets.
 */
import { useEffect, useSyncExternalStore } from "react";
import { DEFAULT_LINKS, type LinkItem } from "@/data/links";

const KEY = "wwdash-v1";

export type Override = Partial<LinkItem> & { hidden?: boolean };
export type Recent = { id: string; name: string; url: string; at: number };
export type Todo = { id: string; text: string; done: boolean };
export type EditorState = { id?: string; cat?: string } | null;

export type Store = {
  custom: LinkItem[];
  overrides: Record<string, Override>;
  order: Record<string, string[]>;
  favs: string[];
  recent: Recent[];
  todos: Todo[];
  theme: "dark" | "light";
  hiddenWidgets: string[];
  palette: boolean;
  editing: EditorState;
};

const EMPTY: Store = {
  custom: [],
  overrides: {},
  order: {},
  favs: [],
  recent: [],
  todos: [],
  theme: "light",
  hiddenWidgets: [],
  palette: false,
  editing: null,
};

let current: Store = EMPTY;
let hydrated = false;
const subs = new Set<() => void>();

function emit() {
  subs.forEach((f) => f());
}

function setStore(fn: (s: Store) => Store) {
  current = fn(current);
  emit();
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

function persist(s: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...s, palette: false, editing: null }));
  } catch {
    /* quota — ignore */
  }
}

/** Merged, ordered, filtered link list. */
export function mergeLinks(s: Store): LinkItem[] {
  const byId = new Map<string, LinkItem>();
  for (const l of [...DEFAULT_LINKS, ...s.custom])
    byId.set(l.id, { ...l, ...(s.overrides[l.id] ?? {}) });
  const all = [...byId.values()].filter((l) => !s.overrides[l.id]?.hidden);
  const rank = (l: LinkItem) => {
    const o = s.order[l.cat];
    if (!o) return 999;
    const i = o.indexOf(l.id);
    return i === -1 ? 900 + o.length : i;
  };
  const fav = (l: LinkItem) => (s.favs.includes(l.id) ? 0 : 1);
  return all.sort(
    (a, b) => fav(a) - fav(b) || rank(a) - rank(b) || a.id.localeCompare(b.id)
  );
}

export const api = {
  saveLink(l: LinkItem, isNew: boolean) {
    setStore((s) =>
      isNew
        ? { ...s, custom: [...s.custom.filter((c) => c.id !== l.id), l] }
        : {
            ...s,
            overrides: {
              ...s.overrides,
              [l.id]: { ...(s.overrides[l.id] ?? {}), ...l },
            },
          }
    );
  },
  removeLink(id: string) {
    setStore((s) => ({
      ...s,
      custom: s.custom.filter((c) => c.id !== id),
      overrides: {
        ...s.overrides,
        [id]: { ...(s.overrides[id] ?? {}), hidden: true },
      },
    }));
  },
  restoreLink(id: string) {
    setStore((s) => {
      const o = { ...s.overrides };
      delete o[id];
      return { ...s, overrides: o };
    });
  },
  toggleFav(id: string) {
    setStore((s) => ({
      ...s,
      favs: s.favs.includes(id)
        ? s.favs.filter((f) => f !== id)
        : [id, ...s.favs],
    }));
  },
  reorder(cat: string, ids: string[]) {
    setStore((s) => ({ ...s, order: { ...s.order, [cat]: ids } }));
  },
  touchRecent(l: { id: string; name: string; url: string }) {
    setStore((s) => ({
      ...s,
      recent: [
        { ...l, at: Date.now() },
        ...s.recent.filter((r) => r.id !== l.id),
      ].slice(0, 8),
    }));
  },
  addTodo(text: string) {
    setStore((s) => ({
      ...s,
      todos: [...s.todos, { id: `t${Date.now()}`, text, done: false }],
    }));
  },
  toggleTodo(id: string) {
    setStore((s) => ({
      ...s,
      todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  },
  removeTodo(id: string) {
    setStore((s) => ({ ...s, todos: s.todos.filter((t) => t.id !== id) }));
  },
  setTheme(t: "dark" | "light") {
    setStore((s) => ({ ...s, theme: t }));
  },
  toggleWidget(id: string) {
    setStore((s) => ({
      ...s,
      hiddenWidgets: s.hiddenWidgets.includes(id)
        ? s.hiddenWidgets.filter((w) => w !== id)
        : [...s.hiddenWidgets, id],
    }));
  },
  openPalette(v: boolean) {
    setStore((s) => ({ ...s, palette: v }));
  },
  openEditor(e: EditorState) {
    setStore((s) => ({ ...s, editing: e }));
  },
};

export function useStore() {
  const store = useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => current,
    () => EMPTY
  );

  useEffect(() => {
    if (!hydrated) {
      current = load();
      hydrated = true;
      emit();
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", store.theme === "light");
  }, [store.theme]);

  useEffect(() => {
    if (hydrated) persist(store);
  }, [store]);

  return { store, links: mergeLinks(store), api };
}