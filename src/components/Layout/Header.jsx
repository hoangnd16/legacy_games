import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Header.css'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    const menuItems = [
        { name: 'Home', path: '/' },
        { name: 'Snake', path: '/snake' },
        { name: 'Tetris', path: '/tetris' },
        { name: 'Pac-Man', path: '/pacman' },
        { name: 'Space Invaders', path: '/space-invaders' },
        { name: 'Breakout', path: '/breakout' },
        { name: 'Pong', path: '/pong' },
        { name: 'Flappy Bird', path: '/flappy-bird' },
        { name: '2048', path: '/2048' },
        { name: 'Minesweeper', path: '/minesweeper' },
        { name: 'Tic-Tac-Toe', path: '/tic-tac-toe' },
    ]

    return (
        <motion.header
            className="header"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            <div className="header-container container">
                <Link to="/" className="header-logo">
                    <motion.div
                        className="logo-icon"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                    >
                        🎮
                    </motion.div>
                    <span className="logo-text">Legacy Games</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="header-nav desktop-nav">
                    {menuItems.map((item, index) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <motion.span
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                {item.name}
                            </motion.span>
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>

                {/* Mobile Navigation */}
                <motion.nav
                    className={`header-nav mobile-nav ${isMenuOpen ? 'open' : ''}`}
                    initial={{ opacity: 0, x: '100%' }}
                    animate={{
                        opacity: isMenuOpen ? 1 : 0,
                        x: isMenuOpen ? 0 : '100%'
                    }}
                    transition={{ duration: 0.3 }}
                >
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                </motion.nav>
            </div>
        </motion.header>
    )
}

export default Header
