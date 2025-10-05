import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import heroImg from '../../assets/images/hero.jfif';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <img src={heroImg} alt="Hero" className={styles.bgImage} />
      <div className={styles.overlay}></div>
      <motion.div
        className={styles.content}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className={styles.title}>Leading Telecom & Electronics Solutions</h1>
        <p className={styles.subtitle}>Innovative, Reliable & Professional</p>
        <a href="/contact" className={styles.cta}>Get in Touch</a>
      </motion.div>
    </section>
  );
}
