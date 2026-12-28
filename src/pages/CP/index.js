import React from 'react';
import FlowingTimeline from '../../components/FlowingTimeline';
import { Link } from 'react-router-dom';
import styles from './CP.module.css';

const PLATFORMS = [
  { name: 'Codeforces', logo: '/images/logos/codeforces-transparent.png', metrics: [['1871', 'Peak rating'], ['Expert', 'Title'], ['979', 'Solved']], url: 'https://codeforces.com/profile/psyre', tone: 'blue' },
  { name: 'CodeChef', logo: '/images/logos/codechef.svg', metrics: [['5★', 'Rating tier'], ['2119', 'Peak rating']], url: 'https://www.codechef.com/users/tasnimjubaier', tone: 'yellow' },
  { name: 'LeetCode', logo: '/images/logos/leetcode.svg', metrics: [['Top 1.77%', 'Global percentile'], ['632', 'Solved']], url: 'https://leetcode.com/u/tasnimjubaier', tone: 'coral' },
  { name: 'LightOJ', logo: '/images/logos/lightoj-transparent.png', metrics: [['152', 'Solved'], ['418', 'Submissions']], url: 'https://lightoj.com/user/tasnimjubaie', tone: 'lime' },
  { name: 'VJudge', metrics: [['356', 'Solved'], ['451', 'Attempted'], ['9082', 'Rank']], url: 'https://vjudge.net/user/TasnimJubaier', tone: 'blue' }
];

export default function Achievements() {
  return <main className={`${styles.main} pageShell`}>
    <header className={styles.header}>
      <div className={styles.eyebrow}>MATHEMATICS · PROGRAMMING · COMMUNITY</div>
      <h1 className="pageTitle">Achievements</h1>
      <p>A record of mathematics and physics Olympiads, programming contests, awards, and volunteer problem setting.</p>
    </header>
    <FlowingTimeline />
    <section className={styles.platformSection}>
      <div className={styles.eyebrow}>ONLINE PROFILES</div><h2>Online programming profiles</h2>
      <p>Ratings and solved-problem counts from my programming profiles.</p>
      <div className={styles.platformGrid}>{PLATFORMS.map(p => <article key={p.name} className={`${styles.platformCard} ${styles[p.tone]}`}>
        <div className={styles.platformTop}><div className={styles.platformLogo}>{p.logo ? <img src={p.logo} alt={`${p.name} logo`} loading="lazy" /> : <span aria-hidden="true">VJ</span>}</div><h3>{p.name}</h3>{p.url && <a href={p.url} target="_blank" rel="noreferrer">View profile <span aria-hidden="true">↗</span></a>}</div>
        <dl className={styles.platformMetrics}>{p.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </article>)}</div>
      <p className={styles.note}>Platform statistics were provided for this portfolio and may change over time.</p>
    </section>
    <Link className={styles.endLink} to="/experience">Explore professional experience ↗</Link>
  </main>;
}
