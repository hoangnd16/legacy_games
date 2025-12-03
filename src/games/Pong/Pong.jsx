import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import PongCanvas from './PongCanvas'
import './Pong.css'

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 600
const PADDLE_WIDTH = 10
const PADDLE_HEIGHT = 100
const BALL_SIZE = 10
const PADDLE_SPEED = 8
const BALL_SPEED = 5

const Pong = () => {
    const [leftPaddle, setLeftPaddle] = useState((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2)
    const [rightPaddle, setRightPaddle] = useState((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2)
    const [ball, setBall] = useState({
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT / 2,
        dx: BALL_SPEED,
        dy: BALL_SPEED
    })
    const [score, setScore] = useState({ left: 0, right: 0 })
    const [gameActive, setGameActive] = useState(false)
    const [keys, setKeys] = useState({})

    const resetBall = useCallback(() => {
        setBall({
            x: CANVAS_WIDTH / 2,
            y: CANVAS_HEIGHT / 2,
            dx: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1),
            dy: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1)
        })
    }, [])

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
        if (!gameActive) return

        const gameLoop = setInterval(() => {
            // Move paddles
            setLeftPaddle(prev => {
                let newPos = prev
                if (keys['w'] || keys['W']) newPos -= PADDLE_SPEED
                if (keys['s'] || keys['S']) newPos += PADDLE_SPEED
                return Math.max(0, Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newPos))
            })

            setRightPaddle(prev => {
                let newPos = prev
                if (keys['ArrowUp']) newPos -= PADDLE_SPEED
                if (keys['ArrowDown']) newPos += PADDLE_SPEED
                return Math.max(0, Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newPos))
            })

            // Move ball
            setBall(prev => {
                let newBall = { ...prev }
                newBall.x += newBall.dx
                newBall.y += newBall.dy

                // Top and bottom collision
                if (newBall.y <= 0 || newBall.y >= CANVAS_HEIGHT - BALL_SIZE) {
                    newBall.dy *= -1
                }

                // Left paddle collision
                if (
                    newBall.x <= PADDLE_WIDTH &&
                    newBall.y >= leftPaddle &&
                    newBall.y <= leftPaddle + PADDLE_HEIGHT
                ) {
                    newBall.dx = Math.abs(newBall.dx)
                }

                // Right paddle collision
                if (
                    newBall.x >= CANVAS_WIDTH - PADDLE_WIDTH - BALL_SIZE &&
                    newBall.y >= rightPaddle &&
                    newBall.y <= rightPaddle + PADDLE_HEIGHT
                ) {
                    newBall.dx = -Math.abs(newBall.dx)
                }

                // Score
                if (newBall.x < 0) {
                    setScore(s => ({ ...s, right: s.right + 1 }))
                    return {
                        x: CANVAS_WIDTH / 2,
                        y: CANVAS_HEIGHT / 2,
                        dx: BALL_SPEED,
                        dy: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1)
                    }
                }

                if (newBall.x > CANVAS_WIDTH) {
                    setScore(s => ({ ...s, left: s.left + 1 }))
                    return {
                        x: CANVAS_WIDTH / 2,
                        y: CANVAS_HEIGHT / 2,
                        dx: -BALL_SPEED,
                        dy: BALL_SPEED * (Math.random() > 0.5 ? 1 : -1)
                    }
                }

                return newBall
            })
        }, 1000 / 60)

        return () => clearInterval(gameLoop)
    }, [gameActive, keys, leftPaddle, rightPaddle])

    const handleRestart = () => {
        setScore({ left: 0, right: 0 })
        setLeftPaddle((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2)
        setRightPaddle((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2)
        resetBall()
        setGameActive(true)
    }

    return (
        <div className="pong-page">
            <GameContainer
                title="Pong 3D"
                score={score.left + score.right}
                onRestart={handleRestart}
                showScore={false}
            >
                <div className="pong-game">
                    <div className="pong-scores">
                        <div className="player-score">
                            <span>Player 1</span>
                            <span className="score-display">{score.left}</span>
                        </div>
                        <div className="player-score">
                            <span>Player 2</span>
                            <span className="score-display">{score.right}</span>
                        </div>
                    </div>

                    <PongCanvas
                        leftPaddle={leftPaddle}
                        rightPaddle={rightPaddle}
                        ball={ball}
                        canvasWidth={CANVAS_WIDTH}
                        canvasHeight={CANVAS_HEIGHT}
                        paddleWidth={PADDLE_WIDTH}
                        paddleHeight={PADDLE_HEIGHT}
                        ballSize={BALL_SIZE}
                    />

                    {!gameActive && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>Player 1: W/S | Player 2: ↑/↓</p>
                        </div>
                    )}
                </div>
            </GameContainer>
        </div>
    )
}

export default Pong
