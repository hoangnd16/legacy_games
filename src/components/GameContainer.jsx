import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './GameContainer.css'

const GameContainer = ({ children, title, score, onRestart, showScore = true }) => {
    const navigate = useNavigate()

    const handleExit = () => {
        navigate('/')
    }

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'Escape') {
                handleExit()
            }
        }

        window.addEventListener('keydown', handleKeyPress)
        return () => window.removeEventListener('keydown', handleKeyPress)
    }, [])

    return (
        <motion.div
            className="game-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Exit Button */}
            <motion.button
                className="exit-button"
                onClick={handleExit}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Thoát (ESC)"
            >
                ✕
            </motion.button>

            <div className="game-header">
                <h2 className="game-title">{title}</h2>
                {showScore && (
                    <div className="game-score">
                        <span className="score-label">Score:</span>
                        <span className="score-value">{score || 0}</span>
                    </div>
                )}
            </div>

            <div className="game-canvas-wrapper glass-card">
                {children}
            </div>

            <div className="game-controls">
                <motion.button
                    className="btn btn-primary"
                    onClick={onRestart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    🔄 Chơi Lại
                </motion.button>
            </div>
        </motion.div>
    )
}

export default GameContainer
