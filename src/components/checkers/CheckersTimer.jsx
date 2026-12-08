/*code written by myself and corrected by AI*/
import './CheckersTimer.css'

function CheckersTimer({
  pinkName,
  pruneName,
  setPinkName,
  setPruneName,
  pinkTime,
  pruneTime
}) {
  function formatTime(time) {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return (
    <div className="checkers-timer">
      <h3>Temps de jeu</h3>

      <div className="checkers-player pink-player">
        <span className="player-dot pink-dot"></span>

        <div className="player-info">
            <input
                type="text"
                value={pinkName}
                onChange={e => setPinkName(e.target.value)}
                onBlur={() => {
                    if (!pinkName.trim()) {
                        setPinkName('Joueur 1')
                    }
                }}
            />
          <strong>{formatTime(pinkTime)}</strong>
        </div>
      </div>

      <div className="checkers-player dark-player">
        <span className="player-dot dark-dot"></span>

        <div className="player-info">
            <input
                type="text"
                value={pruneName}
                onChange={e => setPruneName(e.target.value)}
                onBlur={() => {
                    if (!pruneName.trim()) {
                        setPruneName('Joueur 2')
                    }
                }}
            />

          <strong>{formatTime(pruneTime)}</strong>
        </div>
      </div>
    </div>
  )
}

export default CheckersTimer