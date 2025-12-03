import { useState, useEffect, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import SpaceInvadersCanvas from './SpaceInvadersCanvas'
import './SpaceInvaders.css'

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 600
const PLAYER_SIZE = 40
const ENEMY_SIZE = 30
const BULLET_SIZE = 5
const BULLET_SPEED = 7
const ENEMY_SPEED = 2

const SpaceInvaders = () => {
    const [player, setPlayer] = useState({ x: CANVAS_WIDTH / 2 - PLAYER_SIZE / 2, y: CANVAS_HEIGHT - 80 })
    const [enemies, setEnemies] = useState([])
    const [bullets, setBullets] = useState([])
    const [score, setScore] = useState(0)
    const [lives, setLives] = useState(3)
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [gameWon, setGameWon] = useState(false)
    const [keys, setKeys] = useState({})

    const initEnemies = useCallback(() => {
        const newEnemies = []
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 8; col++) {
                newEnemies.push({
                    x: col * 80 + 80,
                    y: row * 60 + 50,
                    alive: true
                })
            }
        }
        setEnemies(newEnemies)
    }, [])

    useEffect(() => {
        initEnemies()
    }, [initEnemies])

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
            // Move player
            setPlayer(prev => {
                let newX = prev.x
                if (keys['ArrowLeft']) newX -= 5
                if (keys['ArrowRight']) newX += 5
                return {
                    ...prev,
                    x: Math.max(0, Math.min(CANVAS_WIDTH - PLAYER_SIZE, newX))
                }
            })

            // Shoot bullet
            if (keys[' ']) {
                setBullets(prev => {
                    const now = Date.now()
                    // Rate limit shooting
                    if (prev.length === 0 || now - prev[prev.length - 1].time > 300) {
                        return [...prev, { x: player.x + PLAYER_SIZE / 2, y: player.y, time: now }]
                    }
                    return prev
                })
            }

            // Move bullets
            setBullets(prev => {
                const newBullets = prev
                    .map(b => ({ ...b, y: b.y - BULLET_SPEED }))
                    .filter(b => b.y > 0)

                return newBullets
            })

            // Move enemies
            setEnemies(prev => {
                const alive = prev.filter(e => e.alive)
                if (alive.length === 0) {
                    setGameWon(true)
                    setGameActive(false)
                    return prev
                }

                const newEnemies = prev.map(e => ({
                    ...e,
                    x: e.x + Math.sin(Date.now() / 1000) * ENEMY_SPEED,
                    y: e.y + 0.3
                }))

                // Check if enemies reached bottom
                if (newEnemies.some(e => e.alive && e.y > CANVAS_HEIGHT - 100)) {
                    setGameOver(true)
                    setGameActive(false)
                }

                return newEnemies
            })

            // Check collisions
            setBullets(prevBullets => {
                let newBullets = [...prevBullets]

                setEnemies(prevEnemies => {
                    const newEnemies = [...prevEnemies]

                    newBullets = newBullets.filter(bullet => {
                        for (let enemy of newEnemies) {
                            if (
                                enemy.alive &&
                                bullet.x >= enemy.x &&
                                bullet.x <= enemy.x + ENEMY_SIZE &&
                                bullet.y >= enemy.y &&
                                bullet.y <= enemy.y + ENEMY_SIZE
                            ) {
                                enemy.alive = false
                                setScore(s => s + 10)
                                return false // Remove bullet
                            }
                        }
                        return true
                    })

                    return newEnemies
                })

                return newBullets
            })
        }, 1000 / 60)

        return () => clearInterval(gameLoop)
    }, [gameActive, gameOver, gameWon, keys, player])

    const handleRestart = () => {
        setPlayer({ x: CANVAS_WIDTH / 2 - PLAYER_SIZE / 2, y: CANVAS_HEIGHT - 80 })
        initEnemies()
        setBullets([])
        setScore(0)
        setLives(3)
        setGameOver(false)
        setGameWon(false)
        setGameActive(true)
    }

    return (
        <div className="spaceinvaders-page">
            <GameContainer
                title="Space Invaders 3D"
                score={score}
                onRestart={handleRestart}
            >
                <div className="spaceinvaders-game">
                    <div className="game-info">
                        <div className="lives-display">
                            Lives: {'🚀'.repeat(lives)}
                        </div>
                    </div>

                    <SpaceInvadersCanvas
                        player={player}
                        enemies={enemies}
                        bullets={bullets}
                        canvasWidth={CANVAS_WIDTH}
                        canvasHeight={CANVAS_HEIGHT}
                    />

                    {!gameActive && !gameOver && !gameWon && (
                        <div className="game-overlay">
                            <h3>Press SPACE to Start</h3>
                            <p>← → Move | SPACE Shoot</p>
                        </div>
                    )}

                    {gameWon && (
                        <div className="game-overlay game-won">
                            <h3>Victory!</h3>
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

export default SpaceInvaders
