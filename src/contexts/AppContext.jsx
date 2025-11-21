import React, { createContext, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [selectedTopic, setSelectedTopic] = useState('ethereum')
  const [trending, setTrending] = useState([])

  const value = useMemo(() => ({
    selectedTopic,
    setSelectedTopic,
    trending,
    setTrending,
  }), [selectedTopic, trending])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
