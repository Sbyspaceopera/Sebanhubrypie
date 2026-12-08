/*the logic inspired by AI, code is written by myself and with AI*/
import { useState, useEffect } from 'react'
import './Checkers.css'
import CheckersCaptured from './CheckersCaptured'
import CheckersTimer from './CheckersTimer'
import CheckersResults from './CheckersResults'

import catKingBlack from '../../assets/cat-king-black.png'
import catKingWhite from '../../assets/cat-king-white.png'

import {GAMES} from '../../constants.js'

import {
  createBoard,
  isValidMove,
  getCapturedPiece,
  canPieceCapture,
  promotePiece,
  getWinner
} from './checkersLogic'

import {
  loadPlayerNames,
  savePlayerNames,
  saveWin
} from './checkersStorage'

function Checkers() {
  const [board, setBoard] = useState(createBoard)
  const [selectedPiece, setSelectedPiece] = useState(null)
  const [currentPlayer, setCurrentPlayer] = useState('pink')
  const [captureInProgress, setCaptureInProgress] = useState(false)
  const [winner, setWinner] = useState(null)

  const [showResults, setShowResults] = useState(false)
  const [resultNames, setResultNames] = useState(null)

  const [pinkName, setPinkName] = useState(
    () => loadPlayerNames().pink
  )

  const [pruneName, setPruneName] = useState(
    () => loadPlayerNames().prune
  )

  const [pinkTime, setPinkTime] = useState(0)
  const [pruneTime, setPruneTime] = useState(0)

  const [capturedPink, setCapturedPink] = useState([])
  const [capturedPrune, setCapturedPrune] = useState([])

  useEffect(() => {
    incrementPartyCounter(); 
  }, [])

  useEffect(() => {
    savePlayerNames(pinkName, pruneName)
  }, [pinkName, pruneName])

  useEffect(() => {
    if (winner) {
      return
    }

    const timer = setInterval(() => {
      if (currentPlayer === 'pink') {
        setPinkTime(time => time + 1)
      } else {
        setPruneTime(time => time + 1)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [currentPlayer, winner])

  const incrementPartyCounter = () => {
    try{
        const gameStats = JSON.parse(localStorage.getItem("gameStats")) ?? {};
        const checkersKey = GAMES[2].nom;

        gameStats[checkersKey] = (gameStats[checkersKey] ?? 0) + 1;

        localStorage.setItem("gameStats", JSON.stringify(gameStats));
        console.log(gameStats);
        
    }catch(e){
        console.log(e)
    }
    
  }

  function getPlayerName(player) {
    return player === 'pink'
      ? pinkName.trim() || 'Joueur 1'
      : pruneName.trim() || 'Joueur 2'
  }

  function endTurn(newBoard, row, col) {
    const finalBoard = newBoard.map(line => [...line])

    finalBoard[row][col] = promotePiece(
      finalBoard[row][col], row
    )

    const nextPlayer = currentPlayer === 'pink'
      ? 'prune'
      : 'pink'

    const gameWinner = getWinner(finalBoard, nextPlayer)

    setBoard(finalBoard)
    setSelectedPiece(null)
    setCaptureInProgress(false)

    if (gameWinner) {
      saveWin(getPlayerName(gameWinner))

      setResultNames({
        pink: getPlayerName('pink'),
        prune: getPlayerName('prune')
      })

      setWinner(gameWinner)
      setShowResults(true)
      return
    }

    setCurrentPlayer(nextPlayer)
  }

  function selectPiece(row, col) {
    if (winner) {
      return
    }

    const piece = board[row][col]

    if (piece) {
      if (captureInProgress || piece.color !== currentPlayer) {
        return
      }

      if (
        selectedPiece?.row === row &&
        selectedPiece?.col === col
      ) {
        setSelectedPiece(null)
      } else {
        setSelectedPiece({ row, col })
      }

      return
    }

    if (!selectedPiece) {
      return
    }

    const fromRow = selectedPiece.row
    const fromCol = selectedPiece.col

    const validMove = isValidMove(
      board, fromRow, fromCol, row, col
    )

    const capture = getCapturedPiece(
      board, fromRow, fromCol, row, col
    )

    if (captureInProgress && !capture) {
      return
    }

    if (!validMove && !capture) {
      return
    }

    const newBoard = board.map(line => [...line])

    newBoard[row][col] = newBoard[fromRow][fromCol]
    newBoard[fromRow][fromCol] = null

    if (capture) {
      const capturedPiece = newBoard[capture.row][capture.col]

      if (capturedPiece.color === 'pink') {
        setCapturedPink(pieces => [...pieces, capturedPiece])
      } else {
        setCapturedPrune(pieces => [...pieces, capturedPiece])
      }

      newBoard[capture.row][capture.col] = null

      if (canPieceCapture(newBoard, row, col)) {
        setBoard(newBoard)
        setSelectedPiece({ row, col })
        setCaptureInProgress(true)
        return
      }
    }

    endTurn(newBoard, row, col)
  }

  function stopCapture() {
    endTurn(board, selectedPiece.row, selectedPiece.col)
  }

  function restartGame() {
    setBoard(createBoard())
    setSelectedPiece(null)
    setCurrentPlayer('pink')
    setCaptureInProgress(false)
    setWinner(null)
    setShowResults(false)
    setResultNames(null)
    setPinkTime(0)
    setPruneTime(0)
    setCapturedPink([])
    setCapturedPrune([])
    incrementPartyCounter()
  }

  return (
    <section className="checkers-page">
      <div className="checkers-container">
        <h1>Jeu de dames</h1>

        <p>
          {winner
            ? `${resultNames[winner]} a gagné !`
            : `Au tour de ${getPlayerName(currentPlayer)}`}
        </p>

        <div className="checkers-board-wrapper">
          <CheckersTimer
            pinkName={pinkName}
            pruneName={pruneName}
            setPinkName={setPinkName}
            setPruneName={setPruneName}
            pinkTime={pinkTime}
            pruneTime={pruneTime}
          />

          <div className="checkers-board">
            {board.map((line, row) =>
              line.map((piece, col) => (
                <div
                  key={`${row}-${col}`}
                  className={`checkers-cell ${
                    (row + col) % 2 !== 0 ? 'dark' : 'light'
                  }`}
                  onClick={() => selectPiece(row, col)}
                >
                  {piece && (
                    <div
                      className={`checkers-piece ${piece.color} ${
                        selectedPiece?.row === row &&
                        selectedPiece?.col === col
                          ? 'selected'
                          : ''
                      }`}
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
                  )}
                </div>
              ))
            )}
          </div>

          <CheckersCaptured
            capturedPink={capturedPink}
            capturedPrune={capturedPrune}
          />
        </div>

        <div className="checkers-actions">
          <button
            className="checkers-restart"
            onClick={restartGame}
          >
            Recommencer
          </button>

          {captureInProgress && (
            <button
              className="checkers-end-turn"
              onClick={stopCapture}
            >
              Terminer mon tour
            </button>
          )}

          {winner && (
            <button
              className="checkers-end-turn"
              onClick={() => setShowResults(true)}
            >
              Voir les résultats
            </button>
          )}
        </div>
      </div>

      {winner && showResults && (
        <CheckersResults
          winner={winner}
          pinkName={resultNames.pink}
          pruneName={resultNames.prune}
          pinkTime={pinkTime}
          pruneTime={pruneTime}
          onRestart={restartGame}
          onClose={() => setShowResults(false)}
        />
      )}
    </section>
  )
}

export default Checkers