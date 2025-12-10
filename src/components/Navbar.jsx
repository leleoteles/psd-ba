import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Navbar.module.css';
import logoImg from '../assets/images/upload_1.png';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <nav className={styles.navbar}>
            <motion.div
                className={styles.logoContainer}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <img src={logoImg} alt="PSD55" className={styles.logo} />
            </motion.div>

            {/* Desktop Links */}
            <ul className={`${styles.navLinks} ${styles.desktopOnly}`}>
                {['Home', 'Notícias', 'Parlamentares', 'Prefeituras', 'Downloads'].map((item, index) => (
                    <motion.li
                        key={item}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <a href={`#${item.toLowerCase()}`} className={styles.navLink}>
                            {item}
                        </a>
                    </motion.li>
                ))}
            </ul>

            <motion.button
                className={`${styles.ctaButton} ${styles.desktopOnly}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Filie-se
            </motion.button>

            {/* Hamburger Icon */}
            <div className={styles.hamburger} onClick={toggleMobileMenu}>
                <div className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ''}`}></div>
                <div className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ''}`}></div>
                <div className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ''}`}></div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className={styles.mobileMenu}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ul className={styles.mobileNavLinks}>
                            {['Home', 'Notícias', 'Parlamentares', 'Prefeituras', 'Downloads'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className={styles.navLink} onClick={toggleMobileMenu}>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <button className={styles.ctaButton} onClick={toggleMobileMenu}>
                            Filie-se
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className={styles.borderBottom}></div>
        </nav>
    );
};

export default Navbar;
