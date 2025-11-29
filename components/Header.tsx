import React from 'react'

interface HeaderProps {
  totalScore: number
  discoveries: number
  level: number
}

export default function Header({ totalScore, discoveries, level }: HeaderProps) {
  return (
    <header>
      <h1>👾 FEMMES PIONNIÈRES DU GAMING 👾</h1>
      <p className="subtitle">Nuit de l&apos;Info 2024 - Célébrons l&apos;héritage féminin dans le jeu vidéo</p>
      <div className="score-board">
        <div className="score-item">DÉCOUVERTES: <span>{discoveries}</span>/10</div>
        <div className="score-item">SCORE: <span>{totalScore}</span></div>
        <div className="score-item">NIVEAU: <span>{level}</span></div>
      </div>
    </header>
  )
}

