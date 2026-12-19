import snakeScreenshot from "./assets/screenshots/snake.png"
import chessScreenshot from "./assets/screenshots/chess.png"
import checkersScreenshot from "./assets/screenshots/checkers.png"
import minesweeperScreenshot from "./assets/screenshots/minesweeper.png"
import gameOfLifeScreenshot from "./assets/screenshots/gameoflife.png"
import brickBreakerScreenshot from "./assets/screenshots/brickbreaker.png"

export const GAMES = [
  {
    id: 1,
    nom: 'Snake',
    description: 'Mange les pommes, grandis et évite de te mordre la queue',
    joueurs: 1,
    path:"/snake",
    screenshot: snakeScreenshot,
  },
  {
    id: 2,
    nom: 'Échecs',
    description: 'Le grand classique de la stratégie, en partie à deux',
    joueurs: 2,
    path:'/echecs',
    screenshot: chessScreenshot,
  },
  {
    id: 3,
    nom: 'Dames',
    description: 'Des ronds blancs et noir qui existent uniquement pour bouffer et ragebait leurs adversaires',
    joueurs: 2,
    path:'/dames',
    screenshot: checkersScreenshot,
  },
  {
    id: 4,
    nom: 'Démineur',
    description: 'Dégage toute la grille sans jamais toucher une mine',
    joueurs: 1,
    path:'/demineur',
    screenshot: minesweeperScreenshot,
  },
  {
    id: 5,
    nom: 'Jeu de la vie',
    description: 'Créer la vie avec des carrés',
    joueurs: 0,
    path: '/gameOfLife',
    screenshot: gameOfLifeScreenshot,
  },
  {
    id: 6,
    nom: 'Casse Briques',
    description: 'Casser toutes les briques sans faire tomber la balle',
    joueurs: 1,
    path: '/brickBreaker',
    screenshot: brickBreakerScreenshot,
  }
]
