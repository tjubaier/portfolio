import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects, selectedProjects, universityProjects } from '../../data/projects';
import ProjectCard from '../../components/ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.eyebrow}>SELECTED WORK</div>
        <h1>Selected projects</h1>
        <p>Projects across real-time communication, computer vision, game backends, recommendation systems, and University of Dhaka coursework.</p>
      </header>

      <section className={styles.section} aria-labelledby="selected-work-heading">
        <div className={styles.sectionHead}>
          <div className={styles.eyebrow}>PROFESSIONAL &amp; APPLIED</div>
          <h2 id="selected-work-heading">Core projects</h2>
        </div>
        <div className={styles.grid}>
          {selectedProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="university-projects" className={styles.section} aria-labelledby="university-projects-heading">
        <div className={styles.sectionHead}>
          <div className={styles.eyebrow}>UNIVERSITY OF DHAKA · CSEDU</div>
          <h2 id="university-projects-heading">University projects</h2>
          <p className={styles.sectionLead}>Coursework builds from my BSc (Hons.) in Computer Science, covering relational databases, software engineering design, Android UI prototyping, and embedded state modeling.</p>
        </div>
        <div className={styles.grid}>
          {universityProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <Link className={styles.back} to="/experience">Explore professional experience ↗</Link>
    </main>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) {
    return (
      <main className={styles.main}>
        <h1>Project not found</h1>
        <Link className={styles.back} to="/projects">Back to projects</Link>
      </main>
    );
  }
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const metaItems = [
    project.course && { label: 'Course', value: project.course },
    project.employer && { label: 'Company', value: project.employer },
    project.year && { label: 'Year', value: project.year },
    project.role && { label: 'Role', value: project.role },
    project.scope && { label: 'Scope', value: project.scope }
  ].filter(Boolean);

  return (
    <main className={styles.main}>
      <Link className={styles.back} to={project.group === 'university' ? '/projects#university-projects' : '/projects'}>
        ← All projects
      </Link>

      <header className={styles.header}>
        <div className={styles.eyebrow}>
          CASE STUDY · {project.group === 'university' ? 'UNIVERSITY OF DHAKA' : project.category}
        </div>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
      </header>

      <div className={styles.tags}>
        {project.stack.map(tag => <span key={tag}>{tag}</span>)}
      </div>

      {project.repoUrl && (
        <p className={styles.repoLine}>
          <a className={styles.back} href={project.repoUrl} target="_blank" rel="noreferrer">
            View repository on GitHub ↗
          </a>
        </p>
      )}

      {metaItems.length > 0 && (
        <section className={styles.metaGrid} aria-label="Project details">
          {metaItems.map(item => (
            <div className={styles.metaItem} key={item.label}>
              <small>{item.label}</small>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>
      )}

      <section className={styles.flow} aria-label="High-level project flow">
        <div className={styles.eyebrow}>HIGH-LEVEL FLOW</div>
        <div className={styles.flowSteps}>
          {project.flow.map((step, i) => (
            <React.Fragment key={step}>
              <div>
                <small>0{i + 1}</small>
                <strong>{step}</strong>
              </div>
              {i < project.flow.length - 1 && <span aria-hidden="true">→</span>}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className={styles.detailGrid}>
        <div>
          <div className={styles.eyebrow}>THE CONTEXT</div>
          <h2>Project overview</h2>
          <p>{project.context}</p>
        </div>
        <div>
          <div className={styles.eyebrow}>MY CONTRIBUTION</div>
          <h2>What I worked on</h2>
          <p>{project.contribution}</p>
        </div>
      </section>

      {project.highlights && project.highlights.length > 0 && (
        <section className={styles.highlights} aria-label="Key highlights and deliverables">
          <div className={styles.eyebrow}>KEY HIGHLIGHTS</div>
          <h2>What was built</h2>
          <ul>
            {project.highlights.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {project.diagrams && project.diagrams.length > 0 && (
        <section className={styles.diagrams} aria-label="Project diagrams">
          <div className={styles.eyebrow}>ARCHITECTURE &amp; DIAGRAMS</div>
          <h2>Design diagrams</h2>
          <div className={styles.diagramGrid}>
            {project.diagrams.map(diagram => (
              <figure key={diagram.src} className={styles.diagramCard}>
                <img src={diagram.src} alt={diagram.alt} loading="lazy" />
                <figcaption>{diagram.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {project.employer && (
        <p className={styles.credit}>
          Professional work · {project.employer} · Implementation details are summarized for confidentiality.
        </p>
      )}
      {project.note && (
        <p className={styles.credit}>{project.note}</p>
      )}

      <div className={styles.next}>
        <Link to={`/projects/${next.slug}`}>Next project · {next.name} ↗</Link>
        {project.group === 'university' && (
          <Link to="/about">Back to education &amp; skills ↗</Link>
        )}
      </div>
    </main>
  );
}
