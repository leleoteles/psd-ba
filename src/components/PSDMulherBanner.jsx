import React from 'react';
import styles from './PSDMulherBanner.module.css';
import bannerImg from '../assets/psd-mulher-banner.png';

const PSDMulherBanner = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <img src={bannerImg} alt="PSD Mulher - Ivana Bastos" className={styles.fullBannerImage} />
            </div>
        </section>
    );
};

export default PSDMulherBanner;
