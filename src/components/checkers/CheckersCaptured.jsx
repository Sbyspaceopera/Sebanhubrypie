import './CheckersCaptured.css'

import catKingBlack from '../../assets/cat-king-black.png'
import catKingWhite from '../../assets/cat-king-white.png'

function CheckersCaptured({ capturedPink, capturedPrune }) {
  function renderCapturedPiece(piece, index) {
    return (
      <div
        key={index}
        className={`checkers-piece ${piece.color} captured-piece`}
      >
        {piece.isKing && (
          <img
            className="checkers-king-icon"
            src={piece.color === 'pink'
              ? catKingBlack
              : catKingWhite}
            alt="Dame"
          />
        )}
      </div>
    )
  }

  return (
    <div className="checkers-captured">
      <div className="checkers-captured-box">
        {capturedPink.map(renderCapturedPiece)}
      </div>

      <div className="checkers-captured-box">
        {capturedPrune.map(renderCapturedPiece)}
      </div>
    </div>
  )
}

export default CheckersCaptured