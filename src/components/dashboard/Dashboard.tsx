"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Check, Circle, FolderGit2, Gauge, History, Sparkles, Star, Zap } from "lucide-react";
import FavTile from "@/components/icons/FavTile";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { RESEARCH_MILESTONES, SYSTEM_SERVICES } from "@/data/links";
import { site } from "@/data/site";
import { useStore } from "@/lib/store";

function useGreeting() {
  const [g, setG] = useState("Welcome");
  useEffect(() => {
    const apply = () => {
      const h = new Date().getHours();
      setG(h < 5 ? "Late shift" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening");
    };
    apply();
  }, []);
  return g;
}

function Widget({
  id,
  span,
  title,
  Icon,
  children,
}: {
  id: string;
  span: string;
  title: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  children: React.ReactNode;
}) {
  const { store } = useStore();
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (store.hiddenWidgets.includes(id)) return null;
  return (
    <section ref={ref} className={`glass glass-edge tilt reveal min-w-0 p-5 ${span}`}>
      <h3 className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-titanium">
        <Icon size={12} strokeWidth={1.8} /> {title}
      </h3>
      {children}
    </section>
  );
}

/** Center bento grid: variable-size working panels. */
export default function Dashboard() {
  const { store, links, api } = useStore();
  const greet = useGreeting();
  const favLinks = links.filter((l) => store.favs.includes(l.id));
  const quick = (favLinks.length ? favLinks : links).slice(0, 8);
  const online = SYSTEM_SERVICES.filter((s) => s.up).length;

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-6">
      {/* Welcome */}
      <Widget id="welcome" span="md:col-span-2 xl:col-span-4" title="Welcome" Icon={Sparkles}>
        <p className="text-sm text-titanium">{greet},</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-frost sm:text-4xl">
          {site.name}
        </h1>
        <p className="mt-2 text-sm text-silver">{site.roles.join(" · ")}</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-silver">
            {links.length} sites
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-silver">
            {store.favs.length} pinned
          </span>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-emerald-300">
            {online}/{SYSTEM_SERVICES.length} services online
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://llm.bbmi.me"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-[0_10px_24px_-10px_rgba(0,122,255,0.55)] transition-transform duration-300 hover:scale-[1.03]"
          >
            Open Radiance API
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-silver transition-colors duration-300 hover:border-white/25 hover:text-frost"
          >
            <GithubIcon size={14} /> GitHub
          </a>
          <button
            onClick={() => api.openEditor({})}
            className="rounded-full border border-white/12 px-4 py-2 text-sm text-silver transition-colors duration-300 hover:border-white/25 hover:text-frost"
          >
            + Add link
          </button>
        </div>
      </Widget>

      {/* Quick access */}
      <Widget id="quick" span="xl:col-span-2" title="Quick Access" Icon={Zap}>
        <div className="grid grid-cols-4 gap-2">
          {quick.map((l) => (
            <button
              key={l.id}
              title={`${l.name} — ${l.desc}`}
              onClick={() => {
                api.touchRecent(l);
                window.open(l.url, "_blank", "noopener");
              }}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-white/8 bg-white/4 p-2 transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <FavTile link={l} size={26} rounded={7} />
              <span className="w-full truncate text-center text-[10px] text-silver">
                {l.name}
              </span>
            </button>
          ))}
        </div>
      </Widget>

      {/* Projects */}
      <Widget id="projects" span="xl:col-span-3" title="Project Overview" Icon={FolderGit2}>
        <ul className="space-y-2.5">
          {site.projects.slice(0, 4).map((p) => (
            <li key={p.name}>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-frost">{p.name}</span>
                  <span className="block truncate text-[11px] text-titanium">{p.desc}</span>
                </span>
                <span className="shrink-0 rounded-full border border-white/12 px-2 py-0.5 text-[10px] text-silver">
                  {p.lang}
                </span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-titanium transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-frost"
                />
              </a>
            </li>
          ))}
        </ul>
      </Widget>

      {/* Research */}
      <Widget id="research" span="xl:col-span-3" title="Research Overview" Icon={Gauge}>
        <ul className="space-y-2">
          {RESEARCH_MILESTONES.map((m) => (
            <li key={m.id} className="flex items-center gap-3 rounded-xl px-2 py-1.5">
              {m.done ? (
                <Check size={15} className="shrink-0 text-emerald-400" strokeWidth={2.2} />
              ) : (
                <Circle size={15} className="shrink-0 text-titanium/75" strokeWidth={1.8} />
              )}
              <span
                className={`min-w-0 flex-1 truncate text-sm ${
                  m.done ? "text-titanium line-through" : "text-silver"
                }`}
              >
                {m.label}
              </span>
              <span className="shrink-0 text-[10px] uppercase tracking-widest text-titanium/85">
                {m.when}
              </span>
            </li>
          ))}
        </ul>
      </Widget>

      {/* System */}
      <Widget id="system" span="xl:col-span-3" title="System Overview" Icon={Gauge}>
        <ul className="space-y-2">
          {SYSTEM_SERVICES.map((s) => (
            <li
              key={s.id}
              className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/4 px-3 py-2"
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  s.up ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <span className="min-w-0 flex-1 truncate text-sm text-silver">{s.name}</span>
              <span className="shrink-0 truncate text-[11px] text-titanium/90">{s.note}</span>
            </li>
          ))}
        </ul>
      </Widget>

      {/* AI tools */}
      <Widget id="ai" span="xl:col-span-3" title="AI Tools" Icon={Bot}>
        <a
          href="https://llm.bbmi.me"
          target="_blank"
          rel="noreferrer"
          className="group mb-3 block rounded-xl border border-white/10 bg-white/5 p-4 transition-colors duration-300 hover:border-white/25"
        >
          <p className="text-sm font-medium text-frost">Radiance · Qwen4-35B</p>
          <p className="mt-1 text-[11px] text-titanium">
            OpenAI-compatible · 500k context · resident in VRAM
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-[10px]">
            {["chat", "tools", "reasoning", "stream"].map((t) => (
              <span key={t} className="rounded-full border border-white/12 px-2 py-0.5 text-silver">
                {t}
              </span>
            ))}
          </div>
        </a>
        <div className="flex flex-wrap gap-2">
          {links
            .filter((l) => l.cat === "AI & LLM" && l.id !== "radiance")
            .map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-silver transition-colors duration-300 hover:border-white/25 hover:text-frost"
              >
                <FavTile link={l} size={14} rounded={4} /> {l.name}
              </a>
            ))}
        </div>
      </Widget>

      {/* Recent */}
      <Widget id="recent" span="xl:col-span-3" title="Recent Activity" Icon={History}>
        <ul className="space-y-1.5">
          {store.recent.slice(0, 6).map((r) => (
            <li key={r.id}>
              <button
                onClick={() => window.open(r.url, "_blank", "noopener")}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1 text-left hover:bg-white/6"
              >
                <span className="truncate text-sm text-silver hover:text-frost">{r.name}</span>
                <span className="shrink-0 text-[10px] text-titanium/85">
                  {new Date(r.at).toLocaleString("en-GB", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </button>
            </li>
          ))}
          {store.recent.length === 0 && (
            <li className="px-2 py-1 text-sm text-titanium/85">
              Nothing yet — open anything from the left panel or quick access.
            </li>
          )}
        </ul>
      </Widget>

      {/* Favorites */}
      <Widget id="favorites" span="md:col-span-2 xl:col-span-6" title="Favorites" Icon={Star}>
        <div className="flex flex-wrap gap-2">
          {favLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                api.touchRecent(l);
                window.open(l.url, "_blank", "noopener");
              }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-silver transition-colors duration-300 hover:border-white/25 hover:text-frost"
            >
              <FavTile link={l} size={16} rounded={5} /> {l.name}
            </button>
          ))}
          {favLinks.length === 0 && (
            <p className="px-1 py-1 text-sm text-titanium/85">
              Star links in the left panel to pin them here.
            </p>
          )}
        </div>
      </Widget>
    </div>
  );
}