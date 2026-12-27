import React from 'react';
import { Link } from 'react-router-dom';
import styles from './About.module.css';

const GROUPS = [
  { title: 'Programming', items: ['Python', 'C++', 'C#', 'Lua', 'JavaScript'] },
  { title: 'Foundations', items: ['Algorithms', 'Data structures', 'Complexity analysis', 'Mathematical reasoning'] },
  { title: 'AI and evaluation', items: ['AI code evaluation', 'Programming assistant review', 'Computer vision', 'AI model APIs'] },
  { title: 'Systems and tools', items: ['WebRTC', 'Janus', 'RTSP', 'SQL', 'Nakama'] },
];

export default function About() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.eyebrow}>ABOUT ME</div>
        <div className={styles.introGrid}>
          <div><h1>About <em>me</em></h1></div>
          <div className={styles.bio}>
            <p>I’m Tasnim Jubaier, a software engineer and AI code evaluator based in Dhaka, Bangladesh.</p>
            <p>My background in mathematics Olympiads and competitive programming led me to study Computer Science at the University of Dhaka.</p>
            <p>Professionally, I’ve worked on real-time communication systems, computer vision integrations, game backends, and AI code evaluation. I’m particularly interested in algorithms and backend systems.</p>
          </div>
        </div>
      </header>

      <section className={styles.education}>
        <div className={styles.eduYear}>2017 — 2021</div>
        <div><div className={styles.eyebrow}>EDUCATION</div><h2>University of Dhaka</h2><p>BSc (Hons.) in Computer Science</p></div>
        <span className={styles.eduMark}>CS</span>
      </section>

      <section className={styles.skillsSection}>
        <div className={styles.skillsHeader}><div className={styles.eyebrow}>TECHNICAL BACKGROUND</div><h2>Skills &amp; tools</h2></div>
        <div className={styles.skillGroups}>{GROUPS.map(group => <div className={styles.skillGroup} key={group.title}><h3>{group.title}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section className={styles.personalNote}>
        <div className={styles.noteGlyph} aria-hidden="true">∑</div>
        <div><div className={styles.eyebrow}>COMMUNITY</div><h2>Contest problem setting</h2>
          <p>I volunteered with the Bangladesh Mathematical Olympiad, developing problems and reviewing contestant papers. I also developed programming contest problems, including for Battle of Brains at the University of Dhaka.</p>
          <Link className={styles.communityLink} to="/achievements">View achievements ↗</Link>
        </div>
      </section>

      <div className={styles.nextLinks}><Link to="/experience">Experience <span>↗</span></Link><Link to="/contact">Contact <span>↗</span></Link></div>
    </main>
  );
}
