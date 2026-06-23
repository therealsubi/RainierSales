// TopBar — filter icon | Map · Street · Leads toggle | + button
// Matches SalesHub top bar layout exactly

export default function TopBar({ activeTab, onTabChange }) {
  const tabs = ['Map', 'Street', 'Leads']

  return (
    <div className="absolute top-0 left-0 right-0 z-[1000] flex items-center justify-between px-3 py-2 pointer-events-none">
      {/* Filter icon */}
      <button
        className="pointer-events-auto w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center"
        aria-label="Filter"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 4h18M6 12h12M10 20h4" />
        </svg>
      </button>

      {/* Map / Street / Leads pill toggle */}
      <div className="pointer-events-auto flex bg-white rounded-full shadow-md overflow-hidden">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Add button */}
      <button
        className="pointer-events-auto w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center"
        aria-label="Add lead"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  )
}
