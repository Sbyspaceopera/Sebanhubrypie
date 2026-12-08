/*the logic inspired by AI, code written by myself and corrected by AI*/
import './CheckersResults.css'
import { Trophy } from 'lucide-react'
import { getPlayerWins } from './checkersStorage'

function CheckersResults({
  winner,
  pinkName,
  pruneName,
  pinkTime,
  pruneTime,
  onRestart,
  onClose
}) {
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`
  }

  const winnerName = winner === 'pink'
    ? pinkName
    : pruneName

  const players = [
    {
      color: 'pink',
      name: pinkName,
      time: pinkTime
    },
    {
      color: 'prune',
      name: pruneName,
      time: pruneTime
    }
  ]

  return (
    <div className="checkers-results-overlay">
      <div
        className="checkers-results-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkers-results-title"
      >
        <Trophy className="checkers-results-trophy" />

        <h2 id="checkers-results-title">
          Partie terminée !
        </h2>

        <h3>{winnerName} a gagné !</h3>

        <p className="checkers-total-time">
          Durée totale : {formatTime(pinkTime + pruneTime)}
        </p>

        <div className="checkers-results-players">
          {players.map(player => (
            <div
              key={player.color}
              className={`checkers-result-player ${player.color}`}
            >
              <div className="checkers-result-name">
                <span
                  className={`checkers-result-dot ${player.color}`}
                />
                <h3>{player.name}</h3>
              </div>

              <p className="checkers-result-status">
                {winner === player.color
                  ? 'Victoire'
                  : 'Défaite'}
              </p>

              <hr />

              <div className="checkers-result-stat">
                <span>Temps de jeu</span>
                <strong>{formatTime(player.time)}</strong>
              </div>

              <div className="checkers-result-stat">
                <span>Victoires totales</span>

                <div className="checkers-result-wins">
                  <Trophy size={20} />
                  <strong>
                    {getPlayerWins(player.name)}
                  </strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          className="checkers-replay-button"
          onClick={onRestart}
        >
          Rejouer
        </button>

        <button
          className="checkers-close-results"
          onClick={onClose}
        >
          Fermer les résultats
        </button>
      </div>
    </div>
  )
}

export default CheckersResults