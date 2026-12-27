import React from 'react';
import FlowingTimeline from '../../components/FlowingTimeline';
import { Link } from 'react-router-dom';
import styles from './CP.module.css';

const PLATFORMS = [
  { name: 'Codeforces', logo: '/images/logos/codeforces-transparent.png', stat: '1871', label: 'Peak rating · Expert', detail: '979 problems solved', url: 'https://codeforces.com/profile/psyre', tone: 'blue' },
  { name: 'CodeChef', logo: '/images/logos/codechef.svg', stat: '5★', label: 'Five-star rating', detail: 'Peak rating 2119', url: 'https://www.codechef.com/users/tasnimjubaier', tone: 'yellow' },
  { name: 'LeetCode', logo: '/images/logos/leetcode.svg', stat: 'Top 2.04%', label: 'Global percentile', detail: '611 problems solved', url: 'https://leetcode.com/u/tasnimjubaier', tone: 'coral' },
  { name: 'LightOJ', logo: '/images/logos/lightoj-transparent.png', stat: '152', label: 'Problems solved', detail: 'Online judge', tone: 'lime' }
];

export default function Achievements() {
  return <main className={styles.main}>
    <header className={styles.header}>
      <div className={styles.eyebrow}>MATHEMATICS · PROGRAMMING · COMMUNITY</div>
      <h1>Achievements</h1>
      <p>A record of mathematics and physics Olympiads, programming contests, awards, and volunteer problem setting.</p>
    </header>
    <FlowingTimeline />
    <section className={styles.platformSection}>
      <div className={styles.eyebrow}>ONLINE PROFILES</div><h2>Online programming profiles</h2>
      <p>Ratings and solved-problem counts from my programming profiles.</p>
      <div className={styles.platformGrid}>{PLATFORMS.map(p => <article key={p.name} className={`${styles.platformCard} ${styles[p.tone]}`}>
        <div className={styles.platformTop}><div className={styles.platformLogo}><img src={p.logo} alt={`${p.name} logo`} /></div><h3>{p.name}</h3>{p.url && <a href={p.url} target="_blank" rel="noreferrer">Profile ↗</a>}</div>
        <strong>{p.stat}</strong><span>{p.label}</span><small>{p.detail}</small>
      </article>)}</div>
      <p className={styles.note}>Platform statistics were provided for this portfolio and may change over time.</p>
    </section>
    <Link className={styles.endLink} to="/experience">Explore professional experience ↗</Link>
  </main>;
}
