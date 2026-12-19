# KANBAN.md — william-wang-site

Consumed by the Goal Loop (see `AGENTS.md`). Top-to-bottom priority.
Move cards between columns as work happens; Done cards keep their version tag.

## Backlog

1. **Light theme visual QA** — screenshot in light mode, fix contrast/readability defects. (v1.2)
2. **Responsive QA** — ≤768px and tablet widths; collapse side panels sanely. (v1.3)
3. **Domain takeover** — static deploy to NAS `/volume1/web/` + CF tunnel route switch to `anime.bbmi.me`. (v1.4)
4. **Favicon gaps** — domains returning generic/blank favicons; supply custom icons. (v1.5)
5. **Contact block** — needs William's email / LinkedIn; until then buttons stay hidden.
6. **Blog corner** — markdown article dir + reading route when content exists.

## In Progress

- _none_

## Done

- v0.1 Liquid Glass shell — aurora hero, glass nav, design tokens. `f399a9d`
- polish — dark scrollbar, scroll cue contrast. `2ca9626`
- v1.0 three-column dashboard — left nav dnd+favs, bento center, info rail, Ctrl+K, theme toggle, persistence. `09406b1`
- v1.1 dev system — AGENTS.md contract, KANBAN board, vitest quality gates, 6h cron maintenance.