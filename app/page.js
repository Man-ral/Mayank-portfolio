'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, BarChart3, BrainCircuit, Code2, Database, Github, Mail, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';

const Interactive3DScene = dynamic(() => import('../components/Interactive3DScene'), {
  ssr: false,
  loading: () => <div className="interactive-scene-loading" aria-hidden="true" />,
});

const projects = [
  { title: 'Pahaadwatch', type: 'AI/ML · Geospatial', description: 'A Himalayan landslide susceptibility model for Uttarakhand and nearby Himachal Pradesh, with experimental three-day risk prediction. Research prototype; not an operational warning system.', technologies: ['Python', 'FastAPI', 'scikit-learn', 'Next.js', 'Leaflet'], image: '/projects/landslide.svg', splineScene: null, sceneType: 'landslide', github: 'https://github.com/Man-ral/Pahaadwatch', liveDemo: null, featured: true, number: '01', note: 'Himalayan susceptibility modeling' },
  { title: 'Fake News Detector', type: 'NLP · Machine Learning', description: 'An educational news-text classifier using TF-IDF and Logistic Regression, with model comparisons, evaluation metrics, SQLite prediction history, and CSV export. It classifies learned patterns; it does not verify claims.', technologies: ['Python', 'Flask', 'scikit-learn', 'TF-IDF', 'SQLite'], image: '/projects/news.svg', splineScene: null, sceneType: 'fakeNews', github: 'https://github.com/mayank1manral-byte/Fake-news-detector-', liveDemo: null, number: '02', note: 'Classification · evaluation · history' },
  { title: 'Pahad Radio', type: 'Web · Audio · Interactive', description: 'A mountain-inspired listening experience with Pahadi music, ambient sounds, time-based atmosphere, and animated 3D visuals.', technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'], image: '/projects/radio.svg', splineScene: null, sceneType: 'radio', github: 'https://github.com/Man-ral/Pahad-radio', liveDemo: 'https://pahad-radio.vercel.app/', number: '03', note: 'Music and atmosphere from Uttarakhand' },
  { title: 'Naveen Mobiles', type: 'Local Business · Mobile Shop', description: 'A website for Naveen Mobile Shop in Chaukhutiya, Uttarakhand, showcasing its phones and accessories, repair services, shop photos, and directions.', technologies: ['Next.js', 'React', 'Tailwind CSS'], image: '/projects/mobiles.svg', splineScene: null, sceneType: 'mobiles', github: 'https://github.com/Man-ral/Naveen-mobiles', liveDemo: null, number: '04', note: 'Mobile sales · accessories · repairs' },
  { title: 'Job Finder', type: 'AI Agents · MCP', description: 'An intelligent job-search assistant built around MCP workflows to discover relevant opportunities and organize results.', technologies: ['MCP', 'AI Agents', 'Python'], image: '/projects/jobs.svg', splineScene: null, sceneType: 'jobFinder', github: 'https://github.com/Man-ral/job-tracker-mcp', liveDemo: null, number: '05', note: 'Discover · organize · apply' },
];
const skills = ['Python', 'Java', 'React', 'Next.js', 'Node.js', 'MongoDB', 'scikit-learn', 'TensorFlow'];
const githubProfileUrl = 'https://github.com/Man-ral';
const contactEmail = 'mayank1manral@gmail.com';

function validProfileUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.split('/').filter(Boolean).length === 1 ? url.href.replace(/\/$/, '') : null;
  } catch { return null; }
}

function validRepositoryUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.split('/').filter(Boolean).length >= 2 ? url.href.replace(/\/$/, '') : null;
  } catch { return null; }
}

function validDemoUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

