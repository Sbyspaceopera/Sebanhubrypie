const NAMES_KEY = 'checkersPlayerNames'
const WINS_KEY = 'checkersPlayerWins'

export function normalizeName(name) {
  return name.trim().toLowerCase()
}

export function loadPlayerNames() {
  const savedNames = localStorage.getItem(NAMES_KEY)
  const names = savedNames ? JSON.parse(savedNames) : {}

  return {
    pink: names.pink?.trim() || 'Joueur 1',
    prune: names.prune?.trim() || 'Joueur 2'
  }
}

export function savePlayerNames(pinkName, pruneName) {
  const names = {
    pink: pinkName,
    prune: pruneName
  }

  localStorage.setItem(NAMES_KEY, JSON.stringify(names))
}

export function loadPlayerWins() {
  const savedWins = localStorage.getItem(WINS_KEY)

  return savedWins ? JSON.parse(savedWins) : {}
}

export function getPlayerWins(name) {
  const wins = loadPlayerWins()
  const normalizedName = normalizeName(name)

  return Object.hasOwn(wins, normalizedName)
    ? wins[normalizedName]
    : 0
}

export function saveWin(name) {
  const wins = loadPlayerWins()
  const normalizedName = normalizeName(name)

  wins[normalizedName] = getPlayerWins(name) + 1

  localStorage.setItem(WINS_KEY, JSON.stringify(wins))
}