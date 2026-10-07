import React, { createContext, useContext, ReactNode } from 'react'
import { useThreats } from '../../hooks/useThreats'

type ThreatData = ReturnType<typeof useThreats>

const ThreatContext = createContext<ThreatData | null>(null)

export function ThreatProvider({ children }: { children: ReactNode }) {
  const data = useThreats()
  return <ThreatContext.Provider value={data}>{children}</ThreatContext.Provider>
}

export function useThreatData(): ThreatData {
  const ctx = useContext(ThreatContext)
  if (!ctx) {
    throw new Error('useThreatData must be used within ThreatProvider')
  }
  return ctx
}
