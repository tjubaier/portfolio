import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index }) {
  return <Link className={`${styles.card} ${styles[project.tone]}`} to={`/projects/${project.slug}`}>
    <div className={styles.top}><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
    <div className={styles.symbol} aria-hidden="true">{['⌘', '◎', '◇', '∑'][index % 4]}</div>
    <h3>{project.name}</h3>
    <p>{project.summary}</p>
    <div className={styles.bottom}><span>View case study</span><b aria-hidden="true">↗</b></div>
  </Link>;
}
