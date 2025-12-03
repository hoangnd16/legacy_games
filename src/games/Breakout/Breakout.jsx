import { useState, useEffect, useCallback, useRef } from 'react'
import GameContainer from '../../components/GameContainer'
import BreakoutCanvas from './BreakoutCanvas'
import './Breakout.css'

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 600
const PADDLE_WIDTH = 100
const PADDLE_HEIGHT = 20
const BALL_SIZE = 12
const BALL_SPEED = 5
const BRICK_ROWS = 5
const BRICK_COLS = 10
const BRICK_WIDTH = 70
const BRICK_HEIGHT = 25
const BRICK_PADDING = 5

const Breakout = () => {
    const [paddle, setPaddle] = useState({ x: CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2, y: CANVAS_HEIGHT - 40 })
    const [ball, setBall] = useState({
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT - 60,
        dx: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
        dy: -BALL_SPEED
    })
    const [bricks, setBricks] = useState([])
    const [score, setScore] = useState(0)
    const [lives, setLives] = useState(3)
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [gameWon, setGameWon] = useState(false)
    const mouseX = useRef(CANVAS_WIDTH / 2)

    const initBricks = useCallback(() => {
        const newBricks = []
        const colors = ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#6366f1']

        for (let row = 0; row < BRICK_ROWS; row++) {
            for (let col = 0; col < BRICK_COLS; col++) {
                newBricks.push({
                    x: col * (BRICK_WIDTH + BRICK_PADDING) + 35,
                    y: row * (BRICK_HEIGHT + BRICK_PADDING) + 60,
                    width: BRICK_WIDTH,
                    height: BRICK_HEIGHT,
                    color: colors[row],
                    visible: true
                })
            }
        }
        setBricks(newBricks)
    }, [])

    useEffect(() => {
        initBricks()
    }, [initBricks])

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (!gameActive && e.key === ' ') {
                setGameActive(true)
                return
            }
        }

        const handleMouseMove = (e) => {
            const rect = e.currentTarget.getBoundingClientRect?.() || { left: 0 }
            mouseX.current = e.clientX - rect.left
        }

        window.addEventListener('keydown', handleKeyPress)
        window.addEventListener('mousemove', handleMouseMove)

        return () => {
            window.removeEventListener('keydown', handleKeyPress)
            window.removeEventListener('mousemove', handleMouseMove)
        }
    }, [gameActive])

    useEffect(() => {
        if (!gameActive || gameOver || gameWon) return

        const gameLoop = setInterval(() => {
            // Move paddle towards mouse
            setPaddle(prev => {
                const targetX = mouseX.current - PADDLE_WIDTH / 2
                const clampedX = Math.max(0, Math.min(CANVAS_WIDTH - PADDLE_WIDTH, targetX))
                return { ...prev, x: clampedX }
            })

            // Move ball
            setBall(prev => {
                let newBall = { ...prev }
                newBall.x += newBall.dx
                newBall.y += newBall.dy

                // Wall collision
                if (newBall.x <= 0 || newBall.x >= CANVAS_WIDTH - BALL_SIZE) {
                    newBall.dx *= -1
                }

                // Top collision
                if (newBall.y <= 0) {
                    newBall.dy *= -1
                }

                // Paddle collision
                if (
                    newBall.y + BALL_SIZE >= paddle.y &&
                    newBall.y <= paddle.y + PADDLE_HEIGHT &&
                    newBall.x + BALL_SIZE >= paddle.x &&
                    newBall.x <= paddle.x + PADDLE_WIDTH
                ) {
                    newBall.dy = -Math.abs(newBall.dy)
                    // Add angle based on hit position
                    const hitPos = (newBall.x - paddle.x) / PADDLE_WIDTH
                    newBall.dx = (hitPos - 0.5) * BALL_SPEED * 2
                }

                // Brick collision
                setBricks(prevBricks => {
                    const newBricks = [...prevBricks]
                    let hit = false

                    for (let brick of newBricks) {
                        if (!brick.visible) continue

                        if (
                            newBall.x + BALL_SIZE >= brick.x &&
                            newBall.x <= brick.x + brick.width &&
                            newBall.y + BALL_SIZE >= brick.y &&
                            newBall.y <= brick.y + brick.height
                        ) {
                            brick.visible = false
                            newBall.dy *= -1
                            setScore(s => s + 10)
                            hit = true
                            break
                        }
                    }

                    // Check win
                    if (newBricks.every(b => !b.visible)) {
                        setGameWon(true)
                        setGameActive(false)
                    }

                    return newBricks
                })

                // Bottom collision (lose life)
                if (newBall.y > CANVAS_HEIGHT) {
                    setLives(l => {
                        const newLives = l - 1
                        if (newLives <= 0) {
                            setGameOver(true)
                            setGameActive(false)
                        }
                        return newLives
                    })

                    return {
                        x: CANVAS_WIDTH / 2,
                        y: CANVAS_HEIGHT - 60,
                        dx: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
                        dy: -BALL_SPEED
                    }
                }

                return newBall
            })
        }, 1000 / 60)

        return () => clearInterval(gameLoop)
    }, [gameActive, gameOver, gameWon, paddle])

    const handleRestart = () => {
        initBricks()
        setBall({
            x: CANVAS_WIDTH / 2,
            y: CANVAS_HEIGHT - 60,
            dx: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
            dy: -BALL_SPEED
        })
        setPaddle({ x: CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2, y: CANVAS_HEIGHT - 40 })
        setScore(0)
        setLives(3)
        setGameOver(false)
        setGameWon(false)
        setGameActive(true)
    }

    return (
        <div className="breakout-page">
            <GameContainer
                title="Breakout 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="breakout-game">
                    <div className="game-info">
                        <div className="lives-display">
                            Lives: {'❤️'.repeat(lives)}
                        </div>
                    </div>

                    <BreakoutCanvas
                        paddle={paddle}
                        ball={ball}
                        bricks={bricks}
                        canvasWidth={CANVAS_WIDTH}
                        canvasHeight={CANVAS_HEIGHT}
                    />

                    {!gameActive && !gameOver && !gameWon && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>Move mouse to control paddle</p>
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

export default Breakout
