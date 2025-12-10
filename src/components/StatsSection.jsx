import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion';
import styles from './StatsSection.module.css';

const AnimatedNumber = ({ value }) => {
    const ref = useRef(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const rounded = useTransform(springValue, (latest) => Math.round(latest));

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
};

const StatsSection = () => {
    const stats = [
        { count: 2, label: 'Senadores' },
        { count: 7, label: 'Deputados Federais', breakLabel: true },
        { count: 10, label: 'Deputados Estaduais', breakLabel: true },
        { count: 115, label: 'Prefeitos' },
        { count: 346, label: 'Vereadores' },
    ];

    return (
        <section className={styles.statsSection}>
            <div className={styles.contentContainer}>
                <motion.h2
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.titleGreen}>O </span>
                    <span className={styles.titleCustom}>PSD cresce </span>
                    <span className={styles.titleGreen}>junto com a Bahia!</span>
                </motion.h2>

                <div className={styles.cardsGrid}>
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
                        >
                            <div className={styles.number}>
                                <AnimatedNumber value={stat.count} />
                            </div>
                            <div className={styles.label}>
                                {stat.breakLabel ? (
                                    <>
                                        {stat.label.split(' ')[0]}<br />{stat.label.split(' ').slice(1).join(' ')}
                                    </>
                                ) : (
                                    stat.label
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Decorative bottom shape/wave */}
            <div className={styles.bottomDecoration}>
                <svg className={styles.waveSvg} viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path fill="#8CC63F" fillOpacity="1" d="M0,92 C500,92 800,75 1440,70 L1440,100 L0,100 Z"></path>
                    <path fill="#FFFFFF" fillOpacity="1" d="M0,100 L1440,100 L0,100Z" style={{ display: 'none' }}></path>
                </svg>
            </div>
        </section>
    );
};

export default StatsSection;
