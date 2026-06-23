import { useEffect, useRef } from 'react'
import { useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.markercluster'
import { PIN_COLORS, PIN_ICONS } from '../constants'

// Red numbered cluster bubble
function createClusterIcon(cluster) {
  const n = cluster.getChildCount()
  const s = n < 10 ? 36 : n < 100 ? 42 : 50
  return L.divIcon({
    html: `<div style="width:${s}px;height:${s}px;border-radius:50%;background:#EF4444;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;"><span style="color:#fff;font-size:${n>99?11:14}px;font-weight:700;font-family:-apple-system,sans-serif">${n}</span></div>`,
    className: '',
    iconSize: [s, s],
    iconAnchor: [s/2, s/2],
  })
}

// Blue teardrop / location pin — used for unvisited homes
function makeLocationPin(color = '#3B82F6') {
  return L.divIcon({
    html: `<svg width="28" height="38" viewBox="0 0 28 38" xmlns="http://www.w3.org/2000/svg"><path d="M14 1C7.1 1 1.5 6.6 1.5 13.5C1.5 23.5 14 37 14 37C14 37 26.5 23.5 26.5 13.5C26.5 6.6 20.9 1 14 1Z" fill="${color}" stroke="white" stroke-width="2"/><circle cx="14" cy="13.5" r="5" fill="white"/></svg>`,
    className: '',
    iconSize:   [28, 38],
    iconAnchor: [14, 38],
  })
}

// Colored circle pin — used for doors that have been knocked
function makeCirclePin(status, visits) {
  const color = PIN_COLORS[status] || PIN_COLORS.not_home
  const icon  = PIN_ICONS[status]  || '?'
  const badge = visits > 1
    ? `<span style="position:absolute;top:-4px;right:-4px;background:#EF4444;color:#fff;border-radius:50%;width:16px;height:16px;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;border:1.5px solid #fff">${visits}</span>`
    : ''
  return L.divIcon({
    html: `<div style="width:40px;height:40px;border-radius:50%;background:${color};border:2.5px solid #fff;box-shadow:0 2px 7px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;position:relative"><span style="color:#fff;font-size:18px;font-weight:700;line-height:1;font-family:-apple-system,sans-serif">${icon}</span>${badge}</div>`,
    className: '',
    iconSize:   [40, 40],
    iconAnchor: [20, 20],
  })
}

function makePinIcon(status, visits) {
  if (status === 'unknown') return makeLocationPin('#3B82F6')  // blue teardrop
  if (status === 'customer') return makeLocationPin('#3B82F6') // existing customer also blue teardrop (pre-marked)
  return makeCirclePin(status, visits)
}

export default function PinLayer({ homes, getDoorData, onPinTap }) {
  const map      = useMap()
  const groupRef = useRef(null)

  useEffect(() => {
    if (!homes.length) return

    if (groupRef.current) {
      map.removeLayer(groupRef.current)
      groupRef.current = null
    }

    const group = L.markerClusterGroup({
      maxClusterRadius:        60,
      disableClusteringAtZoom: 16,
      iconCreateFunction:      createClusterIcon,
      spiderfyOnMaxZoom:       true,
      showCoverageOnHover:     false,
      zoomToBoundsOnClick:     true,
      animate:                 true,
      animateAddingMarkers:    false,
      chunkedLoading:          true,
      chunkSize:               300,
      chunkInterval:           20,
      chunkDelay:              50,
    })

    const layers = homes.map((home) => {
      const { status, visits } = getDoorData(home)
      const m = L.marker([home.lat, home.lng], { icon: makePinIcon(status, visits) })
      m.on('click', () => onPinTap(home))
      return m
    })

    group.addLayers(layers)
    map.addLayer(group)
    groupRef.current = group

    return () => {
      map.removeLayer(group)
      groupRef.current = null
    }
  }, [map, homes])

  return null
}
