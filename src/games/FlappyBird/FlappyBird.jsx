import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import FlappyBirdCanvas from './FlappyBirdCanvas'
import './FlappyBird.css'

const GRAVITY = 0.5
const JUMP_STRENGTH = -8
const PIPE_WIDTH = 60
const PIPE_GAP = 150
const PIPE_SPEED = 3
const BIRD_SIZE = 30

const FlappyBird = () => {
    const [bird, setBird] = useState({ y: 250, velocity: 0 })
    const [pipes, setPipes] = useState([])
    const [score, setScore] = useState(0)
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)

    const jump = useCallback(() => {
        if (!gameActive) {
            setGameActive(true)
        }
        setBird(prev => ({ ...prev, velocity: JUMP_STRENGTH }))
    }, [gameActive])

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === ' ' || e.key === 'ArrowUp') {
                e.preventDefault()
                jump()
            }
        }

        const handleClick = () => {
            jump()
        }

        window.addEventListener('keydown', handleKeyPress)
        window.addEventListener('click', handleClick)

        return () => {
            window.removeEventListener('keydown', handleKeyPress)
            window.removeEventListener('click', handleClick)
        }
    }, [jump])

    useEffect(() => {
        if (!gameActive || gameOver) return

        const gameLoop = setInterval(() => {
            // Update bird
            setBird(prev => {
                const newVelocity = prev.velocity + GRAVITY
                const newY = prev.y + newVelocity

                // Check boundaries
                if (newY < 0 || newY > 550) {
                    setGameOver(true)
                    setGameActive(false)
                    return prev
                }

                return { y: newY, velocity: newVelocity }
            })

            // Update pipes
            setPipes(prev => {
                let newPipes = prev.map(pipe => ({
                    ...pipe,
                    x: pipe.x - PIPE_SPEED
                }))

                // Remove off-screen pipes
                newPipes = newPipes.filter(pipe => pipe.x > -PIPE_WIDTH)

                // Add new pipe
                if (newPipes.length === 0 || newPipes[newPipes.length - 1].x < 400) {
                    const gapY = Math.random() * (400 - PIPE_GAP - 100) + 50
                    newPipes.push({
                        x: 800,
                        gapY: gapY,
                        scored: false
                    })
                }

                // Check collision and score
                newPipes.forEach(pipe => {
                    // Score
                    if (!pipe.scored && pipe.x + PIPE_WIDTH < 100) {
                        pipe.scored = true
                        setScore(s => s + 1)
                    }

                    // Collision
                    if (
                        100 + BIRD_SIZE > pipe.x &&
                        100 < pipe.x + PIPE_WIDTH &&
                        (bird.y < pipe.gapY || bird.y + BIRD_SIZE > pipe.gapY + PIPE_GAP)
                    ) {
                        setGameOver(true)
                        setGameActive(false)
                    }
                })

                return newPipes
            })
        }, 1000 / 60)

        return () => clearInterval(gameLoop)
    }, [gameActive, gameOver, bird.y])

    const handleRestart = () => {
        setBird({ y: 250, velocity: 0 })
        setPipes([])
        setScore(0)
        setGameOver(false)
        setGameActive(true)
    }

    return (
        <div className="flappybird-page">
            <GameContainer
                title="Flappy Bird 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="flappybird-game">
                    <FlappyBirdCanvas
                        bird={bird}
                        pipes={pipes}
                        birdSize={BIRD_SIZE}
                        pipeWidth={PIPE_WIDTH}
                        pipeGap={PIPE_GAP}
                    />

                    {!gameActive && !gameOver && (
                        <div className="game-overlay">
                            <h3>Click or Press SPACE</h3>
                            <p>Keep the bird flying!</p>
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

export default FlappyBird
