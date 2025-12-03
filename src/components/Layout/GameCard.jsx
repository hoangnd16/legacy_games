import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './GameCard.css'

const GameCard = ({ title, path, icon, color, description, index }) => {
    return (
        <motion.div
            className="game-card-wrapper"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: 'easeOut'
            }}
            whileHover={{ y: -10 }}
        >
            <Link to={path} className="game-card glass-card">
                <div className="game-card-bg" style={{ background: color }}></div>

                <div className="game-card-content">
                    <motion.div
                        className="game-card-icon"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    >
                        {icon}
                    </motion.div>

                    <h3 className="game-card-title">{title}</h3>
                    <p className="game-card-description">{description}</p>

                    <motion.button
                        className="game-card-btn btn btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Chơi Ngay
                    </motion.button>
                </div>

                <div className="game-card-shine"></div>
            </Link>
        </motion.div>
    )
}

export default GameCard
