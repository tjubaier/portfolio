import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styles from './Nav.module.css';
import { FoldMark } from '../Brand';

const ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/achievements', label: 'Achievements' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' }
];

export default function Nav({ theme, toggleTheme }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <header className={styles.header}>
    <NavLink to="/" className={styles.brand} aria-label="Tasnim Jubaier home" onClick={() => setOpen(false)}>
      <FoldMark className={styles.brandMark} />
    </NavLink>
    <nav id="main-navigation" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Main navigation">
      {ITEMS.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'}
        onClick={() => setOpen(false)}
        className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>{item.label}</NavLink>)}
    </nav>
    <div className={styles.actions}>
      <button className={styles.themeButton} onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
        {theme === 'dark' ? '☼' : '◐'}
      </button>
      <button className={styles.menuButton} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation">
        {open ? 'Close' : 'Menu'}
      </button>
    </div>
  </header>;
}
