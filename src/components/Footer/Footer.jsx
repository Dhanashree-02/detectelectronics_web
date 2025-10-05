import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} DetectElectronics. All Rights Reserved.</p>
      <div className={styles.social}>
        {/* You can add social icons / links here */}
        <a href="#">LinkedIn</a>
        <a href="#">Twitter</a>
        <a href="#">Facebook</a>
      </div>
    </footer>
  );
}
