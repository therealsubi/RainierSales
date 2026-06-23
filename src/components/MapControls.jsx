// MapControls — floating buttons on left and right sides of the map
// Left: Search, Routing, Gesture mode
// Right: Map type toggle, Pin type toggle

export default function MapControls({ onLocate }) {
  return (
    <>
      {/* Left column */}
      <div className="absolute left-3 z-[1000] flex flex-col gap-2" style={{ top: '72px' }}>
        {/* Search */}
        <button
          className="w-12 h-12 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center"
          aria-label="Search"
        >
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        {/* Routing */}
        <button
          className="w-12 h-12 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center"
          aria-label="Routing"
        >
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="2" strokeWidth={2.5} />
            <circle cx="18" cy="18" r="2" strokeWidth={2.5} />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M6 8v3a3 3 0 003 3h6a3 3 0 013 3v1" />
          </svg>
        </button>

        {/* Gesture / touch mode */}
        <button
          className="w-12 h-12 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center"
          aria-label="Gesture mode"
        >
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
          </svg>
        </button>
      </div>

      {/* Right column */}
      <div className="absolute right-3 z-[1000] flex flex-col gap-2" style={{ top: '72px' }}>
        {/* Map type */}
        <button
          className="w-12 h-12 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center"
          aria-label="Map type"
        >
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </button>

        {/* Pin type / GPS locate */}
        <button
          onClick={onLocate}
          className="w-12 h-12 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center"
          aria-label="My location"
        >
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </>
  )
}
