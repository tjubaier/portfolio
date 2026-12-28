import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();
  const requestedPath = `${location.pathname}${location.search}${location.hash}`;

  React.useEffect(() => {
    document.title = 'Page not found | Tasnim Jubaier';
    return () => { document.title = 'Tasnim Jubaier | Software Engineer, Applied AI & Product Builder'; };
  }, []);

  return <main className={`${styles.main} pageShell`}>
    <section className={styles.panel} aria-labelledby="not-found-title">
      <div className={styles.art} aria-hidden="true">
        <span className={styles.orbit} />
        <span className={styles.spark}>✳</span>
        <span className={styles.number}>404</span>
        <span className={styles.artLabel}>LOST IN THE FOLD</span>
      </div>
      <div className={styles.copy}>
        <div className={styles.eyebrow}><span /> PAGE NOT FOUND</div>
        <h1 id="not-found-title">Looks like this page took a <em>wrong turn.</em></h1>
        <p>The address may be out of date, or the page may have moved. Let’s get you back to something useful.</p>
        <div className={styles.actions}>
          <Link className={styles.homeButton} to="/">Back to home <span aria-hidden="true">↗</span></Link>
          <button className={styles.backButton} onClick={() => navigate(-1)}>Go back</button>
        </div>
        <div className={styles.path}>Requested address <code>{requestedPath}</code></div>
      </div>
    </section>
    <nav className={styles.suggestions} aria-label="Popular pages">
      <span>OR TAKE A LOOK AROUND</span>
      <Link to="/projects">Projects <span aria-hidden="true">↗</span></Link>
      <Link to="/experience">Experience <span aria-hidden="true">↗</span></Link>
      <Link to="/blog">Writing <span aria-hidden="true">↗</span></Link>
      <Link to="/contact">Contact <span aria-hidden="true">↗</span></Link>
    </nav>
  </main>;
}
