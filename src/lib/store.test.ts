import { describe, expect, it } from "vitest";
import { mergeLinks } from "@/lib/store";
import type { Store } from "@/lib/store";
import { CATEGORIES, DEFAULT_LINKS } from "@/data/links";

const base = (): Store => ({
  custom: [],
  overrides: {},
  order: {},
  favs: [],
  recent: [],
  todos: [],
  theme: "dark",
  hiddenWidgets: [],
  palette: false,
  editing: null,
});

describe("data integrity", () => {
  it("unique link ids", () => {
    const ids = DEFAULT_LINKS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("every link has a known category", () => {
    for (const l of DEFAULT_LINKS) expect(CATEGORIES).toContain(l.cat);
  });
  it("every link has an http(s) url", () => {
    for (const l of DEFAULT_LINKS) expect(l.url).toMatch(/^https?:\/\//);
  });
});

describe("mergeLinks", () => {
  it("returns defaults untouched", () => {
    const out = mergeLinks(base());
    expect(out.length).toBe(DEFAULT_LINKS.length);
  });
  it("favorites sort first", () => {
    const s = base();
    s.favs = [DEFAULT_LINKS[3].id];
    const out = mergeLinks(s);
    expect(out[0].id).toBe(DEFAULT_LINKS[3].id);
  });
  it("overrides rename without touching defaults", () => {
    const s = base();
    const id = DEFAULT_LINKS[0].id;
    s.overrides[id] = { name: "Renamed" };
    const out = mergeLinks(s);
    expect(out.find((l) => l.id === id)?.name).toBe("Renamed");
    expect(DEFAULT_LINKS[0].name).not.toBe("Renamed");
  });
  it("hidden override removes a link", () => {
    const s = base();
    s.overrides[DEFAULT_LINKS[1].id] = { hidden: true };
    const out = mergeLinks(s);
    expect(out.some((l) => l.id === DEFAULT_LINKS[1].id)).toBe(false);
    expect(out.length).toBe(DEFAULT_LINKS.length - 1);
  });
  it("custom links appear and can be removed", () => {
    const s = base();
    s.custom = [
      { id: "zzz", name: "New", desc: "d", url: "https://x.dev", cat: "Bookmarks" },
    ];
    expect(mergeLinks(s).some((l) => l.id === "zzz")).toBe(true);
    s.overrides.zzz = { hidden: true };
    expect(mergeLinks(s).some((l) => l.id === "zzz")).toBe(false);
  });
  it("explicit order wins over file order", () => {
    const s = base();
    const cat = DEFAULT_LINKS[0].cat;
    const ids = DEFAULT_LINKS.filter((l) => l.cat === cat).map((l) => l.id);
    s.order[cat] = [...ids].reverse();
    const out = mergeLinks(s).filter((l) => l.cat === cat);
    expect(out.map((l) => l.id)).toEqual([...ids].reverse());
  });
});