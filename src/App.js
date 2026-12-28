import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Contact from './pages/Contact';
import { Blog, BlogPost } from './pages/Blog';
import Achievements from './pages/CP';
import { Projects, ProjectDetail } from './pages/Projects';
import NotFound from './pages/NotFound';
import { useLocation } from 'react-router-dom';
import { projects } from './data/projects';
import { getPost } from './data/blogPosts';


const SITE_URL = 'https://tasnimjubaier.space';
const PAGE_META = {
  '/': ['Software Engineer, Applied AI & Product Builder', 'Tasnim Jubaier is a software engineer in Dhaka, Bangladesh, working across real-time systems, computer vision, applied AI, and product development.'],
  '/about': ['About Tasnim Jubaier | Software Engineer', 'Learn about Tasnim Jubaier, a software engineer in Dhaka with experience in real-time communication, computer vision, and applied AI.'],
  '/experience': ['Experience | Tasnim Jubaier', 'Software engineering experience across real-time communication, AI-assisted code evaluation, and product development.'],
  '/work': ['Experience | Tasnim Jubaier', 'Software engineering experience across real-time communication, AI-assisted code evaluation, and product development.'],
  '/projects': ['Projects | Tasnim Jubaier', 'Selected software projects in real-time communication, computer vision, game backends, and product engineering.'],
  '/blog': ['Engineering & AI Writing | Tasnim Jubaier', 'Notes on software engineering, applied AI, algorithmic problem solving, and building useful products.'],
  '/achievements': ['Achievements | Tasnim Jubaier', 'Competitive programming and mathematics achievements from Tasnim Jubaier.'],
  '/cp': ['Achievements | Tasnim Jubaier', 'Competitive programming and mathematics achievements from Tasnim Jubaier.'],
  '/contact': ['Contact | Tasnim Jubaier', 'Contact Tasnim Jubaier about software engineering, applied AI, and product development.'],
};

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
    const postMatch = pathname.match(/^\/blog\/([^/]+)\/?$/);
    const project = projectMatch && projects.find(item => item.slug === projectMatch[1]);
    const post = postMatch && getPost(postMatch[1]);
    const isMissing = pathname !== '/' && !PAGE_META[pathname] && !project && !post;
    const title = project ? `${project.name} | Projects by Tasnim Jubaier` : post ? `${post.title} | Tasnim Jubaier` : isMissing ? 'Page not found | Tasnim Jubaier' : (PAGE_META[pathname] || PAGE_META['/'])[0];
    const description = project ? project.summary : post ? post.excerpt : (PAGE_META[pathname] || PAGE_META['/'])[1];
    document.title = title;
    const setMeta = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value);
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `${SITE_URL}${pathname}`);
    setMeta('link[rel="canonical"]', 'href', `${SITE_URL}${pathname}`);
    setMeta('meta[name="robots"]', 'content', isMissing ? 'noindex,follow' : 'index,follow,max-image-preview:large');
  }, [pathname]);
  return null;
}

function RouteScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeColor = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const preventImageDrag = event => {
    if (event.target instanceof HTMLImageElement) event.preventDefault();
  };

  return (
    <div onDragStartCapture={preventImageDrag}>
    <BrowserRouter>
      <RouteMetadata />
      <RouteScroll />
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Work />} />
        <Route path="/work" element={<Work />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/cp" element={<Achievements />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </BrowserRouter>
    </div>
  );
}

export default App;
