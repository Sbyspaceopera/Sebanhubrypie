import { Routes, Route } from 'react-router'

import './App.css'
import GameGrid from './components/GameGrid'
import Layout from './components/Layout'
import MinesweeperLauncher from './components/minesweeper/MinesweeperLauncher'
import CheesyChess from './components/chess/CheesyChess'
import GameOfLife from './components/gameOfLife/GameOfLife'
import Checkers from './components/checkers/Checkers'
import BrickBreaker from './components/brickBreaker/BrickBreakerLauncher'
import Snake from './components/snake/Snake'

export default function App(){

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<GameGrid />} />
        <Route path="snake" element={<Snake />} />
        <Route path="echecs" element={<CheesyChess />} />
        <Route path="gameOfLife" element={<GameOfLife />} />
        <Route path="dames" element={<Checkers />} />
        <Route path="demineur" element={<MinesweeperLauncher />} />
        <Route path="brickBreaker" element={<BrickBreaker />} />
      </Route>
    </Routes>
  )
}
