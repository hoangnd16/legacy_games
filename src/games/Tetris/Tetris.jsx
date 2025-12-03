import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import TetrisCanvas from './TetrisCanvas'
import './Tetris.css'

const GRID_WIDTH = 10
const GRID_HEIGHT = 20
const GAME_SPEED = 1000

const TETROMINOES = {
    I: { shape: [[1, 1, 1, 1]], color: '#00f0f0' },
    O: { shape: [[1, 1], [1, 1]], color: '#f0f000' },
    T: { shape: [[0, 1, 0], [1, 1, 1]], color: '#a000f0' },
    S: { shape: [[0, 1, 1], [1, 1, 0]], color: '#00f000' },
    Z: { shape: [[1, 1, 0], [0, 1, 1]], color: '#f00000' },
    J: { shape: [[1, 0, 0], [1, 1, 1]], color: '#0000f0' },
    L: { shape: [[0, 0, 1], [1, 1, 1]], color: '#f0a000' }
}

const Tetris = () => {
    const [grid, setGrid] = useState(Array(GRID_HEIGHT).fill().map(() => Array(GRID_WIDTH).fill(null)))
    const [currentPiece, setCurrentPiece] = useState(null)
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [score, setScore] = useState(0)
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [speed, setSpeed] = useState(GAME_SPEED)

    const getRandomPiece = useCallback(() => {
        const pieces = Object.keys(TETROMINOES)
        const randomPiece = pieces[Math.floor(Math.random() * pieces.length)]
        return {
            shape: TETROMINOES[randomPiece].shape,
            color: TETROMINOES[randomPiece].color
        }
    }, [])

    const checkCollision = useCallback((piece, pos, currentGrid) => {
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const newX = pos.x + x
                    const newY = pos.y + y

                    if (newX < 0 || newX >= GRID_WIDTH || newY >= GRID_HEIGHT) return true
                    if (newY >= 0 && currentGrid[newY][newX]) return true
                }
            }
        }
        return false
    }, [])

    const mergePiece = useCallback(() => {
        const newGrid = grid.map(row => [...row])
        currentPiece.shape.forEach((row, y) => {
            row.forEach((cell, x) => {
                if (cell) {
                    const newY = position.y + y
                    const newX = position.x + x
                    if (newY >= 0) {
                        newGrid[newY][newX] = currentPiece.color
                    }
                }
            })
        })

        // Clear complete lines
        let linesCleared = 0
        for (let y = GRID_HEIGHT - 1; y >= 0; y--) {
            if (newGrid[y].every(cell => cell !== null)) {
                newGrid.splice(y, 1)
                newGrid.unshift(Array(GRID_WIDTH).fill(null))
                linesCleared++
                y++
            }
        }

        if (linesCleared > 0) {
            setScore(prev => prev + linesCleared * 100)
        }

        setGrid(newGrid)

        const newPiece = getRandomPiece()
        const newPos = { x: Math.floor(GRID_WIDTH / 2) - 1, y: 0 }

        if (checkCollision(newPiece, newPos, newGrid)) {
            setGameOver(true)
            setGameActive(false)
        } else {
            setCurrentPiece(newPiece)
            setPosition(newPos)
        }
    }, [grid, currentPiece, position, getRandomPiece, checkCollision])

    const rotatePiece = useCallback(() => {
        if (!currentPiece) return

        const rotated = currentPiece.shape[0].map((_, i) =>
            currentPiece.shape.map(row => row[i]).reverse()
        )

        const rotatedPiece = { ...currentPiece, shape: rotated }

        if (!checkCollision(rotatedPiece, position, grid)) {
            setCurrentPiece(rotatedPiece)
        }
    }, [currentPiece, position, grid, checkCollision])

    const movePiece = useCallback((dx, dy) => {
        if (!currentPiece) return

        const newPos = { x: position.x + dx, y: position.y + dy }

        if (!checkCollision(currentPiece, newPos, grid)) {
            setPosition(newPos)
        } else if (dy > 0) {
            mergePiece()
        }
    }, [currentPiece, position, grid, checkCollision, mergePiece])

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!gameActive && e.key === ' ') {
                setGameActive(true)
                return
            }

            if (!gameActive) return

            switch (e.key) {
                case 'ArrowLeft':
                    movePiece(-1, 0)
                    break
                case 'ArrowRight':
                    movePiece(1, 0)
                    break
                case 'ArrowDown':
                    movePiece(0, 1)
                    break
                case 'ArrowUp':
                    rotatePiece()
                    break
                default:
                    break
            }
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [gameActive, movePiece, rotatePiece])

    useEffect(() => {
        if (!gameActive || gameOver) return

        const gameInterval = setInterval(() => {
            movePiece(0, 1)
        }, speed)

        return () => clearInterval(gameInterval)
    }, [gameActive, gameOver, speed, movePiece])

    useEffect(() => {
        if (gameActive && !currentPiece) {
            const piece = getRandomPiece()
            setCurrentPiece(piece)
            setPosition({ x: Math.floor(GRID_WIDTH / 2) - 1, y: 0 })
        }
    }, [gameActive, currentPiece, getRandomPiece])

    const handleRestart = () => {
        setGrid(Array(GRID_HEIGHT).fill().map(() => Array(GRID_WIDTH).fill(null)))
        setCurrentPiece(null)
        setPosition({ x: 0, y: 0 })
        setScore(0)
        setGameOver(false)
        setGameActive(true)
    }

    return (
        <div className="tetris-page">
            <GameContainer
                title="Tetris 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="tetris-game">
                    <TetrisCanvas
                        grid={grid}
                        currentPiece={currentPiece}
                        position={position}
                    />

                    {!gameActive && !gameOver && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>← → Move | ↑ Rotate | ↓ Drop</p>
                        </div>
                    )}

                    {gameOver && (
                        <div className="game-overlay game-over">
                            <h3>Game Over!</h3>
                            <p>Score: {score}</p>
                            <button className="btn btn-primary" onClick={handleRestart}>
                                Play Again
                            </button>
                        </div>
                    )}
                </div>
            </GameContainer>
        </div>
    )
}

export default Tetris
