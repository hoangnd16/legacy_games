import { useState } from 'react'
import GameContainer from '../../components/GameContainer'
import TicTacToeCanvas from './TicTacToeCanvas'
import './TicTacToe.css'

const TicTacToe = () => {
    const [board, setBoard] = useState(Array(9).fill(null))
    const [isXNext, setIsXNext] = useState(true)
    const [winner, setWinner] = useState(null)
    const [winningLine, setWinningLine] = useState(null)

    const calculateWinner = (squares) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
            [0, 4, 8], [2, 4, 6] // diagonals
        ]

        for (let line of lines) {
            const [a, b, c] = line
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line }
            }
        }
        return null
    }

    const handleClick = (index) => {
        if (board[index] || winner) return

        const newBoard = [...board]
        newBoard[index] = isXNext ? 'X' : 'O'
        setBoard(newBoard)
        setIsXNext(!isXNext)

        const result = calculateWinner(newBoard)
        if (result) {
            setWinner(result.winner)
            setWinningLine(result.line)
        }
    }

    const handleRestart = () => {
        setBoard(Array(9).fill(null))
        setIsXNext(true)
        setWinner(null)
        setWinningLine(null)
    }

    const isBoardFull = board.every(cell => cell !== null)

    return (
        <div className="tictactoe-page">
            <GameContainer
                title="Tic-Tac-Toe 3D"
                onRestart={handleRestart}
                showScore={false}
            >
                <div className="tictactoe-game">
                    <div className="game-status">
                        {winner ? (
                            <h3>Winner: {winner}!</h3>
                        ) : isBoardFull ? (
                            <h3>It's a Draw!</h3>
                        ) : (
                            <h3>Next Player: {isXNext ? 'X' : 'O'}</h3>
                        )}
                    </div>

                    <TicTacToeCanvas
                        board={board}
                        onCellClick={handleClick}
                        winningLine={winningLine}
                    />
                </div>
            </GameContainer>
        </div>
    )
}

export default TicTacToe
