import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { projects } from '../../data/projects';
import { ROLES } from '../../data/experience';
import ProjectCard from '../../components/ProjectCard';
import { Signature } from '../../components/Brand';
import ContactForm from '../../components/ContactForm';

const PROOF = [
  { value: '5×', label: 'BDMO regional champion', detail: '2012–2016', tone: 'lime' },
  { value: '1st', label: 'BDMO national champion', detail: '2015', tone: 'coral' },
  { value: '1871', label: 'Codeforces peak rating', detail: 'Expert · 979 solved', tone: 'blue' },
  { value: '#14', label: 'ICPC Dhaka Regional', detail: '2019 · DU_Crackplatoon', tone: 'yellow' },
];

const ROLE_SUMMARIES = {
  Turing: 'Evaluated AI-generated code and built tests for edge cases.',
  'TigerIT Bangladesh Ltd.': 'Developed real-time communication and AI-integrated monitoring features.',
  SuperAnnotate: 'Reviewed programming assistants and wrote reference solutions.',
  Outlier: 'Reviewed generated code for data structures and algorithms tasks.'
};

const FEATURED = ['smart-city-monitoring', 'commchat-calls', 'game-server']
  .map(slug => projects.find(project => project.slug === slug));

export default function Home() {
  return <main className={styles.main}>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1 className={styles.heroSignature}><span className={styles.visuallyHidden}>Tasnim Jubaier</span><Signature /></h1>
        <div className={styles.heroRole}><span className={styles.eyebrowDot} /> SOFTWARE ENGINEER · AI CODE EVALUATOR</div>
        <p className={styles.heroIntro}>I’m a software engineer based in Dhaka, Bangladesh. My work includes real-time communication systems, computer vision integrations, and AI code evaluation.</p>
        <p className={styles.heroIntro}>I’m currently exploring opportunities in AI training, code evaluation, and software engineering.</p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} to="/experience">View experience <span>↗</span></Link>
          <Link className={styles.secondaryButton} to="/contact">Contact me</Link>
        </div>
      </div>
      <div className={styles.portraitStage}>
        <div className={styles.portraitShape} />
        <img className={styles.portrait} src="/tasnim-jubaier-portrait.jpg" alt="Tasnim Jubaier" />
        <div className={styles.portraitNote}><span>Based in</span><b>Dhaka, Bangladesh</b></div>
        <span className={styles.portraitStar} aria-hidden="true">✳</span>
      </div>
    </section>

    <section className={styles.currentChapter}>
      <div className={styles.currentKicker}>CURRENT FOCUS</div>
      <div className={styles.currentBody}>
        <h2>AI code evaluation</h2>
        <p>At Turing, I evaluated AI-generated solutions in Python, C++, and JavaScript. I identified failure modes, reported fixes, and developed test patterns for edge cases.</p>
        <Link to="/experience#turing" className={styles.currentLink}>Turing experience ↗</Link>
      </div>
      <div className={styles.currentMark} aria-hidden="true">∑</div>
    </section>

    <section className={styles.throughline}>
      <div className={styles.throughlineHeader}>
        <div className={styles.eyebrow}>WORK HISTORY</div><h2>Professional experience</h2>
        <Link className={styles.underLink} to="/experience">View all experience ↗</Link>
      </div>
      <div className={styles.pillarGrid}>{ROLES.map((job, index) => <article key={job.company} className={`${styles.pillar} ${styles[['pillarBlue','pillarCoral','pillarLime','pillarCoral'][index]]}`}>
        <span className={styles.pillarNumber}>0{index + 1}</span>
        <h3>{job.company} · {job.role}</h3><small>{job.dates}</small><p>{ROLE_SUMMARIES[job.company]}</p>
      </article>)}</div>
    </section>

    <section className={styles.selected} aria-labelledby="selected-title">
      <div className={styles.sectionIntro}><div className={styles.eyebrow}>PROJECTS</div>
        <h2 id="selected-title">Selected projects</h2>
        <p>Examples of my work in computer vision, real-time communication, and game backends.</p>
      </div>
      <div className={styles.projectGrid}>{FEATURED.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      <Link className={styles.underLink} to="/projects">View all projects ↗</Link>
    </section>

    <section className={styles.proof} aria-labelledby="proof-title">
      <div className={styles.sectionIntro}>
        <div className={styles.eyebrow}>COMPETITIVE PROGRAMMING &amp; MATHEMATICS</div>
        <h2 id="proof-title">Selected achievements</h2>
      </div>
      <div className={styles.proofGrid}>{PROOF.map(item => <article className={`${styles.proofCard} ${styles[item.tone]}`} key={item.label}>
        <strong>{item.value}</strong><span>{item.label}</span><small>{item.detail}</small>
      </article>)}</div>
      <Link className={styles.underLink} to="/achievements">View achievement timeline ↗</Link>
    </section>

    <div className={styles.contactSection}><ContactForm /></div>
  </main>;
}
