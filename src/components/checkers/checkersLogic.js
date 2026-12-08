/*the logic inspired by AI, code is written with the help of AI*/
export function createBoard() {
  const board = []

  for (let row = 0; row < 10; row++) {
    const line = []

    for (let col = 0; col < 10; col++) {
      const isDark = (row + col) % 2 !== 0
      let piece = null

      if (isDark && row < 4) {
        piece = { color: 'prune', isKing: false }
      }

      if (isDark && row > 5) {
        piece = { color: 'pink', isKing: false }
      }

      line.push(piece)
    }

    board.push(line)
  }

  return board
}

export function isInsideBoard(row, col) {
  return row >= 0 && row < 10 && col >= 0 && col < 10
}

export function isValidMove(board, fromRow, fromCol, toRow, toCol) {
  const piece = board[fromRow][fromCol]

  if (!piece || !isInsideBoard(toRow, toCol)) {
    return false
  }

  if (board[toRow][toCol] !== null) {
    return false
  }

  const rowDiff = toRow - fromRow
  const colDiff = toCol - fromCol

  if (piece.isKing) {
    if (Math.abs(rowDiff) !== Math.abs(colDiff) || rowDiff === 0) {
      return false
    }

    const rowDirection = Math.sign(rowDiff)
    const colDirection = Math.sign(colDiff)

    let row = fromRow + rowDirection
    let col = fromCol + colDirection

    while (row !== toRow) {
      if (board[row][col] !== null) {
        return false
      }

      row += rowDirection
      col += colDirection
    }

    return true
  }

  const direction = piece.color === 'pink' ? -1 : 1

  return rowDiff === direction && Math.abs(colDiff) === 1
}

export function getCapturedPiece(board, fromRow, fromCol, toRow, toCol) {
  const piece = board[fromRow][fromCol]

  if (!piece || !isInsideBoard(toRow, toCol)) {
    return null
  }

  if (board[toRow][toCol] !== null) {
    return null
  }

  const rowDiff = toRow - fromRow
  const colDiff = toCol - fromCol

  if (Math.abs(rowDiff) !== Math.abs(colDiff) || rowDiff === 0) {
    return null
  }

  if (!piece.isKing && Math.abs(rowDiff) !== 2) {
    return null
  }

  const rowDirection = Math.sign(rowDiff)
  const colDirection = Math.sign(colDiff)

  let row = fromRow + rowDirection
  let col = fromCol + colDirection
  let captured = null

  while (row !== toRow) {
    const currentPiece = board[row][col]

    if (currentPiece) {
      if (currentPiece.color === piece.color || captured) {
        return null
      }

      captured = { row, col }
    }

    row += rowDirection
    col += colDirection
  }

  return captured
}

export function isValidCapture(board, fromRow, fromCol, toRow, toCol) {
  return getCapturedPiece(
    board, fromRow, fromCol, toRow, toCol
  ) !== null
}

export function canPieceCapture(board, row, col) {
  for (let toRow = 0; toRow < 10; toRow++) {
    for (let toCol = 0; toCol < 10; toCol++) {
      if (isValidCapture(board, row, col, toRow, toCol)) {
        return true
      }
    }
  }

  return false
}

export function promotePiece(piece, row) {
  if (
    (piece.color === 'pink' && row === 0) ||
    (piece.color === 'prune' && row === 9)
  ) {
    return { ...piece, isKing: true }
  }

  return piece
}

export function hasAvailableMove(board, player) {
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const piece = board[row][col]

      if (!piece || piece.color !== player) {
        continue
      }

      for (let toRow = 0; toRow < 10; toRow++) {
        for (let toCol = 0; toCol < 10; toCol++) {
          if (
            isValidMove(board, row, col, toRow, toCol) ||
            isValidCapture(board, row, col, toRow, toCol)
          ) {
            return true
          }
        }
      }
    }
  }

  return false
}

export function getWinner(board, nextPlayer) {
  if (!hasAvailableMove(board, nextPlayer)) {
    return nextPlayer === 'pink' ? 'prune' : 'pink'
  }

  return null
}