import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Code2, Cpu, Github,
  Linkedin, Menu, X, Terminal, Sparkles, GraduationCap, Layers,
  ExternalLink, Globe2, Zap
} from 'lucide-react';
import './App.css';

const projects = [
  {
    number: '01',
    name: 'ULTRON',
    type: 'PERSONAL AI ASSISTANT',
    description: 'A personal AI assistant project, previously named J.A.R.V.I.S., exploring intelligent assistance and automation.',
    tags: ['Python', 'AI', 'Automation'],
    state: 'PERSONAL PROJECT',
    icon: BrainCircuit
  },
  {
    number: '02',
    name: 'Aegis AI Gateway',
    type: 'AI INFRASTRUCTURE',
    description: 'An AI gateway project exploring how AI-powered applications and services can be connected.',
    tags: ['Python', 'AI Gateway'],
    state: 'PERSONAL PROJECT',
    icon: Layers
  },
  {
    number: '03',
    name: 'EcoMind AI',
    type: 'AI FOR ENVIRONMENT',
    description: 'A developing hackathon project exploring how AI can help address environmental challenges.',
    tags: ['Python', 'Machine Learning', 'Environment'],
    state: 'IN DEVELOPMENT',
    icon: Sparkles
  }
];

const skills = [
  { name: 'Python', note: 'Learning & building', icon: Terminal },
  { name: 'Artificial Intelligence', note: 'Exploring concepts', icon: BrainCircuit },
  { name: 'Machine Learning', note: 'Learning foundations', icon: Cpu },
  { name: 'Web Development', note: 'Building projects', icon: Code2 }
];

const navItems = ['About', 'Skills', 'Projects', 'Journey'];

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#home" aria-label="Navtej Sutar home">NAVTEJ<span>.S</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map((item) => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>
          ))}
          <button className="nav-cta" onClick={() => scrollTo('contact')}>Let's connect <ArrowUpRight size={15} /></button>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <span className="status-dot" /> STUDENT DEVELOPER <span className="eyebrow-divider">/</span> INDIA
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            Turning ideas<br />into <span className="gradient-text">intelligence.</span>
          </motion.h1>
          <motion.p className="hero-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
            Hey, I'm <strong>Navtej Sutar</strong> — a student developer exploring Python,
            Artificial Intelligence and Machine Learning. I learn by experimenting
            and turning curious ideas into projects.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
            <button className="button button-primary" onClick={() => scrollTo('projects')}>Explore my work <ArrowUpRight size={17} /></button>
            <button className="button button-quiet" onClick={() => scrollTo('contact')}>Get in touch <ArrowDown size={16} /></button>
          </motion.div>
          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>
            <a href="https://github.com/navtejsutar2-creator" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/navtej-sutar-546217434/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          </motion.div>
        </div>

        <motion.div className="visual-wrap" initial={{ opacity: 0, scale: .82 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .2 }}>
          <div className="visual-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core-glow"><BrainCircuit size={76} strokeWidth={1.1} /></div>
          <div className="float-chip chip-ai"><span className="chip-pip" /> AI / ML</div>
          <div className="float-chip chip-python"><Code2 size={15} /> PYTHON</div>
          <div className="visual-caption">CURIOSITY → CREATION</div>
          <div className="visual-index">FIG. 001 — EXPLORING WHAT'S NEXT</div>
        </motion.div>
        <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
      </section>

      <div className="marquee" aria-label="Areas of interest">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, i) => <span key={i}>PYTHON <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b> MACHINE LEARNING <b>✳</b> BUILDING PROJECTS <b>✳</b></span>)}
        </div>
      </div>

      <section className="section-wrap content-section" id="about">
        <div className="section-kicker">01 <span>/</span> ABOUT ME</div>
        <div className="about-layout">
          <Reveal><h2>Curiosity is my<br /><span className="gradient-text">starting point.</span></h2></Reveal>
          <Reveal delay={.12}>
            <div className="about-text">
              <p>I'm Navtej, a student developer passionate about technology, programming and the possibilities of AI.</p>
              <p>My journey is about learning by building. From experimenting with Python to exploring AI-powered projects, I'm steadily developing my technical knowledge and problem-solving skills.</p>
              <p className="muted">I believe the best way to understand technology is to create with it, test ideas and keep improving.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <div className="section-kicker">02 <span>/</span> CURRENT TOOLKIT</div>
        <Reveal><div className="section-title-row"><h2>Things I'm <span className="gradient-text">learning.</span></h2><p>My skills are a work in progress — and that's the point.</p></div></Reveal>
        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return <Reveal delay={i * .08} key={skill.name}>
              <article className="skill-card">
                <div className="skill-icon"><Icon size={23} /></div>
                <div><h3>{skill.name}</h3><p>{skill.note}</p></div>
                <ArrowUpRight className="skill-arrow" size={18} />
              </article>
            </Reveal>;
          })}
        </div>
      </section>

      <section className="section-wrap content-section" id="projects">
        <div className="section-kicker">03 <span>/</span> SELECTED WORK</div>
        <Reveal><div className="section-title-row"><h2>Ideas in <span className="gradient-text">progress.</span></h2><p>Experiments, builds and concepts from my learning journey.</p></div></Reveal>
        <div className="projects-grid">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return <Reveal delay={i * .1} key={project.name}>
              <article className="project-card">
                <div className="project-meta"><span>{project.number} / PROJECT</span><span className="project-state">{project.state}</span></div>
                <div className="project-art"><div className="project-art-ring" /><Icon size={58} strokeWidth={1.15} /></div>
                <div className="project-body">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            </Reveal>;
          })}
        </div>
        <p className="project-footnote">Project descriptions reflect current concepts and learning work; details can be expanded as each build develops.</p>
      </section>

      <section className="section-wrap content-section" id="journey">
        <div className="section-kicker">04 <span>/</span> THE JOURNEY</div>
        <Reveal><h2>Learn. Build. <span className="gradient-text">Repeat.</span></h2></Reveal>
        <div className="journey-grid">
          <Reveal><article className="journey-card"><GraduationCap /><span>EDUCATION</span><h3>Student developer</h3><p>Building a foundation in programming, mathematics and technology.</p></article></Reveal>
          <Reveal delay={.1}><article className="journey-card"><Zap /><span>CERTIFICATE</span><h3>AWS</h3><p>Completed an AWS certificate as part of my technology learning journey.</p></article></Reveal>
          <Reveal delay={.2}><article className="journey-card"><Code2 /><span>CERTIFICATE</span><h3>Python 3.X</h3><p>Completed a Python programming certificate.</p></article></Reveal>
        </div>
        <Reveal><div className="vision-panel"><div><span className="section-kicker">THE LONG-TERM DIRECTION</span><h2>Building towards <span className="gradient-text">AI / ML engineering.</span></h2><p>Developing the fundamentals today to contribute to intelligent technology tomorrow.</p></div><div className="vision-mark"><Globe2 size={54} strokeWidth={1} /></div></div></Reveal>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="section-kicker">05 <span>/</span> CONTACT</div>
        <Reveal><h2>Let's make<br /><span className="gradient-text">something meaningful.</span></h2><p>Interested in technology, learning and creative projects? Find me here.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="https://github.com/navtejsutar2-creator" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ExternalLink size={15} /></a>
            <a className="button button-outline" href="https://www.linkedin.com/in/navtej-sutar-546217434/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ExternalLink size={15} /></a>
          </div>
        </Reveal>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">NAVTEJ<span>.S</span></a>
        <p>Designed with curiosity. © {new Date().getFullYear()} Navtej Sutar.</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;
