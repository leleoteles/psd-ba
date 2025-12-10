import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './LeadersSection.module.css';
import placeholderImg from '../assets/hero-banner.png'; // Placeholder for leader avatars

const leaders = [
    { name: 'Angelo Coronel', image: placeholderImg, videoUrl: '#' },
    { name: 'Otto Alencar', image: placeholderImg, videoUrl: '#' },
    { name: 'Ivana Bastos', image: placeholderImg, videoUrl: '#' },
    { name: 'Angelo Filho', image: placeholderImg, videoUrl: '#' },
    { name: 'Antonio Brito', image: placeholderImg, videoUrl: '#' },
    { name: 'Otto Filho', image: placeholderImg, videoUrl: '#' },
    { name: 'Paulo Magalhães', image: placeholderImg, videoUrl: '#' },
    { name: 'Jusmari Oliveira', image: placeholderImg, videoUrl: '#' },
    { name: 'Claudia Oliveira', image: placeholderImg, videoUrl: '#' },
];

const LeadersSection = () => {
    const [selectedLeader, setSelectedLeader] = useState(null);

    return (
        <section className={styles.leadersSection}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>
                        Uma mensagem dos líderes do PSD, para você! <span className={styles.highlight}>Clique e assista.</span>
                    </h2>
                </motion.div>

                <div className={styles.leadersGrid}>
                    {leaders.map((leader, index) => (
                        <motion.div
                            key={index}
                            className={styles.leaderCard}
                            onClick={() => setSelectedLeader(leader)}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.avatarContainer}>
                                <div className={styles.storyRing}></div>
                                <img src={leader.image} alt={leader.name} className={styles.avatar} />
                                <div className={styles.playIcon}>▶</div>
                            </div>
                            <p className={styles.leaderName}>{leader.name}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedLeader && (
                    <motion.div
                        className={styles.modalOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedLeader(null)}
                    >
                        <motion.div
                            className={styles.modalContent}
                            initial={{ scale: 0.8, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className={styles.closeButton} onClick={() => setSelectedLeader(null)}>×</button>
                            <div className={styles.videoPlaceholder}>
                                <h3>Vídeo de {selectedLeader.name}</h3>
                                <p>(Video Player Placeholder)</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default LeadersSection;
