'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface GameStateContextType {
  totalScore: number
  discoveries: number
  level: number
  updateScore: (points: number) => void
  addDiscovery: () => void
}

const GameStateContext = createContext<GameStateContextType | undefined>(undefined)

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [totalScore, setTotalScore] = useState(0)
  const [discoveries, setDiscoveries] = useState(0)

  const updateScore = useCallback((points: number) => {
    setTotalScore(prev => prev + points)
  }, [])

  const addDiscovery = useCallback(() => {
    setDiscoveries(prev => prev + 1)
  }, [])

  const level = Math.floor(totalScore / 100) + 1

  return (
    <GameStateContext.Provider
      value={{
        totalScore,
        discoveries,
        level,
        updateScore,
        addDiscovery,
      }}
    >
      {children}
    </GameStateContext.Provider>
  )
}

export function useGameState() {
  const context = useContext(GameStateContext)
  if (context === undefined) {
    throw new Error('useGameState must be used within a GameStateProvider')
  }
  return context
}

