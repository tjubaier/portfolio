import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Work.module.css';

import { ROLES } from '../../data/experience';

export default function Experience() {
  return <main className={`${styles.main} pageShell`}>
    <header className={styles.pageHeader}>
      <div className={styles.eyebrow}>PROFESSIONAL EXPERIENCE</div>
      <h1 className="pageTitle">Professional <em>experience</em></h1>
      <p>My experience includes software engineering, AI code evaluation, and coordinating product development and deployment.</p>
      <nav className={styles.jumpNav} aria-label="Experience sections">
        {ROLES.map(job => <a key={job.company} href={`#${job.company.split(' ')[0].toLowerCase()}`}>{job.company.split(' ')[0]} ↓</a>)}
        <Link to="/projects">Projects ↗</Link>
      </nav>
    </header>
    <section className={styles.roleList} aria-label="Professional experience">
      {ROLES.map(job => <article id={job.company.split(' ')[0].toLowerCase()} className={`${styles.roleCard} ${styles[job.tone]}`} key={job.company}>
        <div className={styles.roleSide}>
          <span className={styles.roleLabel}>{job.label}</span>
          <div className={styles.roleIdentity}>
            <div className={styles.roleIdentityText}>
              <h2 className={styles.roleCompany}>{job.company}</h2>
              <div className={styles.roleName}>{job.role}</div>
              <div className={styles.dates}>{job.dates}</div>
              <div className={styles.location}>{job.location || 'Remote'}</div>
            </div>
            <div className={styles.companyLogo}><img className={job.logoFit === 'mark' ? styles.markOnly : undefined} src={job.logo} alt={job.logoAlt} loading="lazy" /></div>
          </div>
        </div>
        <div className={styles.roleDetails}>
          <p className={styles.roleIntro}>{job.intro}</p>
          <ul>{job.bullets.map(item => <li key={item}>{item}</li>)}</ul>
          <div className={styles.tags}>{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          {job.projects && <div className={styles.projectLinks}><b>Related projects</b>
            <Link to="/projects/commchat-calls">Commchat Calls ↗</Link>
            <Link to="/projects/smart-city-monitoring">Smart City Monitoring ↗</Link>
          </div>}
        </div>
      </article>)}
    </section>
    <div className={styles.nextLink}><Link to="/projects">Explore selected projects ↗</Link><Link to="/contact">Contact me ↗</Link></div>
  </main>;
}
