import React, { useRef, useState, useEffect } from 'react';
import { motion, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import styles from './ParliamentariansSection.module.css';
import bgSvg from '../assets/parliament-bg.svg';
import placeholderImg from '../assets/hero-banner.png'; // Re-import placeholderImg which was lost

// Placeholder data for 19 parliamentarians
const parliamentarians = [
    { name: 'Angelo Coronel', role: 'SENADOR', image: placeholderImg },
    { name: 'Otto Alencar', role: 'SENADOR', image: placeholderImg },
    { name: 'Ivana Bastos', role: 'DEPUTADA ESTADUAL', image: placeholderImg },
    { name: 'Angelo Filho', role: 'DEPUTADO FEDERAL', image: placeholderImg },
    { name: 'Antonio Brito', role: 'DEPUTADO FEDERAL', image: placeholderImg },
    { name: 'Otto Filho', role: 'DEPUTADO FEDERAL', image: placeholderImg },
    { name: 'Paulo Magalhães', role: 'DEPUTADO FEDERAL', image: placeholderImg },
    { name: 'Jusmari Oliveira', role: 'DEPUTADA ESTADUAL', image: placeholderImg },
    { name: 'Claudia Oliveira', role: 'DEPUTADA ESTADUAL', image: placeholderImg },
    // Adding generic placeholders to reach 19 total
    ...Array(10).fill({ name: 'Parlamentar PSD', role: 'DEPUTADO(A)', image: placeholderImg })
];

const ParliamentariansSection = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });
    const [isSenado, setIsSenado] = useState(true);

    // Transform scroll progress to horizontal movement
    // Moves from 0% to -85% (enough to show all items but keep the last one visible)
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-92%"]);

    useEffect(() => {
        return scrollYProgress.on("change", (latest) => {
            // Approx 15% scroll threshold to switch from Senators to Deputies
            if (latest > 0.15) {
                setIsSenado(false);
            } else {
                setIsSenado(true);
            }
        });
    }, [scrollYProgress]);

    return (
        <section ref={targetRef} className={styles.scrollSection}>
            <div className={styles.stickyContainer}>
                <img src={bgSvg} alt="Background" className={styles.backgroundImage} />

                <div className={styles.contentContainer}>
                    <div className={styles.textContainer}>
                        <h2 className={styles.title}>
                            O time que<br />
                            trabalha pela<br />
                            <AnimatePresence mode="wait">
                                {isSenado ? (
                                    <motion.span
                                        key="senado"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        style={{ display: 'inline-block' }}
                                    >
                                        Bahia no<br />
                                        Senado
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="camara"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        style={{ display: 'inline-block' }}
                                    >
                                        Bahia na<br />
                                        Câmara<br />
                                        dos<br />
                                        Deputados
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </h2>
                    </div>

                    <div className={styles.carouselContainer}>
                        <motion.div style={{ x }} className={styles.cardsTrack}>
                            {parliamentarians.map((p, index) => (
                                <div key={index} className={styles.card}>
                                    <div className={styles.imageWrapper}>
                                        <img src={p.image} alt={p.name} className={styles.image} />
                                    </div>
                                    <div className={styles.info}>
                                        <h3 className={styles.name}>{p.name}</h3>
                                        <p className={styles.role}>{p.role}</p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ParliamentariansSection;
