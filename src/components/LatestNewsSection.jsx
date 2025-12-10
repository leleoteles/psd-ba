import React from 'react';
import styles from './LatestNewsSection.module.css';
import placeholderImg from '../assets/hero-banner.png';

const newsData = [
    {
        id: 1,
        tag: 'Noticias • PSD Bahia',
        title: 'Castro Alves inaugura creche municipal com presença do senador Otto Alencar',
        date: '04 de novembro de 2025',
        image: placeholderImg
    },
    {
        id: 2,
        tag: 'Noticias • PSD Bahia',
        title: 'Castro Alves inaugura creche municipal com presença do senador Otto Alencar',
        date: '04 de novembro de 2025',
        image: placeholderImg
    },
    {
        id: 3,
        tag: 'Noticias • PSD Bahia',
        title: 'Castro Alves inaugura creche municipal com presença do senador Otto Alencar',
        date: '04 de novembro de 2025',
        image: placeholderImg
    },
    {
        id: 4,
        tag: 'Noticias • PSD Bahia',
        title: 'Castro Alves inaugura creche municipal com presença do senador Otto Alencar',
        date: '04 de novembro de 2025',
        image: placeholderImg
    }
];

const LatestNewsSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>Últimas notícias</h2>
                <div className={styles.line}></div>
            </div>

            <div className={styles.contentGrid}>
                {/* News List */}
                <div className={styles.newsList}>
                    {newsData.map((news) => (
                        <div key={news.id} className={styles.newsCard}>
                            <div className={styles.newsImageWrapper}>
                                <img src={news.image} alt={news.title} className={styles.newsImage} />
                            </div>
                            <div className={styles.newsContent}>
                                <div>
                                    <div className={styles.newsTag}>{news.tag}</div>
                                    <h3 className={styles.newsTitle}>{news.title}</h3>
                                </div>
                                <span className={styles.newsDate}>{news.date}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Banner */}
                <div className={styles.banner}>
                    <div className={styles.bannerImageWrapper}>
                        <img src={placeholderImg} alt="Jovem" className={styles.bannerImage} />
                    </div>
                    <div className={styles.bannerContent}>
                        <span className={styles.bannerTextSmall}>Faça parte do</span>
                        <span className={styles.bannerTextLarge}>PSD Jovem</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatestNewsSection;
