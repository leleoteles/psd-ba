import React from 'react';
import styles from './LeadershipBanner.module.css';
import bannerImg from '../assets/leadership-banner.png'; // Make sure this image exists or use placeholder

const LeadershipBanner = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <img src={bannerImg} alt="Força e Liderança - PSD Bahia" className={styles.fullBannerImage} />
            </div>
        </section>
    );
};

export default LeadershipBanner;
