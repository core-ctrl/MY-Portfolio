'use client'

import { createContext, useContext } from 'react'
import type { PortfolioPayload } from '@/lib/types'

const PortfolioContext = createContext<PortfolioPayload | null>(null)

export function PortfolioProvider({
  initialData,
  children,
}: {
  initialData: PortfolioPayload
  children: React.ReactNode
}) {
  return (
    <PortfolioContext.Provider value={initialData}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio(): PortfolioPayload {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside <PortfolioProvider>')
  }
  return ctx
}
