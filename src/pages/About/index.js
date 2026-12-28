import React from 'react';
import { Link } from 'react-router-dom';
import styles from './About.module.css';
import { universityProjects } from '../../data/projects';

const SKILL_COLUMNS = [
  [
    {
      title: 'Languages',
      accent: 'blue',
      items: ['Python', 'C++', 'C#', 'C', 'Lua', 'JavaScript', 'Kotlin', 'SQL / PL-SQL']
    },
    {
      title: 'Backend & systems',
      accent: 'coral',
      items: ['.NET', 'Janus WebRTC', 'RTSP', 'MQTT', 'Nakama', 'REST & RPC APIs', 'Oracle 11g', 'ARM Cortex-M4 / STM32', 'OS kernels & syscalls', 'UART bootloaders']
    },
    {
      title: 'UI & mobile',
      accent: 'yellow',
      items: ['Avalonia UI', 'WPF', 'JavaFX', 'Android (XML)']
    }
  ],
  [
    {
      title: 'AI & code evaluation',
      accent: 'lime',
      items: [
        'AI code evaluation',
        'Edge-case test design',
        'Failure-mode analysis',
        'Assistant review',
        'Computer vision',
        'AI model APIs'
      ]
    },
    {
      title: 'Foundations & problem solving',
      accent: 'blue',
      items: [
        'Algorithms',
        'Data structures',
        'Complexity analysis',
        'Mathematical reasoning',
        'Relational modeling (ERD / Schema)'
      ]
    },
    {
      title: 'Engineering & communication',
      accent: 'coral',
      items: [
        'SRS & SDD documentation',
        'Technical writing',
        'Testing & debugging',
        'OpenOCD & GDB',
        'Project coordination'
      ]
    }
  ]
];

const COURSEWORK = [
  'Operating Systems (DUOS / ARM Cortex-M4)',
  'Database Management Systems-I (CSE2211)',
  'Android Application Lab (CSE2216)',
  'Software Engineering (SRS / SDD)',
  'Data Structures & Algorithms',
  'Microcontroller Lab'
];

export default function About() {
  return (
    <main className={`${styles.main} pageShell`}>
      <header className={styles.header}>
        <div className={styles.eyebrow}>ABOUT ME</div>
        <div className={styles.introGrid}>
          <div><h1 className="pageTitle">About <em>me</em></h1></div>
          <div className={styles.bio}>
            <p>I’m <strong>Tasnim Jubaier</strong>, a software engineer based in Dhaka, Bangladesh, building toward useful products with software and AI.</p>
            <p>My background in <strong>mathematics Olympiads</strong> and <strong>competitive programming</strong> led me to study Computer Science at the <strong>University of Dhaka</strong>.</p>
            <p>Professionally, I’ve worked on real-time communication systems, computer vision integrations, game backends, and AI code evaluation. I’m particularly interested in algorithms and backend systems.</p>
          </div>
        </div>
      </header>

      <section className={styles.skillsSection} aria-labelledby="skills-title">
        <div className={styles.skillsHeader}>
          <div className={styles.eyebrow}>TECHNICAL BACKGROUND</div>
          <h2 id="skills-title">Skills &amp; <em>tools</em></h2>
          <p>Grouped by the areas I’ve actually worked in—from competitive programming and backend engineering to AI code evaluation and technical writing.</p>
        </div>
        <div className={styles.skillsBento}>
          {SKILL_COLUMNS.map((column, colIndex) => (
            <div className={styles.skillColumn} key={colIndex}>
              {column.map(group => (
                <div className={styles.skillGroup} key={group.title}>
                  <div className={styles.skillGroupHead}>
                    <span className={`${styles.skillDot} ${styles[group.accent]}`} aria-hidden="true" />
                    <h3>{group.title}</h3>
                  </div>
                  <div className={styles.skillPills}>
                    {group.items.map(item => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.educationSection} aria-labelledby="education-title">
        <div className={styles.education}>
          <span className={styles.eduMark}><img src="/images/logos/university-of-dhaka-crest.png" alt="University of Dhaka logo" loading="lazy" /></span>
          <div className={styles.eduContent}>
            <div className={styles.eyebrow}>EDUCATION</div>
            <h2 id="education-title">University of Dhaka</h2>
            <p>BSc (Hons.) in Computer Science · Department of Computer Science and Engineering</p>
          </div>
          <div className={styles.eduYear}>2017 — 2021</div>
        </div>

        <div className={styles.eduDetails}>
          <div className={styles.courseworkBlock}>
            <div className={styles.subEyebrow}>RELEVANT COURSEWORK</div>
            <div className={styles.coursePills}>
              {COURSEWORK.map(course => <span key={course}>{course}</span>)}
            </div>
          </div>

          <div className={styles.eduProjectsBlock}>
            <div className={styles.eduProjectsHead}>
              <div>
                <div className={styles.subEyebrow}>UNIVERSITY PROJECTS · CASE STUDIES</div>
                <h3>Projects built at CSEDU</h3>
              </div>
              <Link className={styles.inlineLink} to="/projects#university-projects">View all projects ↗</Link>
            </div>
            <div className={styles.eduProjectGrid}>
              {universityProjects.map(project => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className={`${styles.eduProjectCard} ${styles[project.tone]}`}
                >
                  <div className={styles.eduProjectMeta}>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h4>{project.name}</h4>
                  <p>{project.summary}</p>
                  <div className={styles.eduProjectFoot}>
                    <span>Read case study</span>
                    <b aria-hidden="true">↗</b>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.personalNote}>
        <div className={styles.noteGlyph} aria-hidden="true">∑</div>
        <div>
          <div className={styles.eyebrow}>COMMUNITY</div>
          <h2>Contest problem setting</h2>
          <p>I volunteered with the Bangladesh Mathematical Olympiad, developing problems and reviewing contestant papers. I also developed programming contest problems, including for Battle of Brains at the University of Dhaka.</p>
          <Link className={styles.communityLink} to="/achievements">View achievements ↗</Link>
        </div>
      </section>

      <div className={styles.nextLinks}>
        <Link to="/experience">Experience <span>↗</span></Link>
        <Link to="/contact">Contact <span>↗</span></Link>
      </div>
    </main>
  );
}
