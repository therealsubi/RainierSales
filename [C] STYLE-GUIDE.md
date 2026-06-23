# Style Guide

Design system and component patterns. Updated as components are built.

---

## Design Principles

- **Mobile-first.** Everything designed for iPhone screen (390px wide). Desktop is secondary.
- **Map is the product.** UI chrome should be minimal — the map takes 100% of screen.
- **Thumb-reachable.** Primary actions in bottom 40% of screen. Top bar = secondary controls only.
- **Dark and high-contrast.** Pins need to be visible over satellite imagery in direct sunlight.

---

## Colors

```js
// Pin colors
const PIN = {
  unknown:     '#F97316', // orange-500
  not_home:    '#94A3B8', // slate-400
  not_int:     '#EF4444', // red-500
  come_back:   '#FBBF24', // amber-400
  sold:        '#4ADE80', // green-400
  customer:    '#3B82F6', // blue-500
}

// UI colors (Tailwind classes)
// Background panels: bg-white / bg-gray-900
// Text: text-gray-900 dark, text-white on dark bg
// Borders: border-gray-200
// Active state: bg-red-500 text-white (match SalesHub red)
```

---

## Typography

- Font: System default (San Francisco on iOS)
- Map labels: Esri tile labels (no custom fonts needed)
- UI text: Tailwind defaults

---

## Layout

```
┌─────────────────────────┐
│  [filter] Map Street Leads [+]  │  ← top bar, h-12
│                         │
│                         │
│         MAP             │  ← flex-1, fills screen
│                         │
│                         │
│  [🏠Home] [💬Msg] [🌐Hub] [🔧Tools]  │  ← bottom nav, h-16
└─────────────────────────┘
```

Left side tools (stacked white buttons):
- Search
- Routing
- Gestures

Right side tools:
- Map type
- Pin type

---

## Components

*Filled in as components are built.*

### MapView (planned)
- Full-screen Leaflet map
- Esri satellite tiles
- Canvas renderer for performance
- Viewport culling

### PinStatusSheet (planned)
- Slides up from bottom on pin tap
- Shows: address, status, visit count, last visited, notes
- Buttons: status options, add note

### TopBar (planned)
- Map / Street / Leads toggle
- Filter icon (left)
- Add button (right)

### BottomNav (planned)
- Home / Messages / SalesHub / Tools
- SalesHub tab = active (red)

---

## SalesHub Reference Screenshots

Zoomed out: Red numbered clusters (195, 112, 80, etc.)
Zoomed in: Orange "?" pins, red "X" pins, purple "O" pin, numbers = visit count
Controls: Left column (search/routing/gesture), Right column (map type/pin type)
Top: filter icon | Map · Street · Leads | + button
Bottom nav: Home | Messages | SalesHub (active) | Tools
