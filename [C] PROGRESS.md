# Progress Tracker

Claude reads this at the start of every session to know exactly where we left off.

---

## Current Status

**Phase:** Phase 2 in progress — pins live on map
**Last worked:** 2026-06-22
**Next action:** Build the PinStatusSheet (tap a pin → status panel slides up with status buttons)

---

## Completed

- [x] Project structure + docs
- [x] Vite + React 19 scaffold (TailwindCSS 3.x, Headless UI, Leaflet.js)
- [x] Full-screen satellite map (Esri tiles) centered on Hood River, OR
- [x] TopBar: filter icon | Map · Street · Leads toggle | + button
- [x] BottomNav: Home | Messages | SalesHub (active/red) | Tools
- [x] MapControls: left column (Search, Routing, Gesture), right column (Map type, GPS locate)
- [x] GPS locate (flies to user location on tap)
- [x] Map/Street tile layer switching
- [x] bmn_all.json generated from Excel (13,166 homes, 1,984 pre-marked as BMN customers)
- [x] useHomes hook: loads JSON, merges with localStorage door status
- [x] PinLayer: viewport culling, colored circle pins, visit count badge, tap handler
- [x] Loading spinner while JSON fetches
- [x] Tap pin → address + territory shown in bottom sheet (placeholder)
- [x] Production build: 81 modules, 359kb JS + 1.8MB JSON

---

## In Progress

*Nothing in progress.*

---

## Next Up

### PinStatusSheet (Phase 2 priority)
Slide-up panel when a pin is tapped. Should show:
- Address + city + territory
- Current status (colored)
- Visit count + last visited timestamp
- Status change buttons: Unknown / Not Home / Not Interested / Come Back / Sold
- Notes text field
- Dismiss on tap outside or swipe down

### After that
- Clustering (zoomed-out numbered bubbles) — use Leaflet.markercluster
- Leads tab filter (show only specific statuses)

---

## Session Log

### 2026-06-22 (Session 1)
- Created project from SalesHub screenshots, set up all docs

### 2026-06-22 (Session 2)
- Scaffolded full Vite + React 19 project
- Built: TopBar, BottomNav, MapControls, MapView, App shell
- Production build: ✓ 79 modules

### 2026-06-22 (Session 3)
- Loaded Excel files: 13,166 homes (OR/WA), 4,779 subscribers
- Converted to bmn_all.json via Python (1.8MB, 1,984 customer matches)
- Updated map center to Hood River, OR
- Built: useHomes hook, PinLayer with viewport culling + status colors
- Production build: ✓ 81 modules, 359kb

---

## Data Notes

- Homes file: BMN fiber homes passed 5-22-26.xlsx (13,167 rows → 13,166 with coords)
- Subs file: BMN fiber subs 6-15-26.xlsx (4,779 rows → 1,984 lat/lng matches to homes)
- Coverage: OR + WA — 32 territories (Hermiston 2556, Hood River 2393, Goldendale 1281...)
- Map center: Hood River, OR [45.7054, -121.5148], zoom 13

## File Structure

```
Sales Hub Clone/
├── index.html
├── vite.config.js          outDir: build, emptyOutDir: false
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── public/
│   └── bmn_all.json        13,166 homes + customer flags
├── build/                  deployable — drag to Netlify
└── src/
    ├── main.jsx
    ├── App.jsx             root layout + selected pin state
    ├── index.css
    ├── constants.js        pin colors, tile URLs, map center
    ├── hooks/
    │   └── useHomes.js     loads JSON, localStorage status
    └── components/
        ├── TopBar.jsx
        ├── BottomNav.jsx
        ├── MapControls.jsx
        ├── MapView.jsx
        └── PinLayer.jsx    viewport culling, colored pins, tap
```
