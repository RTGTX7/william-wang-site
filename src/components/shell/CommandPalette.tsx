"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { CornerDownLeft, Search } from "lucide-react";
import FavTile from "@/components/icons/FavTile";
import { useStore } from "@/lib/store";

/** Ctrl+K command palette: fuzzy filter over links + a few commands. */
export default function CommandPalette() {
  const { store, links, api } = useStore();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const open = store.palette;

  useEffect(() => {
    if (open) {
      const apply = () => {
        setQ("");
        setSel(0);
      };
      apply();
      setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return links.slice(0, 8);
    return links
      .filter((l) =>
        [l.name, l.desc, l.cat, ...(l.tags ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(t)
      )
      .slice(0, 8);
  }, [q, links]);

  if (!open) return null;

  const pick = (id: string) => {
    const l = links.find((x) => x.id === id);
    if (!l) return;
    api.touchRecent(l);
    window.open(l.url, "_blank", "noopener");
    api.openPalette(false);
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-center px-4 pt-[14vh]">
      <button
        aria-label="Close"
        onClick={() => api.openPalette(false)}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="glass glass-edge relative w-[min(620px,92vw)] overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search size={16} className="text-titanium" strokeWidth={1.8} />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setSel((s) => Math.min(s + 1, results.length - 1));
              if (e.key === "ArrowUp") setSel((s) => Math.max(s - 1, 0));
              if (e.key === "Enter" && results[sel]) pick(results[sel].id);
              if (e.key === "Escape") api.openPalette(false);
            }}
            placeholder="Search sites, tools, papers…"
            className="flex-1 bg-transparent text-sm text-frost outline-none placeholder:text-titanium"
          />
          <kbd className="rounded border border-white/12 px-1.5 py-0.5 text-[10px] text-titanium">
            Esc
          </kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto py-1">
          {results.map((l, i) => (
            <button
              key={l.id}
              onMouseEnter={() => setSel(i)}
              onClick={() => pick(l.id)}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-150 ${
                i === sel ? "bg-white/10" : ""
              }`}
            >
              <FavTile link={l} size={22} rounded={6} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-frost">{l.name}</span>
                <span className="block truncate text-xs text-titanium">
                  {l.desc} · {l.cat}
                </span>
              </span>
              {i === sel && <CornerDownLeft size={14} className="text-titanium" />}
            </button>
          ))}
          {results.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-titanium">
              No match. Press Esc, or add it from the left panel.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}