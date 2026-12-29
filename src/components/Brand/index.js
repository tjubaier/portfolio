import React from 'react';
import styles from './Brand.module.css';

export function Signature({ className = '' }) {
  return <span className={`${styles.art} ${styles.signature} ${className}`} aria-hidden="true">
    <img className={styles.light} src="/brand/signature-ink.svg" alt="" />
    <img className={styles.dark} src="/brand/signature-cream.svg" alt="" />
  </span>;
}

export function FoldMark({ className = '' }) {
  return <span className={`${styles.art} ${className}`} aria-hidden="true">
    <img className={styles.light} src="/brand/fold-light.svg" alt="" />
    <img className={styles.dark} src="/brand/fold-dark.svg" alt="" />
  </span>;
}
