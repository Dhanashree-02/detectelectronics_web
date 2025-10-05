import React from 'react';
import styles from './About.module.css';
import aboutImg from '../../assets/images/about.jfif';

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.text}>
        <h2>About Us</h2>
        <p>
          We specialize in telecom infrastructure, electronic solutions, and professional services.
          Our mission is to deliver cutting-edge technology, unmatched quality, and trusted support.
        </p>
      </div>
      <div className={styles.imageWrapper}>
        <img src={aboutImg} alt="About" className={styles.image} />
      </div>
    </section>
  );
}
