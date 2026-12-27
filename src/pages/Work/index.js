import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Work.module.css';

import { ROLES } from '../../data/experience';

export default function Experience() {
  return <main className={styles.main}>
    <header className={styles.pageHeader}>
      <div className={styles.eyebrow}>PROFESSIONAL EXPERIENCE</div>
      <h1>Professional <em>experience</em></h1>
      <p>My experience includes software engineering, AI code evaluation, and coordinating product development and deployment.</p>
      <nav className={styles.jumpNav} aria-label="Experience sections">
        {ROLES.map(job => <a key={job.company} href={`#${job.company.split(' ')[0].toLowerCase()}`}>{job.company.split(' ')[0]} ↓</a>)}
        <Link to="/projects">Projects ↗</Link>
      </nav>
    </header>
    <section className={styles.roleList} aria-label="Professional experience">
      {ROLES.map((job, index) => <article id={job.company.split(' ')[0].toLowerCase()} className={`${styles.roleCard} ${styles[job.tone]}`} key={job.company}>
        <div className={styles.roleSide}>
          <span className={styles.roleNumber}>0{index + 1} / EXPERIENCE</span>
          <span className={styles.roleLabel}>{job.label}</span>
          <h2 className={styles.roleCompany}>{job.company}</h2>
          <div className={styles.roleName}>{job.role}</div>
          <div className={styles.dates}>{job.dates}</div>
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
    <section className={styles.reviewDemo}>
      <div className={styles.demoBadge}>ILLUSTRATIVE EXAMPLE</div>
      <div className={styles.demoGrid}>
        <div><div className={styles.eyebrow}>HOW I REVIEW CODE</div><h2>Code review example</h2></div>
        <div className={styles.demoBody}><p>This example shows how a binary-search loop can miss the final candidate.</p><p>For example, searching for 3 in [1, 3] can return −1 if the loop stops when the two bounds meet. The final candidate still needs checking.</p><p>I trace the bounds, test the counterexample, and explain the correction. This example is synthetic and independent of employer work.</p></div>
      </div>
      <pre className={styles.codeSample}><code>{`def search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`}</code></pre>
    </section>
    <div className={styles.nextLink}><Link to="/projects">Explore selected projects ↗</Link><Link to="/contact">Contact me ↗</Link></div>
  </main>;
}
