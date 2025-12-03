import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import PacManCanvas from './PacManCanvas'
import './PacMan.css'

const GRID_SIZE = 15
const CELL_SIZE = 30
const PACMAN_SPEED = 3
const GHOST_SPEED = 2

const PacMan = () => {
    const [maze, setMaze] = useState([])
    const [pacman, setPacman] = useState({ x: 1, y: 1, direction: { x: 0, y: 0 } })
    const [ghosts, setGhosts] = useState([])
    const [score, setScore] = useState(0)
    const [lives, setLives] = useState(3)
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [gameWon, setGameWon] = useState(false)
    const [keys, setKeys] = useState({})

    const initMaze = useCallback(() => {
        const newMaze = []

        for (let y = 0; y < GRID_SIZE; y++) {
            const row = []
            for (let x = 0; x < GRID_SIZE; x++) {
                // Create walls on borders and some inner walls
                if (
                    x === 0 || x === GRID_SIZE - 1 ||
                    y === 0 || y === GRID_SIZE - 1 ||
                    (x % 3 === 0 && y % 3 === 0 && x !== 1 && y !== 1)
                ) {
                    row.push({ type: 'wall', hasDot: false })
                } else {
                    row.push({ type: 'empty', hasDot: true })
                }
            }
            newMaze.push(row)
        }

        setMaze(newMaze)

        // Initialize ghosts
        setGhosts([
            { x: GRID_SIZE - 2, y: 1, color: '#ef4444' },
            { x: 1, y: GRID_SIZE - 2, color: '#ec4899' },
            { x: GRID_SIZE - 2, y: GRID_SIZE - 2, color: '#f59e0b' }
        ])
    }, [])

    useEffect(() => {
        initMaze()
    }, [initMaze])

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!gameActive && e.key === ' ') {
                setGameActive(true)
                return
            }
            setKeys(prev => ({ ...prev, [e.key]: true }))
        }

        const handleKeyUp = (e) => {
            setKeys(prev => ({ ...prev, [e.key]: false }))
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
        }
    }, [gameActive])

    useEffect(() => {
        if (!gameActive || gameOver || gameWon) return

        const gameLoop = setInterval(() => {
            // Update Pac-Man direction
            setPacman(prev => {
                let newDir = { ...prev.direction }

                if (keys['ArrowUp']) newDir = { x: 0, y: -1 }
                if (keys['ArrowDown']) newDir = { x: 0, y: 1 }
                if (keys['ArrowLeft']) newDir = { x: -1, y: 0 }
                if (keys['ArrowRight']) newDir = { x: 1, y: 0 }

                const newX = Math.round(prev.x + newDir.x * 0.1)
                const newY = Math.round(prev.y + newDir.y * 0.1)

                // Check wall collision
                if (
                    maze[newY] &&
                    maze[newY][newX] &&
                    maze[newY][newX].type !== 'wall'
                ) {
                    return { x: newX, y: newY, direction: newDir }
                }

                return prev
            })

            // Collect dots
            setMaze(prevMaze => {
                const newMaze = prevMaze.map(row => row.map(cell => ({ ...cell })))
                const cellX = Math.round(pacman.x)
                const cellY = Math.round(pacman.y)

                if (
                    newMaze[cellY] &&
                    newMaze[cellY][cellX] &&
                    newMaze[cellY][cellX].hasDot
                ) {
                    newMaze[cellY][cellX].hasDot = false
                    setScore(s => s + 10)
                }

                // Check win
                const hasDotsLeft = newMaze.some(row => row.some(cell => cell.hasDot))
                if (!hasDotsLeft) {
                    setGameWon(true)
                    setGameActive(false)
                }

                return newMaze
            })

            // Simple ghost AI - move towards Pac-Man
            setGhosts(prevGhosts => {
                return prevGhosts.map(ghost => {
                    const dx = pacman.x - ghost.x
                    const dy = pacman.y - ghost.y

                    let newX = ghost.x
                    let newY = ghost.y

                    if (Math.abs(dx) > Math.abs(dy)) {
                        newX += dx > 0 ? 0.05 : -0.05
                    } else {
                        newY += dy > 0 ? 0.05 : -0.05
                    }

                    newX = Math.round(newX * 10) / 10
                    newY = Math.round(newY * 10) / 10

                    // Check wall collision for ghost
                    const checkX = Math.round(newX)
                    const checkY = Math.round(newY)

                    if (
                        maze[checkY] &&
                        maze[checkY][checkX] &&
                        maze[checkY][checkX].type === 'wall'
                    ) {
                        return ghost
                    }

                    // Check collision with Pac-Man
                    if (
                        Math.abs(newX - pacman.x) < 0.5 &&
                        Math.abs(newY - pacman.y) < 0.5
                    ) {
                        setLives(l => {
                            const newLives = l - 1
                            if (newLives <= 0) {
                                setGameOver(true)
                                setGameActive(false)
                            }
                            return newLives
                        })

                        // Reset Pac-Man position
                        setPacman({ x: 1, y: 1, direction: { x: 0, y: 0 } })
                    }

                    return { ...ghost, x: newX, y: newY }
                })
            })
        }, 1000 / 30)

        return () => clearInterval(gameLoop)
    }, [gameActive, gameOver, gameWon, keys, pacman, maze])

    const handleRestart = () => {
        initMaze()
        setPacman({ x: 1, y: 1, direction: { x: 0, y: 0 } })
        setScore(0)
        setLives(3)
        setGameOver(false)
        setGameWon(false)
        setGameActive(true)
    }

    return (
        <div className="pacman-page">
            <GameContainer
                title="Pac-Man 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="pacman-game">
                    <div className="game-info">
                        <div className="lives-display">
                            Lives: {'🟡'.repeat(lives)}
                        </div>
                    </div>

                    <PacManCanvas
                        maze={maze}
                        pacman={pacman}
                        ghosts={ghosts}
                        cellSize={CELL_SIZE}
                    />

                    {!gameActive && !gameOver && !gameWon && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>Use arrow keys to move</p>
                        </div>
                    )}

                    {gameWon && (
                        <div className="game-overlay game-won">
                            <h3>You Win!</h3>
                            <p>Score: {score}</p>
                            <button className="btn btn-primary" onClick={handleRestart}>
                                Play Again
                            </button>
                        </div>
                    )}

                    {gameOver && (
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

export default PacMan
