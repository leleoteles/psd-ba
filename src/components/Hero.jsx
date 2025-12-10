import React from 'react';
import styles from './Hero.module.css';
import heroBanner from '../assets/hero-banner.png';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.imageContainer}>
                <img
                    src={heroBanner}
                    alt="PSD - O partido que mais trabalha pela Bahia"
                    className={styles.bannerImage}
                />
            </div>
        </section>
    );
};

export default Hero;
