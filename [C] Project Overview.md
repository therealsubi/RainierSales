# SalesHub Clone — Project Overview

## What We're Building

A mobile-first D2D door-knocking map app that replicates SalesHub's core functionality, built on top of the existing BMN Knock Map. Runs in the browser (no app store), hosted on Netlify, works on iPhone.

## Goal

Replace SalesHub with a self-owned version that:
- Has all 13,166 BMN homes pre-loaded
- Tracks door status, visit counts, and notes
- Clusters pins when zoomed out
- Shows GPS location
- Saves all progress locally (no account needed)
- Loads fast on mobile LTE

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Build tool | Vite | Fast dev server, small bundle |
| UI framework | React 19 | Component-based, Claude codes it well |
| Styling | TailwindCSS 3.x | Utility classes, no custom CSS |
| Components | Headless UI | Accessible dropdowns/modals |
| Map | Leaflet.js 1.9.4 | Already proven in BMN map |
| Persistence | localStorage | No backend needed |
| Hosting | Netlify | Already have account |

---

## Feature List

### Phase 1 — Core Map (MVP)
- [ ] Satellite tile layer (Esri)
- [ ] All 13,166 BMN homes loaded
- [ ] Viewport culling (performance)
- [ ] GPS auto-locate
- [ ] Map rotation (two-finger)
- [ ] Tap a pin → status panel slides up

### Phase 2 — Door Tracking
- [ ] Pin status: Unknown / Not Home / Not Interested / Come Back / Sold / BMN Customer
- [ ] Visit counter on pin (shows number of knocks)
- [ ] Timestamp per visit
- [ ] Notes per door
- [ ] All persisted to localStorage

### Phase 3 — Clustering
- [ ] Numbered cluster bubbles when zoomed out (like SalesHub screenshot)
- [ ] Clusters break into individual pins on zoom in
- [ ] Cluster count = homes in viewport, not total

### Phase 4 — Polish
- [ ] Map / Street / Leads toggle (top bar)
- [ ] Filter by status
- [ ] Area jump list (all 25 BMN territories)
- [ ] Stats: doors knocked today, conversion rate

---

## Pin Color Scheme (matching our existing map)

| Status | Color | Icon |
|---|---|---|
| Not knocked | Orange | ? |
| Not home | Grey | — |
| Not interested | Red | X |
| Come back | Amber | ↩ |
| Sold | Green | ✓ |
| BMN Customer | Blue | dot |

---

## Reference Files

- `[C] PROGRESS.md` — what's done, what's next, session log
- `[C] STYLE-GUIDE.md` — colors, typography, component patterns
- `[C] ENHANCEMENTS.md` — feature backlog and ideas
- Existing knock map: `../Fiber Direct Outreach/[C] BMN Knock Map.html`
- Home data: `bmn_all.json` (in Claude outputs, 13,166 homes)

---

## How Sessions Work

**Before starting work:** Read this file + PROGRESS.md to know where we left off.

**During work:** Update PROGRESS.md as features are completed.

**Building approach:** One component at a time. Each component gets its own section in STYLE-GUIDE.md when done.
