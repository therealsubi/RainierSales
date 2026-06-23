import { useEffect } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import { DEFAULT_CENTER, DEFAULT_ZOOM, TILE_LAYERS } from '../constants'

function LocateHandler({ locateTrigger }) {
  const map = useMap()
  useEffect(() => {
    if (!locateTrigger) return
    map.locate({ setView: true, maxZoom: 17, enableHighAccuracy: true })
  }, [locateTrigger, map])
  return null
}

function TileLayerSwitcher({ mapType }) {
  const layer = TILE_LAYERS[mapType] || TILE_LAYERS.satellite
  return (
    <TileLayer
      key={mapType}
      url={layer.url}
      attribution={layer.attribution}
      maxZoom={layer.maxZoom}
    />
  )
}

export default function MapView({ mapType, locateTrigger, children }) {
  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      zoomControl={false}
      preferCanvas={true}
      className="w-full h-full"
      style={{ background: '#1a1a2e' }}
    >
      <TileLayerSwitcher mapType={mapType} />
      <LocateHandler locateTrigger={locateTrigger} />
      {children}
    </MapContainer>
  )
}
