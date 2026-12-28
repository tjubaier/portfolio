import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { projects } from '../../data/projects';
import { ROLES } from '../../data/experience';
import ProjectCard from '../../components/ProjectCard';
import { Signature } from '../../components/Brand';
import ContactForm from '../../components/ContactForm';
import { blogPosts } from '../../data/blogPosts';

const PROOF = [
  { value: '1871', label: 'Peak rating', title: 'Codeforces', detail: 'Expert · 979 solved', tone: 'blue', logo: '/images/logos/codeforces-transparent.png', logoAlt: 'Codeforces logo' },
  { value: '#14', label: 'Dhaka Regional finish', title: 'ICPC', detail: '2019 · DU_Crackplatoon', tone: 'yellow', logo: '/images/logos/icpc-dhaka-regional-transparent.png', logoAlt: 'ICPC Dhaka Regional logo' },
  { value: '2×', label: 'National winner', title: 'Bangladesh Math Olympiad', detail: 'BDMO', tone: 'coral', logo: '/images/logos/bangladesh-math-olympiad.png', logoAlt: 'Bangladesh Math Olympiad logo' },
  { value: '5×', label: 'Regional champion', title: 'Bangladesh Math Olympiad', detail: 'BDMO', tone: 'lime', logo: '/images/logos/bangladesh-math-olympiad.png', logoAlt: 'Bangladesh Math Olympiad logo' },
];

const ROLE_SUMMARIES = {
  Turing: 'Evaluated AI-generated code and built tests for edge cases.',
  'TigerIT Bangladesh Ltd.': 'Developed real-time communication and AI-integrated monitoring features.',
  SuperAnnotate: 'Reviewed programming assistants and wrote reference solutions.',
  Outlier: 'Reviewed generated code for data structures and algorithms tasks.',
  CodeMarshal: 'Authored foundational C programming articles for eshikkha.net.'
};

const PILLAR_TONES = ['pillarBlue', 'pillarCoral', 'pillarLime', 'pillarCoral', 'pillarYellow'];

const FEATURED = ['smart-city-monitoring', 'commchat-calls', 'game-server']
  .map(slug => projects.find(project => project.slug === slug));

export default function Home() {
  return <main className={`${styles.main} pageShell`}>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1 className={styles.heroSignature}><span className={styles.visuallyHidden}>Tasnim Jubaier</span><Signature /></h1>
        <div className={styles.heroRole}><span className={styles.eyebrowDot} /> SOFTWARE ENGINEER · APPLIED AI · PRODUCT BUILDING</div>
        <p className={styles.heroIntro}>I’m a software engineer based in Dhaka, Bangladesh. My work spans real-time communication, computer vision, and evaluating AI-generated code.</p>
        <p className={styles.heroIntro}>I’m building toward useful products that bring strong engineering to practical problems.</p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} to="/experience">View experience <span>↗</span></Link>
          <Link className={styles.secondaryButton} to="/contact">Contact me</Link>
        </div>
      </div>
      <div className={styles.portraitStage}>
        <div className={styles.portraitShape} />
        <div className={styles.portraitFrame}>
          <img className={styles.portrait} src="/images/profile/tasnim-jubaier-professional.webp" alt="Tasnim Jubaier" fetchPriority="high" />
        </div>
        <div className={styles.portraitNote}><span>Based in</span><b>Dhaka, Bangladesh</b></div>
        <span className={styles.portraitStar} aria-hidden="true">✳</span>
      </div>
    </section>

    <section className={styles.currentChapter} aria-label="Current direction">
      <div className={styles.currentAside}>
        <div className={styles.currentKicker}>NOW &amp; NEXT</div>
        <ul className={styles.currentTopics}>
          <li>Software engineering</li>
          <li>AI training</li>
          <li>Product building</li>
        </ul>
      </div>
      <div className={styles.currentBody}>
        <h2>Building useful products with software and AI.</h2>
        <p>Alongside product work, I’m open to contract AI training projects with teams such as micro1. I bring software engineering experience and algorithmic depth to that work, and this portfolio will grow with the products I build.</p>
        <Link to="/projects" className={styles.currentLink}>Explore product work ↗</Link>
      </div>
    </section>

    <section className={styles.throughline}>
      <div className={styles.throughlineHeader}>
        <div className={styles.eyebrow}>WORK HISTORY</div><h2>Professional experience</h2>
        <Link className={styles.underLink} to="/experience">View all experience ↗</Link>
      </div>
      <div className={styles.pillarGrid}>{ROLES.map((job, index) => <article key={job.company} className={`${styles.pillar} ${styles[PILLAR_TONES[index % PILLAR_TONES.length]]}`}>
        <span className={styles.pillarLogo}><img className={job.logoFit === 'mark' ? styles.markOnly : undefined} src={job.logo} alt={job.logoAlt} loading="lazy" /></span>
        <div className={styles.pillarContent}>
          <h3>{job.company} · {job.role}</h3><small>{job.dates}</small><p>{ROLE_SUMMARIES[job.company]}</p>
        </div>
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
        <div className={styles.proofTop}><span className={`${styles.proofLogo} ${item.logo.includes('bangladesh-math-olympiad') ? styles.bdmoLogo : ''}`}><img src={item.logo} alt={item.logoAlt} loading="lazy" /></span><span className={styles.proofTitle}>{item.title}</span></div>
        <div className={styles.proofMetric}><strong>{item.value}</strong><span>{item.label}</span></div>
        <small className={styles.proofDetail}>{item.detail}</small>
      </article>)}</div>
      <Link className={styles.underLink} to="/achievements">View achievement timeline ↗</Link>
    </section>

    <section className={styles.writing} aria-labelledby="writing-title">
      <div className={styles.writingIntro}>
        <div className={styles.eyebrow}>NOTES FROM THE WORK</div>
        <h2 id="writing-title">Ideas worth sharing.</h2>
        <p>Writing on engineering, applied AI, and building useful products.</p>
        <Link className={styles.underLink} to="/blog">Visit the blog ↗</Link>
      </div>
      <div className={styles.writingList}>
        {blogPosts.slice(0, 2).map(post => <Link className={styles.writingCard} to={`/blog/${post.slug}`} key={post.slug}>
          <span className={styles.writingTag}>{post.category}</span>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className={styles.writingRead}>Read article ↗</span>
        </Link>)}
      </div>
    </section>

    <div className={styles.contactSection}><ContactForm /></div>
  </main>;
}
