import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import LogoLoop from './components/LogoLoop';
import CaseStudy from './pages/CaseStudy';
import { caseStudies } from './data/caseStudies';
import { CASE_PREFIX, projects, experiences, skillCats, identity, certifications } from './data/profile';
import { rich } from './utils/rich';
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiTrpc, SiAngular, SiTypescript, SiJavascript, SiPhp,
  SiFlutter, SiDart, SiHtml5, SiCss, SiGit,
  SiPostgresql, SiMysql, SiMongodb, SiRedis, SiSupabase,
  SiDocker, SiLinux, SiNodedotjs, SiWordpress,
  SiGoogleappsscript, SiAirtable, SiVite, SiCockroachlabs,
  SiPython, SiFastapi, SiGooglecloud, SiLatex, SiJsonwebtokens,
  SiApacheairflow, SiDbt, SiPandas, SiApacheparquet, SiGithubactions
} from 'react-icons/si';
import { FaJava, FaCertificate, FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import './App.css';

const techLogos = [
  { node: <SiReact />, title: 'React' },
  { node: <SiNextdotjs />, title: 'Next.js' },
  { node: <SiTailwindcss />, title: 'Tailwind' },
  { node: <SiTrpc />, title: 'tRPC' },
  { node: <SiAngular />, title: 'Angular' },
  { node: <SiTypescript />, title: 'TypeScript' },
  { node: <SiJavascript />, title: 'JavaScript' },
  { node: <SiPhp />, title: 'PHP' },
  { node: <FaJava />, title: 'Java' },
  { node: <SiNodedotjs />, title: 'Node.js' },
  { node: <SiFlutter />, title: 'Flutter' },
  { node: <SiDart />, title: 'Dart' },
  { node: <SiHtml5 />, title: 'HTML5' },
  { node: <SiCss />, title: 'CSS' },
  { node: <SiVite />, title: 'Vite' },
  { node: <SiGit />, title: 'Git' },
  { node: <SiDocker />, title: 'Docker' },
  { node: <SiLinux />, title: 'Linux' },
  { node: <SiMysql />, title: 'MySQL' },
  { node: <SiPostgresql />, title: 'PostgreSQL' },
  { node: <SiMongodb />, title: 'MongoDB' },
  { node: <SiRedis />, title: 'Redis' },
  { node: <SiCockroachlabs />, title: 'CockroachDB' },
  { node: <SiSupabase />, title: 'Supabase' },
  { node: <SiWordpress />, title: 'WordPress' },
  { node: <SiGoogleappsscript />, title: 'Apps Script' },
  { node: <SiAirtable />, title: 'Airtable' },
  { node: <SiPython />, title: 'Python' },
  { node: <SiPandas />, title: 'Pandas' },
  { node: <SiDbt />, title: 'dbt' },
  { node: <SiApacheairflow />, title: 'Airflow' },
  { node: <SiApacheparquet />, title: 'Parquet' },
  { node: <SiGithubactions />, title: 'GitHub Actions' },
  { node: <SiFastapi />, title: 'FastAPI' },
  { node: <SiGooglecloud />, title: 'GCP' },
  { node: <SiLatex />, title: 'LaTeX' },
  { node: <SiJsonwebtokens />, title: 'OAuth / JWT' },
];


const navLinks = [
  { id: 'about', label: 'À propos' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'experience', label: 'Parcours' },
  { id: 'certifications', label: 'Certifs' },
  { id: 'contact', label: 'Contact' },
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function Reveal({ children, delay = 0, y = 24, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedExp, setExpandedExp] = useState(0);
  const [hash, setHash] = useState(() => window.location.hash);
  const study = hash.startsWith(CASE_PREFIX) ? caseStudies[hash.slice(CASE_PREFIX.length)] : null;

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Anchors don't exist while the project page is shown, so scroll once the home sections are back.
  useEffect(() => {
    if (study || hash.length < 2) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [study, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />

      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#hero" className="nav-logo">SÉ<span>.</span></a>
          <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
            {navLinks.map(l => (
              <a key={l.id} href={`#${l.id}`} onClick={() => setMenuOpen(false)}>{l.label}</a>
            ))}
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Me contacter</a>
          </nav>
          <button className="nav-toggle" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {study ? <CaseStudy key={study.slug} study={study} /> : (<>
      {/* Hero */}
      <section id="hero" className="hero">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="container hero-content">
          <motion.span className="hero-badge"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="pulse-dot" /> {identity.badge}
          </motion.span>
          <h1 className="hero-name">
            {['Séraphin', 'Eyala'].map((word, i) => (
              <span className="reveal-line" key={word}>
                <motion.span
                  className="reveal-word"
                  initial={{ y: '115%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={i === 1 ? { color: 'var(--accent)' } : undefined}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            {identity.subtitle}
          </motion.p>
          <motion.div className="hero-cta"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
            <a href="#projects" className="btn btn-primary">Voir mes projets <FaArrowRight /></a>
            <a href="#contact" className="btn btn-ghost">Me contacter</a>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <Reveal><p className="eyebrow">01 · À propos</p></Reveal>
          <div className="about-grid">
            <div>
              <Reveal delay={0.05}>
                <h2 className="section-title">Qui je suis</h2>
              </Reveal>
              {identity.about.map((para, i) => (
                <Reveal delay={0.1 + i * 0.05} key={i}>
                  <p className="about-text">{rich(para)}</p>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <p className="about-hobbies">{identity.hobbies}</p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="about-stats">
              {[[String(projects.length), 'Projets réalisés'], ['3', 'Années de formation'], ['25+', 'Technologies'], [String(certifications.length), 'Certifications']].map(([k, v]) => (
                <div className="stat-card" key={v}>
                  <span className="stat-num">{k}</span>
                  <span className="stat-label">{v}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <Reveal><p className="eyebrow">02 · Stack technique</p></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Ce que je maîtrise</h2></Reveal>
        </div>
        <div className="logoloop-wrapper">
          <LogoLoop logos={techLogos} speed={70} direction="left" logoHeight={38} gap={52} fadeOut fadeOutColor="#f3ecdf" />
        </div>
        <div className="container">
          <div className="skills-grid">
            {skillCats.map((cat, i) => (
              <Reveal delay={(i % 3) * 0.06} key={cat.title}>
                <div className="skill-card">
                  <h3>{cat.title}</h3>
                  <p>{cat.items}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <Reveal><p className="eyebrow">03 · Réalisations</p></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Projets</h2></Reveal>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <motion.article key={p.title} className="project-card" style={{ '--pc': p.color }}
                initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 3) * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                <div className="project-media">
                  {p.img
                    ? <img src={p.img} alt={p.title} loading="lazy" />
                    : <div className="project-media-ph"><span>{p.title.charAt(0)}</span></div>}
                </div>
                <div className="project-body">
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tech">
                    {p.tech.map(t => <span key={t}>{t}</span>)}
                  </div>
                  <div className="project-links">
                    {p.page && <a href={p.page} className="project-link">Lire l’étude de cas <FaArrowRight /></a>}
                    {p.link
                      ? <a href={p.link} target="_blank" rel="noreferrer" className="project-link">Voir le code <FaArrowRight /></a>
                      : <span className="project-link project-link--off">{p.label || 'Projet d’école'}</span>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section section-alt">
        <div className="container">
          <Reveal><p className="eyebrow">04 · Parcours</p></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Expériences &amp; formation</h2></Reveal>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <Reveal delay={(i % 4) * 0.05} key={i}>
                <div className={`timeline-item ${expandedExp === i ? 'expanded' : ''} ${exp.current ? 'current' : ''}`}
                  onClick={() => setExpandedExp(expandedExp === i ? null : i)}>
                  <div className="timeline-head">
                    <div>
                      <span className="timeline-date">{exp.date}</span>
                      <h3 className="timeline-title">{exp.title}</h3>
                      <p className="timeline-desc">{exp.desc}</p>
                    </div>
                    <span className="timeline-toggle">{expandedExp === i ? '−' : '+'}</span>
                  </div>
                  {expandedExp === i && exp.details && (
                    <ul className="timeline-details">
                      {exp.details.map((d, j) => <li key={j}>{d}</li>)}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section">
        <div className="container">
          <Reveal><p className="eyebrow">05 · Certifications</p></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Certifications</h2></Reveal>
          <div className="certs-grid">
            {certifications.map((c, i) => (
              <Reveal delay={i * 0.06} key={c.title}>
                <a href={c.href} target="_blank" rel="noreferrer" className="cert-card">
                  <FaCertificate className="cert-icon" />
                  <div>
                    <h3 className="cert-title">{c.title}</h3>
                    <p className="cert-issuer">{c.issuer}</p>
                  </div>
                  <span className="cert-year">{c.year}</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-alt contact">
        <div className="container contact-inner">
          <Reveal><p className="eyebrow">06 · Contact</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title contact-title">Travaillons ensemble</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="contact-text">Un projet, une opportunité de stage ou juste envie d’échanger sur la tech ?</p>
          </Reveal>
          <Reveal delay={0.15}>
            <a className="contact-mail" href={`mailto:${identity.email}`}>{identity.email}</a>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="contact-links">
              <a href={`mailto:${identity.email}`} className="btn btn-primary"><FaEnvelope /> Email</a>
              <a href={identity.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><FaGithub /> GitHub</a>
              <a href={identity.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost"><FaLinkedin /> LinkedIn</a>
            </div>
          </Reveal>
        </div>
        <p className="footer-text">© {new Date().getFullYear()} Séraphin Eyala · Développeur Full-Stack</p>
      </section>
      </>)}
    </>
  );
}
