import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import Game2048Canvas from './Game2048Canvas'
import './Game2048.css'

const GRID_SIZE = 4

const Game2048 = () => {
    const [grid, setGrid] = useState([])
    const [score, setScore] = useState(0)
    const [gameOver, setGameOver] = useState(false)
    const [gameWon, setGameWon] = useState(false)

    const initializeGrid = useCallback(() => {
        const newGrid = Array(GRID_SIZE).fill().map(() => Array(GRID_SIZE).fill(0))
        addRandomTile(newGrid)
        addRandomTile(newGrid)
        return newGrid
    }, [])

    const addRandomTile = (grid) => {
        const emptyCells = []
        for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) {
                if (grid[r][c] === 0) emptyCells.push({ r, c })
            }
        }

        if (emptyCells.length > 0) {
            const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)]
            grid[r][c] = Math.random() < 0.9 ? 2 : 4
        }
    }

    const moveLeft = (grid) => {
        let newGrid = grid.map(row => [...row])
        let moved = false
        let points = 0

        for (let r = 0; r < GRID_SIZE; r++) {
            let newRow = newGrid[r].filter(val => val !== 0)

            for (let i = 0; i < newRow.length - 1; i++) {
                if (newRow[i] === newRow[i + 1]) {
                    newRow[i] *= 2
                    points += newRow[i]
                    newRow.splice(i + 1, 1)
                }
            }

            while (newRow.length < GRID_SIZE) newRow.push(0)

            if (JSON.stringify(newRow) !== JSON.stringify(newGrid[r])) {
                moved = true
            }

            newGrid[r] = newRow
        }

        return { newGrid, moved, points }
    }

    const rotateGrid = (grid) => {
        return grid[0].map((_, i) => grid.map(row => row[i]).reverse())
    }

    const move = (direction) => {
        if (gameOver || gameWon) return

        let currentGrid = grid.map(row => [...row])
        let result = { moved: false, points: 0 }

        switch (direction) {
            case 'left':
                result = moveLeft(currentGrid)
                break
            case 'right':
                currentGrid = currentGrid.map(row => row.reverse())
                result = moveLeft(currentGrid)
                currentGrid = result.newGrid.map(row => row.reverse())
                result.newGrid = currentGrid
                break
            case 'up':
                currentGrid = rotateGrid(rotateGrid(rotateGrid(currentGrid)))
                result = moveLeft(currentGrid)
                currentGrid = rotateGrid(result.newGrid)
                result.newGrid = currentGrid
                break
            case 'down':
                currentGrid = rotateGrid(currentGrid)
                result = moveLeft(currentGrid)
                currentGrid = rotateGrid(rotateGrid(rotateGrid(result.newGrid)))
                result.newGrid = currentGrid
                break
            default:
                break
        }

        if (result.moved) {
            addRandomTile(result.newGrid)
            setGrid(result.newGrid)
            setScore(prev => prev + result.points)

            // Check for 2048 tile
            if (result.newGrid.some(row => row.includes(2048))) {
                setGameWon(true)
            }

            // Check game over
            if (!canMove(result.newGrid)) {
                setGameOver(true)
            }
        }
    }

    const canMove = (grid) => {
        for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) {
                if (grid[r][c] === 0) return true
                if (c < GRID_SIZE - 1 && grid[r][c] === grid[r][c + 1]) return true
                if (r < GRID_SIZE - 1 && grid[r][c] === grid[r + 1][c]) return true
            }
        }
        return false
    }

    useEffect(() => {
        setGrid(initializeGrid())
    }, [initializeGrid])

    useEffect(() => {
        const handleKeyPress = (e) => {
            switch (e.key) {
                case 'ArrowLeft':
                    move('left')
                    break
                case 'ArrowRight':
                    move('right')
                    break
                case 'ArrowUp':
                    move('up')
                    break
                case 'ArrowDown':
                    move('down')
                    break
                default:
                    break
            }
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    })

    const handleRestart = () => {
        setGrid(initializeGrid())
        setScore(0)
        setGameOver(false)
        setGameWon(false)
    }

    return (
        <div className="game2048-page">
            <GameContainer
                title="2048 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="game2048-game">
                    <Game2048Canvas grid={grid} />

                    {gameWon && (
                        <div className="game-overlay game-won">
                            <h3>You Win!</h3>
                            <p>Score: {score}</p>
                            <button className="btn btn-primary" onClick={handleRestart}>
                                New Game
                            </button>
                        </div>
                    )}

                    {gameOver && !gameWon && (
                        <div className="game-overlay game-over">
                            <h3>Game Over!</h3>
                            <p>Score: {score}</p>
                            <button className="btn btn-primary" onClick={handleRestart}>
                                Try Again
                            </button>
                        </div>
                    )}
                </div>
            </GameContainer>
        </div>
    )
}

export default Game2048
