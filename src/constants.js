export const PIN_STATUS = {
  UNKNOWN:   'unknown',
  NOT_HOME:  'not_home',
  NOT_INT:   'not_int',
  COME_BACK: 'come_back',
  SOLD:      'sold',
  CUSTOMER:  'customer',
}

export const PIN_COLORS = {
  unknown:   '#F97316', // orange  — not knocked yet
  not_home:  '#F97316', // orange  — nobody answered
  not_int:   '#EF4444', // red     — not interested
  come_back: '#22C55E', // green   — call back
  sold:      '#4ADE80', // light green — sold
  customer:  '#3B82F6', // blue    — existing customer
}

// Used only for DivIcon labels (visited pins)
export const PIN_ICONS = {
  unknown:   '?',
  not_home:  '?',
  not_int:   '✕',
  come_back: '↺',
  sold:      '✓',
  customer:  '✓',
}

export const DEFAULT_CENTER = [45.7054, -121.5148]
export const DEFAULT_ZOOM = 15

export const TILE_LAYERS = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 20,
  },
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  },
}
