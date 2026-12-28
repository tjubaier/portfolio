import React from 'react';
import { Link } from 'react-router-dom';
import { FoldMark } from '../Brand';
import styles from './SiteFooter.module.css';

export default function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.identity}>
      <Link to="/" aria-label="Tasnim Jubaier home"><FoldMark className={styles.footerMark} /></Link>
      <span>© {new Date().getFullYear()} Tasnim Jubaier · Dhaka, Bangladesh</span>
    </div>
    <nav aria-label="Footer navigation">
      <Link to="/experience">Experience</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/blog">Writing</Link>
      <Link to="/achievements">Achievements</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </footer>;
}
