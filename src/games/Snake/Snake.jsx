import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import SnakeCanvas from './SnakeCanvas'
import './Snake.css'

const GRID_SIZE = 20
const INITIAL_SNAKE = [{ x: 10, y: 10 }]
const INITIAL_DIRECTION = { x: 1, y: 0 }
const GAME_SPEED = 150

const Snake = () => {
    const [snake, setSnake] = useState(INITIAL_SNAKE)
    const [food, setFood] = useState({ x: 15, y: 15 })
    const [direction, setDirection] = useState(INITIAL_DIRECTION)
    const [gameActive, setGameActive] = useState(false)
    const [score, setScore] = useState(0)
    const [gameOver, setGameOver] = useState(false)

    // Generate random food position
    const generateFood = useCallback(() => {
        const newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        }
        setFood(newFood)
    }, [])

    // Handle keyboard controls
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!gameActive && e.key === ' ') {
                setGameActive(true)
                return
            }

            if (!gameActive) return

            switch (e.key) {
                case 'ArrowUp':
                    if (direction.y === 0) setDirection({ x: 0, y: -1 })
                    break
                case 'ArrowDown':
                    if (direction.y === 0) setDirection({ x: 0, y: 1 })
                    break
                case 'ArrowLeft':
                    if (direction.x === 0) setDirection({ x: -1, y: 0 })
                    break
                case 'ArrowRight':
                    if (direction.x === 0) setDirection({ x: 1, y: 0 })
                    break
                default:
                    break
            }
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [direction, gameActive])

    // Game loop
    useEffect(() => {
        if (!gameActive || gameOver) return

        const gameInterval = setInterval(() => {
            setSnake((prevSnake) => {
                const newHead = {
                    x: prevSnake[0].x + direction.x,
                    y: prevSnake[0].y + direction.y
                }

                // Check wall collision
                if (
                    newHead.x < 0 ||
                    newHead.x >= GRID_SIZE ||
                    newHead.y < 0 ||
                    newHead.y >= GRID_SIZE
                ) {
                    setGameOver(true)
                    setGameActive(false)
                    return prevSnake
                }

                // Check self collision
                if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
                    setGameOver(true)
                    setGameActive(false)
                    return prevSnake
                }

                const newSnake = [newHead, ...prevSnake]

                // Check food collision
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore((prev) => prev + 10)
                    generateFood()
                } else {
                    newSnake.pop() // Remove tail if no food eaten
                }

                return newSnake
            })
        }, GAME_SPEED)

        return () => clearInterval(gameInterval)
    }, [gameActive, gameOver, direction, food, generateFood])

    const handleRestart = () => {
        setSnake(INITIAL_SNAKE)
        setDirection(INITIAL_DIRECTION)
        setScore(0)
        setGameOver(false)
        setGameActive(true)
        generateFood()
    }

    return (
        <div className="snake-page">
            <GameContainer
                title="Snake 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="snake-game">
                    <SnakeCanvas
                        snake={snake}
                        food={food}
                        gridSize={GRID_SIZE}
                    />

                    {!gameActive && !gameOver && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>Use arrow keys to control the snake</p>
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

export default Snake
