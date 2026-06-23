// useHomes — loads bmn_all.json, merges with localStorage door status
// Returns: { homes, setDoorStatus, getDoorData }

import { useState, useEffect, useCallback } from 'react'

const LS_KEY = 'bmn_door_status'

function loadStoredData() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '{}')
  } catch {
    return {}
  }
}

export function useHomes() {
  const [homes, setHomes] = useState([])
  const [doorData, setDoorData] = useState(loadStoredData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(import.meta.env.BASE_URL + 'bmn_all.json')
      .then((r) => r.json())
      .then((data) => {
        setHomes(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to load homes:', err)
        setLoading(false)
      })
  }, [])

  // Get combined data for a single home (stored status overrides base customer flag)
  const getDoorData = useCallback((home) => {
    const stored = doorData[home.id]
    return {
      status:    stored?.status ?? (home.customer ? 'customer' : 'unknown'),
      visits:    stored?.visits ?? (home.customer ? 0 : 0),
      notes:     stored?.notes ?? '',
      lastVisit: stored?.lastVisit ?? null,
    }
  }, [doorData])

  // Record a door knock / status change
  const setDoorStatus = useCallback((homeId, status, note = '') => {
    setDoorData((prev) => {
      const existing = prev[homeId] || {}
      const updated = {
        ...prev,
        [homeId]: {
          status,
          visits:    (existing.visits || 0) + 1,
          notes:     note || existing.notes || '',
          lastVisit: new Date().toISOString(),
        },
      }
      localStorage.setItem(LS_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  return { homes, doorData, getDoorData, setDoorStatus, loading }
}
