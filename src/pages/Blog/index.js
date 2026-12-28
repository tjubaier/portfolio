import React from 'react';
import { Link, useParams } from 'react-router-dom';
import styles from './Blog.module.css';
import { blogPosts, getPost } from '../../data/blogPosts';
import NotFound from '../NotFound';

function PostCard({ post, featured = false }) {
  return <Link className={`${styles.postCard} ${featured ? styles.featured : ''}`} to={`/blog/${post.slug}`}>
    <div className={styles.cardTop}>
      <span className={styles.postTag}>{post.category}</span>
      <span className={styles.readTime}>{post.readTime}</span>
    </div>
    <h2>{post.title}</h2>
    <p>{post.excerpt}</p>
    <span className={styles.readLink}>Read article <span aria-hidden="true">↗</span></span>
  </Link>;
}

export function Blog() {
  const [featured, ...posts] = blogPosts;
  return <main className={`${styles.main} pageShell`}>
    <div className="pageEyebrow">NOTES FROM THE WORK</div>
    <h1 className="pageTitle">Writing on engineering, AI, and <em>making things useful.</em></h1>
    <p className={styles.intro}>Ideas shaped by software engineering, algorithmic problem solving, and the work of turning a practical problem into a product.</p>
    <section className={styles.listing} aria-label="Latest writing">
      <PostCard post={featured} featured />
      <div className={styles.grid}>{posts.map(post => <PostCard key={post.slug} post={post} />)}</div>
    </section>
  </main>;
}

export function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  return <main className={`${styles.main} pageShell`}>
    <article className={styles.article}>
      <Link className={styles.backLink} to="/blog">← All writing</Link>
      <header className={styles.articleHeader}>
        <span className={styles.postTag}>{post.category}</span>
        <h1>{post.title}</h1>
        <p className={styles.articleDek}>{post.excerpt}</p>
        <div className={styles.articleMeta}><span>{post.date}</span><span aria-hidden="true">·</span><span>{post.readTime}</span></div>
      </header>
      <div className={styles.articleBody}>
        {post.sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </div>
      <footer className={styles.articleFooter}>
        <p>Thanks for reading.</p>
        <Link to="/blog">Explore more writing ↗</Link>
      </footer>
    </article>
  </main>;
}

export default Blog;
