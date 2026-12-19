"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { GripVertical, Pencil, Plus, Star, Trash2 } from "lucide-react";
import FavTile from "@/components/icons/FavTile";
import { CATEGORIES } from "@/data/links";
import { useStore } from "@/lib/store";
import type { LinkItem } from "@/data/links";

/** Left column: pinned favourites + category-ordered link list with dnd,
 *  star/edit/delete per row. */
export default function LeftNav() {
  const { store, links, api } = useStore();
  const [dragId, setDragId] = useState<string | null>(null);

  const favLinks = links.filter((l) => store.favs.includes(l.id));

  const open = (l: LinkItem) => {
    api.touchRecent(l);
    window.open(l.url, "_blank", "noopener");
  };

  const dropOn = (cat: string, targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const ids = links.filter((l) => l.cat === cat).map((l) => l.id);
    const from = ids.indexOf(dragId);
    const to = ids.indexOf(targetId);
    if (from === -1 || to === -1) return;
    ids.splice(from, 1);
    ids.splice(to, 0, dragId);
    api.reorder(cat, ids);
    setDragId(null);
  };

  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] flex-col gap-5 overflow-y-auto pr-1 lg:flex">
      {/* pinned */}
      {favLinks.length > 0 && (
        <section className="glass glass-edge p-4">
          <h3 className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-titanium">
            <Star size={11} className="fill-amber-300 text-amber-300" /> Pinned
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {favLinks.slice(0, 6).map((l) => (
              <button
                key={l.id}
                onClick={() => open(l)}
                title={l.name}
                className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/4 px-2 py-1.5 text-left transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
              >
                <FavTile link={l} size={20} rounded={6} />
                <span className="truncate text-xs text-silver">{l.name}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* categories */}
      <nav className="space-y-5">
        {CATEGORIES.map((cat) => {
          const items = links.filter((l) => l.cat === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat}>
              <div className="mb-2 flex items-center justify-between px-1">
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-titanium">
                  {cat} <span className="text-titanium/75">· {items.length}</span>
                </h3>
                <button
                  aria-label={`Add to ${cat}`}
                  onClick={() => api.openEditor({ cat })}
                  className="rounded-full p-1 text-titanium transition-colors duration-300 hover:bg-white/10 hover:text-frost"
                >
                  <Plus size={13} />
                </button>
              </div>
              <ul className="space-y-1">
                {items.map((l) => (
                  <li
                    key={l.id}
                    draggable
                    onDragStart={() => setDragId(l.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => dropOn(cat, l.id)}
                    className="group flex items-center gap-2.5 rounded-xl border border-transparent px-2 py-1.5 transition-colors duration-200 hover:border-white/10 hover:bg-white/6"
                  >
                    <GripVertical
                      size={12}
                      className="shrink-0 cursor-grab text-titanium/65 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <button
                      onClick={() => open(l)}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      <FavTile link={l} size={22} rounded={6} />
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-silver group-hover:text-frost">
                          {l.name}
                        </span>
                        <span className="block truncate text-[11px] text-titanium/90">
                          {l.desc}
                        </span>
                      </span>
                    </button>
                    <span className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <button
                        aria-label="Pin"
                        onClick={() => api.toggleFav(l.id)}
                        className={`rounded-full p-1 hover:bg-white/10 ${
                          store.favs.includes(l.id) ? "text-amber-300" : "text-titanium"
                        }`}
                      >
                        <Star
                          size={12}
                          className={store.favs.includes(l.id) ? "fill-amber-300" : ""}
                        />
                      </button>
                      <button
                        aria-label="Edit"
                        onClick={() => api.openEditor({ id: l.id })}
                        className="rounded-full p-1 text-titanium hover:bg-white/10 hover:text-frost"
                      >
                        <Pencil size={12} />
                      </button>
                      <button
                        aria-label="Remove"
                        onClick={() => api.removeLink(l.id)}
                        className="rounded-full p-1 text-titanium hover:bg-white/10 hover:text-rose-300"
                      >
                        <Trash2 size={12} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </nav>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => api.openEditor({})}
        className="glass glass-edge mb-2 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm text-silver transition-colors duration-300 hover:text-frost"
      >
        <Plus size={14} /> Add link
      </motion.button>
    </aside>
  );
}