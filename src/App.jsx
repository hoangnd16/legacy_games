import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Layout/Header'
import Home from './pages/Home'
import Snake from './games/Snake/Snake'
import Tetris from './games/Tetris/Tetris'
import PacMan from './games/PacMan/PacMan'
import SpaceInvaders from './games/SpaceInvaders/SpaceInvaders'
import Breakout from './games/Breakout/Breakout'
import Pong from './games/Pong/Pong'
import FlappyBird from './games/FlappyBird/FlappyBird'
import Game2048 from './games/Game2048/Game2048'
import Minesweeper from './games/Minesweeper/Minesweeper'
import TicTacToe from './games/TicTacToe/TicTacToe'

function App() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  return (
    <div className="app">
      {isHomePage && <Header />}
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/snake" element={<Snake />} />
          <Route path="/tetris" element={<Tetris />} />
          <Route path="/pacman" element={<PacMan />} />
          <Route path="/space-invaders" element={<SpaceInvaders />} />
          <Route path="/breakout" element={<Breakout />} />
          <Route path="/pong" element={<Pong />} />
          <Route path="/flappy-bird" element={<FlappyBird />} />
          <Route path="/2048" element={<Game2048 />} />
          <Route path="/minesweeper" element={<Minesweeper />} />
          <Route path="/tic-tac-toe" element={<TicTacToe />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
