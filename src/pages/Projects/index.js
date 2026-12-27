import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../../data/projects';
import ProjectCard from '../../components/ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  return <main className={styles.main}>
    <header className={styles.header}><div className={styles.eyebrow}>SELECTED WORK</div><h1>Selected projects</h1><p>Projects in real-time communication, computer vision, game backends, and recommendation systems.</p></header>
    <div className={styles.grid}>{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    <Link className={styles.back} to="/experience">Explore professional experience ↗</Link>
  </main>;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <main className={styles.main}><h1>Project not found</h1><Link to="/projects">Back to projects</Link></main>;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return <main className={styles.main}>
    <Link className={styles.back} to="/projects">← All projects</Link>
    <header className={styles.header}><div className={styles.eyebrow}>CASE STUDY · {project.category}</div><h1>{project.name}</h1><p>{project.summary}</p></header>
    <div className={styles.tags}>{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    <section className={styles.flow} aria-label="High-level project flow">
      <div className={styles.eyebrow}>HIGH-LEVEL FLOW</div>
      <div className={styles.flowSteps}>{project.flow.map((step, i) => <React.Fragment key={step}><div><small>0{i + 1}</small><strong>{step}</strong></div>{i < 2 && <span aria-hidden="true">→</span>}</React.Fragment>)}</div>
    </section>
    <section className={styles.detailGrid}>
      <div><div className={styles.eyebrow}>THE CONTEXT</div><h2>Project overview</h2><p>{project.context}</p></div>
      <div><div className={styles.eyebrow}>MY CONTRIBUTION</div><h2>What I worked on</h2><p>{project.contribution}</p></div>
    </section>
    {project.employer && <p className={styles.credit}>Professional work · {project.employer} · Implementation details are summarized for confidentiality.</p>}
    <div className={styles.next}><Link to={`/projects/${next.slug}`}>Next project · {next.name} ↗</Link></div>
  </main>;
}
