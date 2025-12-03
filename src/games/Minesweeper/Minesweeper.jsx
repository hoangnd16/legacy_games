import { useState, useCallback } from 'react'
import GameContainer from '../../components/GameContainer'
import MinesweeperCanvas from './MinesweeperCanvas'
import './Minesweeper.css'

const GRID_SIZE = 10
const MINE_COUNT = 15

const Minesweeper = () => {
    const [grid, setGrid] = useState([])
    const [gameActive, setGameActive] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [gameWon, setGameWon] = useState(false)
    const [flaggedCount, setFlaggedCount] = useState(0)

    const initializeGrid = useCallback(() => {
        const newGrid = Array(GRID_SIZE).fill(null).map(() =>
            Array(GRID_SIZE).fill(null).map(() => ({
                isMine: false,
                isRevealed: false,
                isFlagged: false,
                neighborMines: 0
            }))
        )

        // Place mines
        let minesPlaced = 0
        while (minesPlaced < MINE_COUNT) {
            const row = Math.floor(Math.random() * GRID_SIZE)
            const col = Math.floor(Math.random() * GRID_SIZE)

            if (!newGrid[row][col].isMine) {
                newGrid[row][col].isMine = true
                minesPlaced++
            }
        }

        // Calculate neighbor mines
        for (let row = 0; row < GRID_SIZE; row++) {
            for (let col = 0; col < GRID_SIZE; col++) {
                if (!newGrid[row][col].isMine) {
                    let count = 0
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            const newRow = row + dr
                            const newCol = col + dc
                            if (
                                newRow >= 0 && newRow < GRID_SIZE &&
                                newCol >= 0 && newCol < GRID_SIZE &&
                                newGrid[newRow][newCol].isMine
                            ) {
                                count++
                            }
                        }
                    }
                    newGrid[row][col].neighborMines = count
                }
            }
        }

        setGrid(newGrid)
        setGameActive(true)
        setFlaggedCount(0)
    }, [])

    const revealCell = useCallback((row, col) => {
        if (!gameActive || gameOver || gameWon) return

        setGrid(prevGrid => {
            const newGrid = prevGrid.map(r => r.map(c => ({ ...c })))
            const cell = newGrid[row][col]

            if (cell.isRevealed || cell.isFlagged) return prevGrid

            if (cell.isMine) {
                // Game over - reveal all mines
                newGrid.forEach(r => r.forEach(c => {
                    if (c.isMine) c.isRevealed = true
                }))
                setGameOver(true)
                setGameActive(false)
                return newGrid
            }

            // Flood fill for empty cells
            const reveal = (r, c) => {
                if (
                    r < 0 || r >= GRID_SIZE ||
                    c < 0 || c >= GRID_SIZE ||
                    newGrid[r][c].isRevealed ||
                    newGrid[r][c].isFlagged ||
                    newGrid[r][c].isMine
                ) return

                newGrid[r][c].isRevealed = true

                if (newGrid[r][c].neighborMines === 0) {
                    for (let dr = -1; dr <= 1; dr++) {
                        for (let dc = -1; dc <= 1; dc++) {
                            reveal(r + dr, c + dc)
                        }
                    }
                }
            }

            reveal(row, col)

            // Check win
            const allSafeCellsRevealed = newGrid.every((r, ri) =>
                r.every((c, ci) => c.isMine || c.isRevealed)
            )

            if (allSafeCellsRevealed) {
                setGameWon(true)
                setGameActive(false)
            }

            return newGrid
        })
    }, [gameActive, gameOver, gameWon])

    const toggleFlag = useCallback((row, col) => {
        if (!gameActive || gameOver || gameWon) return

        setGrid(prevGrid => {
            const newGrid = prevGrid.map(r => r.map(c => ({ ...c })))
            const cell = newGrid[row][col]

            if (cell.isRevealed) return prevGrid

            cell.isFlagged = !cell.isFlagged
            setFlaggedCount(prev => prev + (cell.isFlagged ? 1 : -1))

            return newGrid
        })
    }, [gameActive, gameOver, gameWon])

    const handleRestart = () => {
        setGameOver(false)
        setGameWon(false)
        initializeGrid()
    }

    return (
        <div className="minesweeper-page">
            <GameContainer
                title="Minesweeper 3D"
                onRestart={handleRestart}
                showScore={false}
            >
                <div className="minesweeper-game">
                    <div className="game-stats">
                        <div className="stat">
                            💣 Mines: {MINE_COUNT}
                        </div>
                        <div className="stat">
                            🚩 Flags: {flaggedCount}
                        </div>
                    </div>

                    <MinesweeperCanvas
                        grid={grid}
                        onCellClick={revealCell}
                        onCellRightClick={toggleFlag}
                    />

                    {grid.length === 0 && (
                        <div className="game-overlay">
                            <h3>Ready to Play!</h3>
                            <p>Left click to reveal, Right click to flag</p>
                            <button className="btn btn-primary" onClick={initializeGrid}>
                                Start Game
                            </button>
                        </div>
                    )}

                    {gameWon && (
                        <div className="game-overlay game-won">
                            <h3>You Win!</h3>
                            <p>All mines cleared successfully!</p>
                            <button className="btn btn-primary" onClick={handleRestart}>
                                Play Again
                            </button>
                        </div>
                    )}

                    {gameOver && (
                        <div className="game-overlay game-over">
                            <h3>Boom! 💥</h3>
                            <p>You hit a mine!</p>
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

export default Minesweeper
