import { useState, useCallback } from 'react'

export function useGameState() {
  const [totalScore, setTotalScore] = useState(0)
  const [discoveries, setDiscoveries] = useState(0)

  const updateScore = useCallback((points: number) => {
    setTotalScore(prev => prev + points)
  }, [])

  const addDiscovery = useCallback(() => {
    setDiscoveries(prev => prev + 1)
  }, [])

  const level = Math.floor(totalScore / 100) + 1

  return {
    totalScore,
    discoveries,
    level,
    updateScore,
    addDiscovery,
  }
}

