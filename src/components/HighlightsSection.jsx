import React from 'react';
import { motion } from 'framer-motion';
import styles from './HighlightsSection.module.css';
import placeholderMain from '../assets/hero-banner.png'; // Using hero as placeholder for now
import destaquePrincipal from '../assets/destaque-principal.png';

const NewsCard = ({ image, title, isLarge = false }) => {
    return (
        <motion.div
            className={`${styles.newsCard} ${isLarge ? styles.largeCard : styles.smallCard}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            <div className={styles.imageContainer}>
                <img src={image} alt="News Thumbnail" className={styles.image} />
                <div className={styles.overlay} />
            </div>
            <div className={styles.content}>
                <h3 className={isLarge ? styles.largeTitle : styles.smallTitle}>
                    {title}
                </h3>
            </div>
        </motion.div>
    );
};

const HighlightsSection = () => {
    const mainNews = {
        title: "PSD Bahia: 115 prefeitos(as) eleitos(as), uma liderança incontestável.",
        image: destaquePrincipal
    };

    const sideNews = [
        {
            title: "Castro Alves inaugura creche municipal com presença do senador Otto Alencar",
            image: placeholderMain // Placeholder for the school building image
        },
        {
            title: "Castro Alves inaugura creche municipal com presença do senador Otto Alencar",
            image: placeholderMain
        }
    ];

    return (
        <section className={styles.highlightsSection}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.sectionTitle}>Destaques</h2>
                    <div className={styles.titleLine}></div>
                </motion.div>

                <div className={styles.grid}>
                    <div className={styles.mainColumn}>
                        <NewsCard image={mainNews.image} title={mainNews.title} isLarge={true} />
                    </div>
                    <div className={styles.sideColumn}>
                        {sideNews.map((news, index) => (
                            <NewsCard key={index} image={news.image} title={news.title} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HighlightsSection;
