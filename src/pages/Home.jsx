import { motion } from 'framer-motion'
import GameCard from '../components/Layout/GameCard'
import ParticleBackground from '../components/ParticleBackground'
import './Home.css'

const Home = () => {
    const games = [
        {
            title: 'Snake',
            path: '/snake',
            icon: '🐍',
            color: 'linear-gradient(135deg, #10b981, #059669)',
            description: 'Rắn săn mồi cổ điển với hiệu ứng neon 3D'
        },
        {
            title: 'Tetris',
            path: '/tetris',
            icon: '🧱',
            color: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            description: 'Xếp gạch huyền thoại với blocks 3D và particle effects'
        },
        {
            title: 'Pac-Man',
            path: '/pacman',
            icon: '👻',
            color: 'linear-gradient(135deg, #f59e0b, #d97706)',
            description: 'Ăn đậu tránh ma trong mê cung 3D isometric'
        },
        {
            title: 'Space Invaders',
            path: '/space-invaders',
            icon: '🚀',
            color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            description: 'Bắn tàu vũ trụ với laser effects và star field 3D'
        },
        {
            title: 'Breakout',
            path: '/breakout',
            icon: '🏓',
            color: 'linear-gradient(135deg, #ec4899, #db2777)',
            description: 'Phá gạch với physics 3D và particle explosions'
        },
        {
            title: 'Pong',
            path: '/pong',
            icon: '🎾',
            color: 'linear-gradient(135deg, #06b6d4, #0891b2)',
            description: 'Bóng bàn kinh điển với neon glow effects'
        },
        {
            title: 'Flappy Bird',
            path: '/flappy-bird',
            icon: '🐦',
            color: 'linear-gradient(135deg, #14b8a6, #0d9488)',
            description: 'Chim bay với depth parallax và 3D pipes'
        },
        {
            title: '2048',
            path: '/2048',
            icon: '🔢',
            color: 'linear-gradient(135deg, #f97316, #ea580c)',
            description: 'Ghép số với 3D tiles và merge animations'
        },
        {
            title: 'Minesweeper',
            path: '/minesweeper',
            icon: '💣',
            color: 'linear-gradient(135deg, #ef4444, #dc2626)',
            description: 'Dò mìn với 3D grid và reveal effects'
        },
        {
            title: 'Tic-Tac-Toe',
            path: '/tic-tac-toe',
            icon: '⭕',
            color: 'linear-gradient(135deg, #a855f7, #9333ea)',
            description: 'Cờ caro với holographic board 3D'
        }
    ]

    return (
        <motion.main
            className="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <ParticleBackground />

            <div className="home-container container">
                {/* Hero Section */}
                <motion.section
                    className="hero-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="hero-title">Legacy Games</h1>
                    <p className="hero-subtitle">
                        10 game offline cổ điển được tái hiện với đồ họa 3D hiện đại
                    </p>
                    <div className="hero-badges">
                        <span className="badge">✨ 3D Graphics</span>
                        <span className="badge">🎮 10 Games</span>
                        <span className="badge">📱 Mobile Friendly</span>
                    </div>
                </motion.section>

                {/* Games Grid */}
                <section className="games-section">
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Chọn Game Để Chơi
                    </motion.h2>

                    <div className="games-grid">
                        {games.map((game, index) => (
                            <GameCard
                                key={game.path}
                                title={game.title}
                                path={game.path}
                                icon={game.icon}
                                color={game.color}
                                description={game.description}
                                index={index}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </motion.main>
    )
}

export default Home
