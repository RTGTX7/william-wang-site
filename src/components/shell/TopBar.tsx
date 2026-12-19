"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Bell, Moon, Search, SlidersHorizontal, Sun } from "lucide-react";
import { useStore } from "@/lib/store";
import { NOTICES } from "@/data/links";

const WIDGETS = [
  { id: "welcome", label: "Welcome" },
  { id: "quick", label: "Quick Access" },
  { id: "projects", label: "Project Overview" },
  { id: "research", label: "Research Overview" },
  { id: "system", label: "System Overview" },
  { id: "ai", label: "AI Tools" },
  { id: "recent", label: "Recent Activity" },
  { id: "favorites", label: "Favorites" },
];

/** Floating Liquid Glass top bar: logo · search (Ctrl+K) · bell · theme · settings. */
export default function TopBar() {
  const { store, api } = useStore();
  const [menu, setMenu] = useState<null | "bell" | "settings">(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        api.openPalette(!store.palette);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [api, store.palette]);

  const dark = store.theme === "dark";

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-4"
    >
      <div
        ref={wrap}
        className="glass glass-edge flex w-[min(1040px,94vw)] items-center gap-2 rounded-full px-3 py-2"
      >
        <a href="#top" className="flex items-center gap-2 px-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-xs font-semibold text-frost">
            WW
          </span>
          <span className="hidden text-sm font-medium tracking-wide text-frost sm:block">
            William Wang
          </span>
        </a>

        <button
          onClick={() => api.openPalette(true)}
          className="ml-1 flex flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-left text-sm text-titanium transition-colors duration-300 hover:border-white/20 hover:text-silver"
        >
          <Search size={14} strokeWidth={1.8} />
          <span className="flex-1 truncate">Search sites, tools, papers…</span>
          <kbd className="hidden rounded border border-white/12 px-1.5 py-0.5 text-[10px] text-titanium sm:block">
            Ctrl K
          </kbd>
        </button>

        {/* notifications */}
        <div className="relative">
          <button
            aria-label="Notifications"
            onClick={() => setMenu(menu === "bell" ? null : "bell")}
            className="relative rounded-full p-2 text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
          >
            <Bell size={16} strokeWidth={1.8} />
            {NOTICES.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-sky-400" />
            )}
          </button>
          {menu === "bell" && (
            <Drop>
              {NOTICES.map((n) => (
                <div key={n.id} className="px-3 py-2.5">
                  <p className="text-sm text-frost">{n.title}</p>
                  <p className="mt-0.5 text-xs text-titanium">{n.body}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-titanium/70">
                    {n.at}
                  </p>
                </div>
              ))}
              {NOTICES.length === 0 && <p className="px-3 py-3 text-sm text-titanium">All clear.</p>}
            </Drop>
          )}
        </div>

        {/* theme */}
        <button
          aria-label="Toggle theme"
          onClick={() => api.setTheme(dark ? "light" : "dark")}
          className="rounded-full p-2 text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
        >
          {dark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
        </button>

        {/* settings */}
        <div className="relative">
          <button
            aria-label="Settings"
            onClick={() => setMenu(menu === "settings" ? null : "settings")}
            className="rounded-full p-2 text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
          >
            <SlidersHorizontal size={16} strokeWidth={1.8} />
          </button>
          {menu === "settings" && (
            <Drop className="w-56">
              <p className="px-3 pb-1 pt-2 text-[10px] uppercase tracking-[0.3em] text-titanium">
                Dashboard widgets
              </p>
              {WIDGETS.map((w) => (
                <label
                  key={w.id}
                  className="flex cursor-pointer items-center justify-between px-3 py-1.5 text-sm text-silver hover:text-frost"
                >
                  {w.label}
                  <input
                    type="checkbox"
                    checked={!store.hiddenWidgets.includes(w.id)}
                    onChange={() => api.toggleWidget(w.id)}
                    className="accent-sky-400"
                  />
                </label>
              ))}
            </Drop>
          )}
        </div>
      </div>
    </motion.header>
  );
}

function Drop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`glass glass-edge absolute right-0 top-11 z-50 w-64 overflow-hidden py-1 ${className}`}
      style={{ borderRadius: 18 }}
    >
      {children}
    </motion.div>
  );
}