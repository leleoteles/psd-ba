import React from 'react';
import styles from './ContactSection.module.css';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactSection = () => {
    return (
        <section className={styles.section} id="contato">
            <h2 className={styles.title}>
                Faça parte do time que<br />
                mais cresce na Bahia!
            </h2>

            <div className={styles.card}>
                {/* Form Column */}
                <form className={styles.formColumn}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Nome</label>
                        <input type="text" placeholder="Seu nome completo" className={styles.input} />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>E-mail</label>
                        <input type="email" placeholder="seu@email.com" className={styles.input} />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Mensagem</label>
                        <textarea placeholder="Como podemos ajudar sua empresa?" className={styles.textarea}></textarea>
                    </div>

                    <button type="submit" className={styles.button}>Enviar Mensagem</button>
                </form>

                {/* Info Column */}
                <div className={styles.infoColumn}>
                    <h3 className={styles.infoTitle}>Informações de Contato</h3>

                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <Phone size={20} />
                        </div>
                        <div className={styles.infoContent}>
                            <span className={styles.infoLabel}>Telefone</span>
                            <span className={styles.infoText}>(71) 3000-0000</span>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <Mail size={20} />
                        </div>
                        <div className={styles.infoContent}>
                            <span className={styles.infoLabel}>E-mail</span>
                            <span className={styles.infoText}>contato@psdbahia.com.br</span>
                        </div>
                    </div>

                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <MapPin size={20} />
                        </div>
                        <div className={styles.infoContent}>
                            <span className={styles.infoLabel}>Endereço</span>
                            <span className={styles.infoText}>
                                Salvador, BA<br />
                                Brasil
                            </span>
                        </div>
                    </div>

                    <div className={styles.hoursCard}>
                        <h4 className={styles.hoursTitle}>Horário de Atendimento</h4>
                        <p className={styles.hoursText}>Segunda a Sexta: 9:00 - 18:00</p>
                        <p className={styles.hoursText}>Sábado: 9:00 - 13:00</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
