import React from 'react';
import styles from './Footer.module.css';
import logo from '../assets/images/footer_logo.png';
import { Instagram, Facebook, Twitter } from 'lucide-react'; // Using Lucide icons as placeholders

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.logoColumn}>
                    <img src={logo} alt="PSD Bahia" className={styles.logo} />
                </div>

                <div className={styles.mainContent}>
                    <div className={styles.linksRow}>
                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>Acesso Rápido</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#" className={styles.link}>Home</a></li>
                                <li><a href="#" className={styles.link}>Destaques</a></li>
                                <li><a href="#" className={styles.link}>Notícias</a></li>
                            </ul>
                        </div>

                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>Nosso time</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#" className={styles.link}>Senadores</a></li>
                                <li><a href="#" className={styles.link}>Deputados Federais</a></li>
                                <li><a href="#" className={styles.link}>Deputados Estaduais</a></li>
                            </ul>
                        </div>

                        <div className={styles.column}>
                            <h3 className={styles.columnTitle}>Institucional</h3>
                            <ul className={styles.linkList}>
                                <li><a href="#" className={styles.link}>Downloads</a></li>
                                <li><a href="#" className={styles.link}>Filie-se</a></li>
                                <li><a href="#" className={styles.link}>Eleições 2024</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className={styles.socialRow}>
                        <span className={styles.socialLabel}>Acompanhe nossas redes sociais:</span>
                        <div className={styles.icons}>
                            <div className={styles.icon}>
                                <Instagram size={20} />
                            </div>
                            <div className={styles.icon}>
                                <Facebook size={20} />
                            </div>
                            <div className={styles.icon}>
                                <Twitter size={20} />
                            </div>
                        </div>
                        <div className={styles.line}></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
