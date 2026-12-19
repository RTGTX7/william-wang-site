"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Cloud, CloudLightning, CloudRain, CloudSnow, CloudSun, Plus, Sun, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";

const WCODE: Record<number, { label: string; Icon: typeof Sun }> = {
  0: { label: "Clear", Icon: Sun },
  1: { label: "Mostly clear", Icon: CloudSun },
  2: { label: "Partly cloudy", Icon: CloudSun },
  3: { label: "Overcast", Icon: Cloud },
  45: { label: "Fog", Icon: Cloud },
  48: { label: "Rime fog", Icon: Cloud },
  51: { label: "Drizzle", Icon: CloudRain },
  61: { label: "Rain", Icon: CloudRain },
  63: { label: "Rain", Icon: CloudRain },
  65: { label: "Heavy rain", Icon: CloudRain },
  71: { label: "Snow", Icon: CloudSnow },
  73: { label: "Snow", Icon: CloudSnow },
  75: { label: "Snow", Icon: CloudSnow },
  80: { label: "Showers", Icon: CloudRain },
  85: { label: "Snow showers", Icon: CloudSnow },
  95: { label: "Thunderstorm", Icon: CloudLightning },
};

function ago(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

/** Right column: clock, weather, mini calendar, todos, recent activity. */
export default function RightPanel() {
  const { store, api } = useStore();
  const [now, setNow] = useState<Date | null>(null);
  const [wx, setWx] = useState<{ temp: number; code: number } | null>(null);
  const [todoText, setTodoText] = useState("");

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const apply = () => {
      const cached = sessionStorage.getItem("ww-weather");
      if (cached) {
        setWx(JSON.parse(cached));
        return;
      }
      fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=45.42&longitude=-75.69&current_weather=true"
      )
        .then((r) => r.json())
        .then((d) => {
          const v = { temp: d.current_weather.temperature, code: d.current_weather.weathercode };
          sessionStorage.setItem("ww-weather", JSON.stringify(v));
          setWx(v);
        })
        .catch(() => {});
    };
    apply();
  }, []);

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const w = wx ? (WCODE[wx.code] ?? { label: "—", Icon: Cloud }) : null;

  // mini calendar
  const cal = now
    ? (() => {
        const d = now;
    const y = d.getFullYear();
    const m = d.getMonth();
    const first = new Date(y, m, 1);
    const startPad = (first.getDay() + 6) % 7; // Monday-first
    const days = new Date(y, m + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array(startPad).fill(null),
      ...Array.from({ length: days }, (_, i) => i + 1),
    ];
    while (cells.length % 7) cells.push(null);
        return { y, m, cells, today: d.getDate() };
      })()
    : null;

  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] flex-col gap-4 overflow-y-auto pl-1 xl:flex">
      {/* clock */}
      <section className="glass glass-edge p-5">
        <p className="font-mono text-4xl font-semibold tracking-tight text-frost tabular-nums">
          {now
            ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
            : "--:--:--"}
        </p>
        <p className="mt-1 text-xs text-titanium">
          {now
            ? now.toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : ""}
        </p>
        <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] text-titanium/70">{tz}</p>
      </section>

      {/* weather */}
      {w && wx && (
        <section className="glass glass-edge flex items-center gap-4 p-5">
          <w.Icon size={30} strokeWidth={1.5} className="text-silver" />
          <div>
            <p className="text-2xl font-medium text-frost tabular-nums">{wx.temp}°C</p>
            <p className="text-xs text-titanium">{w.label} · Ottawa</p>
          </div>
        </section>
      )}

      {/* calendar */}
      {cal && (
      <section className="glass glass-edge p-5">
        <h3 className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-titanium">
          <CalendarDays size={11} />
          {cal.m === null ? "" : new Date(cal.y, cal.m, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
        </h3>
        <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="py-0.5 text-titanium/60">
              {d}
            </span>
          ))}
          {cal.cells.map((c, i) => (
            <span
              key={i}
              className={`grid h-6 place-items-center rounded-md tabular-nums ${
                c === cal.today
                  ? "bg-sky-400/25 font-semibold text-frost"
                  : c
                    ? "text-silver/80"
                    : ""
              }`}
            >
              {c ?? ""}
            </span>
          ))}
        </div>
      </section>
      )}

      {/* todos */}
      <section className="glass glass-edge p-5">
        <h3 className="mb-3 text-[10px] uppercase tracking-[0.3em] text-titanium">Tasks</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (todoText.trim()) api.addTodo(todoText.trim());
            setTodoText("");
          }}
          className="mb-3 flex items-center gap-2"
        >
          <input
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
            placeholder="Add a task…"
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-frost outline-none placeholder:text-titanium/60 focus:border-white/25"
          />
          <button
            type="submit"
            aria-label="Add task"
            className="rounded-lg p-1.5 text-titanium hover:bg-white/10 hover:text-frost"
          >
            <Plus size={14} />
          </button>
        </form>
        <ul className="space-y-1.5">
          {store.todos.map((t) => (
            <li key={t.id} className="group flex items-center gap-2">
              <button
                onClick={() => api.toggleTodo(t.id)}
                aria-label="Toggle"
                className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors duration-200 ${
                  t.done ? "border-sky-400 bg-sky-400/30" : "border-white/25"
                }`}
              />
              <span
                className={`min-w-0 flex-1 truncate text-xs ${
                  t.done ? "text-titanium line-through" : "text-silver"
                }`}
              >
                {t.text}
              </span>
              <button
                onClick={() => api.removeTodo(t.id)}
                aria-label="Delete"
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                <Trash2 size={11} className="text-titanium hover:text-rose-300" />
              </button>
            </li>
          ))}
          {store.todos.length === 0 && (
            <li className="text-xs text-titanium/70">Nothing queued. Clean slate.</li>
          )}
        </ul>
      </section>

      {/* recent */}
      <section className="glass glass-edge p-5">
        <h3 className="mb-3 text-[10px] uppercase tracking-[0.3em] text-titanium">Recent</h3>
        <ul className="space-y-1.5">
          {store.recent.slice(0, 6).map((r) => (
            <li key={r.id}>
              <button
                onClick={() => window.open(r.url, "_blank", "noopener")}
                className="flex w-full items-center justify-between gap-2 text-left"
              >
                <span className="truncate text-xs text-silver hover:text-frost">{r.name}</span>
                <span className="shrink-0 text-[10px] text-titanium/70">{ago(r.at)}</span>
              </button>
            </li>
          ))}
          {store.recent.length === 0 && (
            <li className="text-xs text-titanium/70">Opens will appear here.</li>
          )}
        </ul>
      </section>
    </aside>
  );
}