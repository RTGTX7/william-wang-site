<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — long-term development contract

Autonomous development system for **william-wang-site** (William Wang's personal
dashboard / future `anime.bbmi.me`). Read this before every change. Kanban board
lives in `KANBAN.md`; the loop below consumes it.

## Mission

A three-column personal internet control center: left = navigation, center =
work (bento panels), right = information. Apple visionOS / Liquid Glass visual
language. Not a blog, not a resume, not a bookmark folder.

## Hard rules

1. **Every version iteration is committed AND pushed** to `RTGTX7/william-wang-site`.
2. **Content lives in files**, never in a database: `src/data/site.ts` (profile,
   research, projects) and `src/data/links.ts` (links, categories, notices,
   milestones, services). Hermes edits these to manage the site.
3. **Visual QA every version**: `npm run build` → `npm run start` (background) →
   huashu-chrome tab on `localhost:3000` → screenshot → vision_analyze → fix → push.
4. **Quality gate before push**: `npm run quality` (lint + test + build) must be green.
5. **Static output only** (Next 16 prerender). No server-only APIs on `/`.
6. Glass is layered material (`--g-*` vars, specular sweep via `--mx/--my`),
   never flat blur. No emoji as icons. No cheap neon.

## Goal Loop protocol

1. Read `KANBAN.md`; take the top **Backlog** card → move to **In Progress**.
2. Implement it (smallest shippable slice).
3. Run `npm run quality`; fix reds.
4. Visual QA if anything visual changed.
5. Commit + push (`vX.Y: …` message).
6. Move the card to **Done**; if it spawned follow-ups, add them to Backlog.
7. Repeat while backlog is non-empty; otherwise idle until new cards.

## Quality gates

| Gate | Command | What it proves |
| --- | --- | --- |
| Lint | `npm run lint` | eslint clean |
| Test | `npm run test` | vitest: store merge/order logic + data integrity |
| Build | `npm run build` | TS types + fully static prerender |
| All | `npm run quality` | the three above, in order |

## Architecture map

- `src/app/page.tsx` — shell: aurora bg + TopBar + 3-col grid + palette + editor.
- `src/components/shell/` — TopBar, LeftNav, RightPanel, CommandPalette, LinkEditor.
- `src/components/dashboard/Dashboard.tsx` — bento panels; `Widget` honors
  `hiddenWidgets` (settings toggles); spans vary on purpose (2/3/4/6 cols).
- `src/components/icons/FavTile.tsx` — custom icon → google s2 favicon → letter tile.
- `src/lib/store.ts` — singleton store + `useSyncExternalStore`; localStorage
  key `wwdash-v1`; merges file defaults with user state.
- `src/data/` — the content layer (rule 2).

## Cron maintenance

A scheduled Hermes job runs the gates + git sanity on a cadence and reports
drift (red gates, uncommitted changes, dead localhost). It may fix trivial reds
and push; bigger work becomes Backlog cards.

## Pitfalls (earned, do not re-learn)

- write_file stale-guard refuses scaffold files even after read → `rm` then write, or patch.
- lucide-react v1 has no brand icons → inline SVG components (`icons/GithubIcon.tsx`).
- magicui/react-bits/aceternity are copy-paste libs (npm 404); adapt their source.
- Next 16 Cache Components: `new Date()` in client render blocks prerender → useEffect.
- Per-component `useState` for the store does NOT share state → singleton + useSyncExternalStore.
- huashu-chrome: `call tabs '{"action":"new","url":…}'`; screenshot path → vision_analyze.
- NAS backup tars: exclude `node_modules` and `.git`.
- Server start needs `background=true`.
- npm peer conflicts (vitest) → `--legacy-peer-deps`.
