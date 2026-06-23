// App — root layout: TopBar + Map + MapControls + BottomNav + PinLayer

import { useState, useCallback } from 'react'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import MapView from './components/MapView'
import MapControls from './components/MapControls'
import PinLayer from './components/PinLayer'
import { useHomes } from './hooks/useHomes'

export default function App() {
  const [mapTab, setMapTab]       = useState('Map')
  const [navTab, setNavTab]       = useState('saleshub')
  const [locateTrigger, setLocateTrigger] = useState(0)
  const [selectedHome, setSelectedHome]   = useState(null)

  const { homes, getDoorData, setDoorStatus, loading } = useHomes()

  const handleLocate = useCallback(() => setLocateTrigger((n) => n + 1), [])
  const handlePinTap = useCallback((home) => setSelectedHome(home), [])

  const mapType = mapTab === 'Street' ? 'street' : 'satellite'

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <MapView mapType={mapType} locateTrigger={locateTrigger}>
        <PinLayer
          homes={homes}
          getDoorData={getDoorData}
          onPinTap={handlePinTap}
        />
      </MapView>

      <TopBar activeTab={mapTab} onTabChange={setMapTab} />
      <MapControls onLocate={handleLocate} />
      <BottomNav activeTab={navTab} onTabChange={setNavTab} />

      {/* Loading indicator */}
      {loading && (
        <div className="absolute inset-0 z-[2000] flex items-center justify-center bg-black/60">
          <div className="bg-white rounded-2xl px-6 py-4 text-center shadow-xl">
            <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-gray-700 font-medium">Loading homes...</p>
          </div>
        </div>
      )}

      {/* Pin detail sheet — placeholder for next session */}
      {selectedHome && (
        <div
          className="absolute bottom-16 left-0 right-0 z-[1500] bg-white rounded-t-2xl shadow-2xl p-4"
          onClick={() => setSelectedHome(null)}
        >
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-3" />
          <p className="font-semibold text-gray-900">{selectedHome.address}</p>
          <p className="text-sm text-gray-500">{selectedHome.city} · {selectedHome.territory}</p>
        </div>
      )}
    </div>
  )
}