function ProjectCard({ project, index, reduceMotion }) {
  const [flipped, setFlipped] = useState(false);
  const githubUrl = validRepositoryUrl(project.github);
  const demoUrl = validDemoUrl(project.liveDemo);
  const toggle = () => setFlipped((value) => !value);
  const stopFlip = (event) => event.stopPropagation();
  return <motion.article className={`project-card project-${index + 1}${project.featured ? ' project-card-featured' : ''}${flipped ? ' is-flipped' : ''}`} initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: reduceMotion ? 0 : .5, delay: reduceMotion ? 0 : (index % 2) * .1 }} onClick={toggle} onKeyDown={(event) => { if (event.target.closest('a,button')) return; if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } }} role="button" tabIndex={0} aria-pressed={flipped} aria-label={`${project.title}: ${flipped ? 'show project visual' : 'show project details'}`}>
    <div className="project-flipper">
      <div className="project-face project-front"><div className="project-image"><img className="scene-poster-fallback" src={project.image} alt="" loading="lazy"/><Interactive3DScene sceneType={project.sceneType} splineScene={project.splineScene} label={`${project.title} project visualization`} /><span className="project-index">SELECTED WORK&nbsp; / &nbsp;{project.number}</span><span className="project-image-note">{project.note}</span><span className="project-image-arrow"><ArrowUpRight size={18}/></span><span className="project-flip-hint">TAP TO EXPLORE</span></div><div className="project-front-title"><span>{project.type}</span><h3>{project.title}</h3></div></div>
      <div className="project-face project-back"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions">{githubUrl && <a onClick={stopFlip} className="project-github" href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}><Github size={15}/> GitHub</a>}{demoUrl && <a onClick={stopFlip} className="project-demo" href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open the live ${project.title} demo`}>Live Demo <ArrowUpRight size={14}/></a>}</div><span className="project-back-hint">CLICK TO RETURN</span></div>
    </div>
  </motion.article>;
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const reduceMotion = useReducedMotion();
  const profileUrl = validProfileUrl(githubProfileUrl);

  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => {
    const sections = ['home', 'projects', 'about', 'skills', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return <main>
    <div className="ambient" aria-hidden="true"><div className="ambient-grid"/><div className="ambient-glow glow-top"/><div className="ambient-glow glow-bottom"/></div>
    <nav className="nav"><a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M<span>.</span></span><span>Mayank Manral<small>ENGINEER · BUILDER</small></span></a>
      <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>{[['home','Home'],['projects','Work'],['about','About'],['skills','Toolkit'],['contact','Contact']].map(([id,label]) => <a key={id} className={active === id ? 'nav-active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}</div>
      <div className="nav-actions">{profileUrl ? <a className="github-profile-link" href={profileUrl} target="_blank" rel="noopener noreferrer" aria-label="Visit Mayank Manral on GitHub"><Github size={17}/></a> : <span className="github-profile-link github-profile-unset" role="img" aria-label="GitHub profile URL has not been provided" title="GitHub profile URL not provided"><Github size={17}/></span>}<button className="theme-button" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button></div>
    </nav>

    <section id="home" className="hero section-shell">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
        <div className="eyebrow"><span className="status-dot"/> SOFTWARE · DATA · INTELLIGENCE <span className="eyebrow-rule"/></div>
        <p className="hero-kicker">Hello, I’m</p><h1>Mayank<br/><span>Manral<span className="period">.</span></span></h1>
        <p className="hero-role">Software · AI/ML · Data Science</p>
        <p className="hero-intro">I build thoughtful software and data-driven tools for real-world problems. Curious by nature, grounded in engineering, always learning.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a><a className="button button-quiet" href="#contact">Let’s talk <ArrowDownRight size={16}/></a></div>
        <div className="hero-meta"><span>BASED IN INDIA</span><span>BUILDING WITH INTENT</span></div>
      </motion.div>
      <motion.div className="hero-scene" initial={{ opacity: 0, scale: reduceMotion ? 1 : .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .12 }}><Interactive3DScene sceneType="identity" hero label="Developer identity illustration with a data network"/><img className="hero-portrait" src="/images/mayank-stylized.png" alt="Portrait of Mayank Manral"/><div className="hero-identity-tag"><b>MM</b><span>ENGINEER / BUILDER</span></div><div className="scene-label"><span>FIG. 01</span><span>DEVELOPER IDENTITY</span></div></motion.div>
      <a className="scroll-cue" href="#projects"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    </section>

    <div className="metrics section-shell"><div className="metrics-intro"><span className="eyebrow-small">A LITTLE ABOUT MY WORK</span><p>Curiosity turned<br/>into things that work.</p></div><div className="metric"><Code2/><strong>05<span>+</span></strong><small>Projects built</small></div><div className="metric"><Database/><strong>10K<span>+</span></strong><small>Data points processed</small></div><div className="metric"><BrainCircuit/><strong>02<span>+</span></strong><small>ML projects</small></div></div>

    <section id="projects" className="projects-section section-shell"><div className="section-heading"><div><span className="eyebrow-small">01 — SELECTED WORK</span><h2>Ideas, made <em>real.</em></h2></div><p>A selection of projects across intelligent systems, data, and the web.</p></div><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} reduceMotion={reduceMotion}/>)}</div></section>

    <section id="about" className="about-section section-shell"><div className="about-heading"><span className="eyebrow-small">02 — THE PERSON BEHIND THE WORK</span><h2>Curious about<br/>how things <em>connect.</em></h2><div className="about-orbit"><span>BUILD</span><i/><span>LEARN</span><i/><span>REPEAT</span></div></div><div className="about-content"><p className="about-lead">A developer and data enthusiast drawn to the space where software, AI, and the real world meet.</p><p>I enjoy turning ideas into useful software, experimenting with machine learning, and learning across development, data, and AI. The best work starts with a good question and gets better through iteration.</p><div className="journey"><div className="journey-line"/><article><span>EDUCATION</span><h3>MCA (AI-DS)</h3><p>Graphic Era University</p></article><article><span>FOCUS AREAS</span><h3>AI · ML · Data</h3><p>Software and intelligent systems</p></article><article><span>CURRENTLY EXPLORING</span><h3>MCP · Advanced ML</h3><p>System design · DSA (Java)</p></article></div></div></section>

    <section id="skills" className="skills-section section-shell"><div className="section-heading"><div><span className="eyebrow-small">03 — THE TOOLKIT</span><h2>Tools I <em>think with.</em></h2></div><p>A growing toolkit for building, exploring, and making sense of complex ideas.</p></div><div className="skills-grid">{skills.map((skill, index) => <motion.div className="skill-card" key={skill} whileHover={reduceMotion ? {} : { y: -3 }} transition={{ type: 'spring', stiffness: 260 }}><div className="skill-number">0{index + 1}</div><div className="skill-icon">{[<Code2 key="code"/>,<Database key="db"/>,<Sparkles key="spark"/>,<BarChart3 key="chart"/>][index % 4]}</div><span>{skill}</span><ArrowUpRight className="skill-arrow" size={15}/></motion.div>)}</div><div className="skill-footnote"><span className="status-dot"/> ALWAYS LEARNING, ALWAYS BUILDING</div></section>

    <section id="contact" className="contact-section section-shell"><div className="contact-decoration"><div className="contact-ring ring-a"/><div className="contact-ring ring-b"/><span>LET’S MAKE<br/>SOMETHING<br/>MATTER.</span></div><div className="contact-copy"><span className="eyebrow-small">04 — YOUR TURN</span><h2>Have a good<br/>problem to <em>solve?</em></h2><p>Have an idea, an opportunity, or a question? I’d love to hear from you.</p><a className="button button-primary" href={`mailto:${contactEmail}`}>Start a conversation <Mail size={16}/></a><div className="contact-email">{contactEmail}</div></div></section>
    <footer className="footer section-shell"><a className="footer-brand" href="#home">M<span>.</span> MAYANK MANRAL</a><span>AI/ML · DATA SCIENCE · SOFTWARE DEVELOPMENT</span><div className="social-links">{profileUrl ? <a href={profileUrl} target="_blank" rel="noopener noreferrer" aria-label="Visit Mayank Manral on GitHub"><Github size={17}/></a> : <span className="github-profile-unset" role="img" aria-label="GitHub profile URL has not been provided" title="GitHub profile URL not provided"><Github size={17}/></span>}<a href={`mailto:${contactEmail}`} aria-label={`Email Mayank at ${contactEmail}`}><Mail size={17}/></a></div><span className="copyright">© 2026 MAYANK MANRAL</span></footer>
  </main>;
}
