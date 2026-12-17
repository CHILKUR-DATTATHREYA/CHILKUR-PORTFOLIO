
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Code2, Sparkles, Award, X, ExternalLink, Download, MapPin
} from 'lucide-react';

const sections = ['HOME', 'ABOUT', 'SKILLS', 'PROJECTS', 'CERTIFICATES', 'CONTACT'];

const themes = [
  { bg: '#08060d', accent: '#ff3548', glow: '255,53,72', name: 'RED SIGNAL' },
  { bg: '#10091d', accent: '#bd70ff', glow: '189,112,255', name: 'VIOLET SPACE' },
  { bg: '#041321', accent: '#39aaff', glow: '57,170,255', name: 'CYBER BLUE' },
  { bg: '#160b05', accent: '#ff914d', glow: '255,145,77', name: 'SOLAR FLARE' },
  { bg: '#04150e', accent: '#38e3a0', glow: '56,227,160', name: 'EMERALD CORE' },
  { bg: '#10091c', accent: '#c18aff', glow: '193,138,255', name: 'COSMIC PURPLE' },
];

const projects = [
  {
    title: 'CSK Electronics',
    type: 'TV REPAIR & SERVICE PLATFORM',
    description: 'A web application for TV repair and service operations.',
    image: '/project-reference-02.webp',
    live: 'https://share.google/RyLamGMXFqRps5Bfl',
    github: 'https://github.com/CHILKUR-DATTATHREYA/csk',
    stack: ['Full Stack', 'Web Application', 'Service Platform'],
    color: '#36baff',
  },
  {
    title: 'ContextChatBot',
    type: 'AI CONVERSATIONAL ASSISTANT',
    description: 'An AI context-aware conversational assistant with contextual memory.',
    image: '/project-reference-03.webp',
    live: 'https://context-chat-bot.vercel.app/',
    github: 'https://github.com/CHILKUR-DATTATHREYA/ContextChatBot',
    stack: ['Python', 'Flask', 'NLP', 'Generative AI'],
    color: '#b47aff',
  },
  {
    title: 'Aura AI',
    type: 'AI RECRUITMENT ASSESSMENT',
    description: 'An AI-powered recruitment assessment platform for candidate and recruiter workflows.',
    image: '/project-reference-06.webp',
    live: 'https://aura-ai-recruitment-assessment.vercel.app/',
    github: 'https://github.com/CHILKUR-DATTATHREYA/aura-ai-assistant',
    stack: ['AI', 'Recruitment', 'Full Stack'],
    color: '#35d6bd',
  },
];

const certificates = [
  { title: 'ServiceNow Certified System Administrator', issuer: 'SERVICENOW', date: '10 MAR 2026', image: '/certificate-servicenow-csa.png' },
  { title: 'ServiceNow Certified Application Developer', issuer: 'SERVICENOW', date: '25 MAY 2026', image: '/certificate-servicenow-cad.png' },
  { title: 'Salesforce Agentforce Specialist', issuer: 'SALESFORCE', date: '31 DEC 2025', image: '/certificate-salesforce-agentforce.png' },
  { title: 'Introduction to Modern AI', issuer: 'CISCO NETWORKING ACADEMY', date: '31 JAN 2026', image: '/certificate-cisco-ai.png' },
  { title: 'AWS Training — Certificate of Completion', issuer: 'SV GLOBAL SERVICES', date: '2023', image: '/certificate-aws-training.png' },
];

const skills = [
  ['Python', 'LANGUAGE'], ['Java', 'LANGUAGE'], ['JavaScript', 'LANGUAGE'],
  ['C', 'LANGUAGE'], ['SQL', 'DATABASE'], ['HTML & CSS', 'FRONTEND'],
  ['Flask', 'BACKEND'], ['REST APIs', 'BACKEND'], ['MySQL', 'DATABASE'],
  ['Git & GitHub', 'TOOLS'], ['ServiceNow', 'PLATFORM'], ['Salesforce', 'PLATFORM'],
];

export default function Portfolio() {
  const [page, setPage] = useState(0);
  const [project, setProject] = useState(0);
  const [certificate, setCertificate] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const touchStart = useRef({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const go = (next: number) => {
    setPage(Math.max(0, Math.min(5, next)));
    setMenu(false);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (certificate !== null && e.key === 'Escape') {
        setCertificate(null);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(page + 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') go(page - 1);
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [page, certificate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: Math.min(100, Math.floor(width * height / 11000)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .35,
        vy: (Math.random() - .5) * .35,
        r: Math.random() * 2 + .4,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const color = themes[page].accent;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = .35 + Math.random() * .3;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [page]);

  const active = themes[page];

  return (
    <main
      className="experience"
      style={{
        backgroundColor: active.bg,
        '--accent': active.accent,
        '--glow': active.glow,
      } as React.CSSProperties}
      onPointerMove={e => setPointer({
        x: (e.clientX / window.innerWidth - .5) * 2,
        y: (e.clientY / window.innerHeight - .5) * 2,
      })}
      onTouchStart={e => {
        touchStart.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - touchStart.current.x;
        const dy = e.changedTouches[0].clientY - touchStart.current.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 65) {
          go(page + (Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : -1) : (dy < 0 ? 1 : -1)));
        }
      }}
    >
      <canvas ref={canvasRef} className="particle-canvas" />

      <div className="ambient-light" />
      <div className="light-beam" />
      <div className="scan-lines" />

      <header className="navigation">
        <button className="brand" onClick={() => go(0)}>
          CD<span>.</span>
        </button>

        <nav className={menu ? 'nav-items nav-show' : 'nav-items'}>
          {sections.map((name, i) => (
            <button
              key={name}
              className={page === i ? 'nav-active' : ''}
              onClick={() => go(i)}
            >
              {name}
            </button>
          ))}
        </nav>

        <button className="nav-contact" onClick={() => go(5)}>
          LET'S CONNECT <ArrowUpRight size={14} />
        </button>

        <button className="mobile-menu" onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <span>☰</span>}
        </button>
      </header>

      <div className="top-progress">
        <span style={{ width: `${((page + 1) / 6) * 100}%` }} />
      </div>

      <div className="section-number">
        0{page + 1} <span>/ 06</span>
      </div>

      <div className="page-indicators">
        {sections.map((s, i) => (
          <button
            key={s}
            className={page === i ? 'dot-active' : ''}
            onClick={() => go(i)}
            aria-label={`Go to ${s}`}
            title={s}
          />
        ))}
      </div>

      <div className="screen-stage">
        {/* HOME */}
        <section className={`screen ${page === 0 ? 'screen-active' : ''}`}>
          <div className="home-layout">
            <div className="home-copy">
              <div className="eyebrow"><i /> {active.name} · PORTFOLIO 2026</div>
              <p className="micro-label">HELLO, I'M</p>
              <h1>CHILKUR<br /><span>DATTATHREYA</span></h1>
              <h3>FULL STACK DEVELOPER <b> / </b> AI ENTHUSIAST</h3>
              <p className="description">
                I build practical digital products and AI-powered applications,
                combining software development with curiosity for emerging technologies.
              </p>
              <div className="button-row">
                <button className="action-primary" onClick={() => go(3)}>
                  EXPLORE PROJECTS <ArrowUpRight size={17} />
                </button>
                <a className="action-secondary" href="/Chilkur-Dattathreya-Resume.pdf" target="_blank">
                  VIEW RESUME <Download size={15} />
                </a>
              </div>
              <div className="home-meta">
                <span><MapPin size={13} /> HYDERABAD, INDIA</span>
                <span>B.TECH CSE · 2027</span>
              </div>
            </div>

            <div className="home-art" style={{
              transform: `perspective(900px) rotateY(${pointer.x * 5}deg) rotateX(${-pointer.y * 4}deg)`
            }}>
              <div className="hero-orbit orbit-a" />
              <div className="hero-orbit orbit-b" />
              <div className="hero-orbit orbit-c" />
              <div className="portrait">
                <Image src="/profile.jpg" alt="Chilkur Dattathreya" fill priority sizes="(max-width: 700px) 75vw, 40vw" />
              </div>
              <div className="hero-core"><span>CD</span></div>
              <div className="floating-label label-one"><Code2 /> FULL STACK</div>
              <div className="floating-label label-two"><Sparkles /> CREATIVE BUILDER</div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className={`screen ${page === 1 ? 'screen-active' : ''}`}>
          <div className="content-layout about-layout">
            <div className="section-heading">
              <p className="eyebrow">01 / THE PERSON BEHIND THE CODE</p>
              <h2>ABOUT<br /><em>MY JOURNEY.</em></h2>
              <p className="description">
                Computer Science Engineering undergraduate at CMR College of Engineering
                & Technology. I enjoy building full-stack applications, exploring AI,
                and turning practical problems into working products.
              </p>
              <div className="stats">
                <div><strong>8.11</strong><small>CGPA / 10</small></div>
                <div><strong>2027</strong><small>GRADUATION</small></div>
                <div><strong>03</strong><small>FEATURED BUILDS</small></div>
              </div>
              <button className="action-primary" onClick={() => go(2)}>
                DISCOVER MY SKILLS <ArrowRight size={16} />
              </button>
            </div>
            <div className="about-visual">
              <div className="about-frame">
                <Image src="/profile.jpg" alt="Chilkur Dattathreya portrait" fill sizes="40vw" />
              </div>
              <div className="about-stamp">BUILD<br />LEARN<br />REPEAT.</div>
              <div className="about-caption">CHILKUR DATTATHREYA · DEVELOPER</div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className={`screen ${page === 2 ? 'screen-active' : ''}`}>
          <div className="content-layout skills-layout">
            <div className="section-heading">
              <p className="eyebrow">02 / TECHNICAL ARSENAL</p>
              <h2>MY TECH<br /><em>UNIVERSE.</em></h2>
              <p className="description">
                A growing toolkit across software development, web technologies,
                databases and intelligent applications.
              </p>
              <div className="skill-orbit">
                <div className="orbit-track" />
                <div className="orbit-track orbit-inner" />
                <div className="orbit-center">&lt;/&gt;</div>
                <span className="orbit-word word-one">PYTHON</span>
                <span className="orbit-word word-two">JAVA</span>
                <span className="orbit-word word-three">SQL</span>
                <span className="orbit-word word-four">AI</span>
              </div>
            </div>
            <div className="skills-grid">
              {skills.map(([name, group], i) => (
                <div className="skill-card" key={name} style={{ '--i': i } as React.CSSProperties}>
                  <span>0{i + 1}</span>
                  <strong>{name}</strong>
                  <small>{group}</small>
                  <div className="skill-line" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className={`screen ${page === 3 ? 'screen-active' : ''}`}>
          <div className="projects-layout">
            <div className="projects-intro">
              <p className="eyebrow">03 / SELECTED WORK</p>
              <h2>BUILT TO<br /><em>MAKE IMPACT.</em></h2>
              <p className="description">Explore a selection of applications and experiments I've built.</p>
              <div className="project-selector">
                {projects.map((p, i) => (
                  <button className={project === i ? 'project-selected' : ''} key={p.title} onClick={() => setProject(i)}>
                    <span>0{i + 1}</span>{p.title}<ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
            </div>
            <div className="project-showcase" key={project}>
              <div className="project-image">
                <Image src={projects[project].image} alt={`${projects[project].title} screenshot`} fill sizes="(max-width: 700px) 90vw, 55vw" />
                <div className="image-overlay" />
                <span className="project-image-label">PROJECT / 0{project + 1}</span>
              </div>
              <div className="project-details">
                <p className="eyebrow">{projects[project].type}</p>
                <h3>{projects[project].title}</h3>
                <p>{projects[project].description}</p>
                <div className="stack-tags">
                  {projects[project].stack.map(s => <span key={s}>{s}</span>)}
                </div>
                <div className="project-actions">
                  <a href={projects[project].live} target="_blank" rel="noreferrer">LIVE APPLICATION <ExternalLink size={15} /></a>
                  <a href={projects[project].github} target="_blank" rel="noreferrer"><Github size={16} /> SOURCE CODE</a>
                </div>
              </div>
              <div className="project-arrows">
                <button onClick={() => setProject((project + 2) % 3)}><ArrowLeft /></button>
                <span>0{project + 1} / 03</span>
                <button onClick={() => setProject((project + 1) % 3)}><ArrowRight /></button>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section className={`screen ${page === 4 ? 'screen-active' : ''}`}>
          <div className="certificate-layout">
            <div className="section-heading">
              <p className="eyebrow">04 / CREDENTIALS & LEARNING</p>
              <h2>PROOF OF<br /><em>PROGRESS.</em></h2>
              <p className="description">
                Professional certifications and technical training that support my continued growth.
                Select a certificate to view it.
              </p>
              <div className="credential-count"><Award size={23} /><strong>05</strong><span>DOCUMENTED CREDENTIALS</span></div>
            </div>
            <div className="certificate-grid">
              {certificates.map((c, i) => (
                <button className="certificate-card" key={c.title} onClick={() => setCertificate(i)}>
                  <div className="certificate-image">
                    <Image src={c.image} alt={c.title} fill sizes="(max-width: 700px) 45vw, 25vw" />
                    <span>VIEW ↗</span>
                  </div>
                  <small>{c.issuer} · {c.date}</small>
                  <strong>{c.title}</strong>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className={`screen ${page === 5 ? 'screen-active' : ''}`}>
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">05 / LET'S CONNECT</p>
              <h2>LET'S CREATE<br /><em>SOMETHING.</em></h2>
              <p className="description">
                Have an opportunity, project idea or collaboration in mind?
                I'd be glad to connect.
              </p>
              <a className="contact-email" href="mailto:dattathreyachilkur@gmail.com">
                dattathreyachilkur@gmail.com <ArrowUpRight />
              </a>
              <div className="social-links">
                <a href="https://github.com/CHILKUR-DATTATHREYA" target="_blank" rel="noreferrer"><Github /> GITHUB</a>
                <a href="https://www.linkedin.com/in/chilkur-dattathreya-344957285" target="_blank" rel="noreferrer"><Linkedin /> LINKEDIN</a>
                <a href="mailto:dattathreyachilkur@gmail.com"><Mail /> EMAIL</a>
              </div>
            </div>
            <div className="contact-visual">
              <div className="contact-ring"><span>CD.</span></div>
              <div className="contact-orbit-text">AVAILABLE FOR COLLABORATION · HYDERABAD · INDIA</div>
            </div>
          </div>
        </section>
      </div>

      <footer className="bottom-navigation">
        <span>© 2026 CHILKUR DATTATHREYA</span>
        <span className="keyboard-hint">USE NAVIGATION OR ARROW KEYS</span>
        <div>
          <button disabled={page === 0} onClick={() => go(page - 1)}><ArrowLeft /></button>
          <button disabled={page === 5} onClick={() => go(page + 1)}><ArrowRight /></button>
        </div>
      </footer>

      {certificate !== null && (
        <div className="certificate-modal" onClick={() => setCertificate(null)}>
          <button className="modal-close" onClick={() => setCertificate(null)}><X /></button>
          <div className="modal-document" onClick={e => e.stopPropagation()}>
            <Image
              src={certificates[certificate].image}
              alt={certificates[certificate].title}
              fill
              sizes="90vw"
              style={{ objectFit: 'contain' }}
            />
          </div>
          <p>{certificates[certificate].title} · {certificates[certificate].date}</p>
        </div>
      )}
      
      <style jsx global>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; overflow: hidden !important; background: #08070d; }
        body { overscroll-behavior: none; }
        button, a { font: inherit; }
        button { cursor: pointer; }
        .experience {
          --accent: #ff3548;
          --glow: 255,53,72;
          position: relative;
          width: 100%;
          height: 100dvh;
          min-height: 580px;
          overflow: hidden;
          isolation: isolate;
          color: #f8f7fb;
          font-family: Arial, Helvetica, sans-serif;
          transition: background-color .8s ease;
        }
        .particle-canvas, .ambient-light, .light-beam, .scan-lines {
          position: absolute; inset: 0; width: 100%; height: 100%;
          pointer-events: none;
        }
        .particle-canvas { z-index: -1; opacity: .75; }
        .ambient-light {
          z-index: -2;
          background: radial-gradient(ellipse at 70% 45%, rgba(var(--glow),.2), transparent 45%),
                      radial-gradient(ellipse at 15% 90%, rgba(var(--glow),.12), transparent 35%);
          animation: ambientDrift 12s ease-in-out infinite alternate;
        }
        .light-beam {
          z-index: -1;
          inset: -50%;
          background: linear-gradient(110deg, transparent 47%, rgba(255,255,255,.075) 50%, transparent 53%);
          animation: beamMove 12s ease-in-out infinite alternate;
        }
        .scan-lines {
          z-index: 5; opacity: .11;
          background: repeating-linear-gradient(to bottom, transparent 0 3px, rgba(255,255,255,.07) 4px);
          mix-blend-mode: overlay;
        }
        @keyframes ambientDrift { to { transform: translate(5%, -4%) scale(1.15); } }
        @keyframes beamMove { to { transform: translateX(20%) rotate(-8deg); } }

        .navigation {
          position: absolute; z-index: 20; top: 0; left: 0; right: 0;
          height: 76px; padding: 0 5vw; display: flex; align-items: center;
          justify-content: space-between; border-bottom: 1px solid #ffffff20;
          background: rgba(5,5,10,.35); backdrop-filter: blur(18px);
        }
        .brand { border: 0; background: none; color: white; font-size: 27px; font-weight: 950; letter-spacing: -2px; }
        .brand span { color: var(--accent); }
        .nav-items { display: flex; align-items: center; gap: clamp(12px,2.2vw,32px); }
        .nav-items button {
          border: 0; background: none; color: #aaa8b6; font-size: 10px;
          letter-spacing: 1.4px; font-weight: 800; padding: 12px 0; position: relative;
          transition: color .3s;
        }
        .nav-items button:after {
          content: ''; position: absolute; bottom: 3px; left: 0; width: 0;
          height: 2px; background: var(--accent); transition: width .3s;
        }
        .nav-items button:hover, .nav-items button.nav-active { color: white; }
        .nav-items button.nav-active:after, .nav-items button:hover:after { width: 100%; }
        .nav-contact {
          display: flex; gap: 8px; align-items: center; padding: 11px 16px;
          color: white; border: 1px solid var(--accent); background: rgba(var(--glow),.12);
          border-radius: 3px; font-size: 10px; letter-spacing: 1px; font-weight: 800;
        }
        .mobile-menu { display: none; border: 0; background: none; color: white; font-size: 22px; }
        .top-progress { position: absolute; top: 76px; left: 0; right: 0; height: 2px; z-index: 22; background: #ffffff12; }
        .top-progress span { display: block; height: 100%; background: var(--accent); transition: width .6s; box-shadow: 0 0 15px var(--accent); }
        .section-number { position: absolute; top: 100px; right: 5vw; z-index: 10; font: 11px monospace; color: var(--accent); }
        .section-number span { color: #ffffff66; }
        .screen-stage { position: absolute; inset: 78px 0 65px; overflow: hidden; }
        .screen {
          position: absolute; inset: 0; padding: 50px 9vw 55px;
          display: flex; align-items: center; overflow: hidden;
          opacity: 0; visibility: hidden; pointer-events: none;
          transform: translate3d(5%,0,0) scale(.97);
          filter: blur(12px);
          transition: opacity .65s ease, transform .85s cubic-bezier(.2,.8,.2,1), filter .65s, visibility .65s;
        }
        .screen-active {
          opacity: 1; visibility: visible; pointer-events: auto;
          transform: translate3d(0,0,0) scale(1); filter: blur(0);
        }
        .home-layout, .content-layout, .projects-layout, .certificate-layout, .contact-layout {
          width: min(1250px,100%); margin: auto; display: grid; align-items: center; gap: 6vw;
        }
        .home-layout { grid-template-columns: 1.05fr .95fr; }
        .home-copy { position: relative; z-index: 3; animation: copyIn .8s both; }
        @keyframes copyIn { from { opacity: 0; transform: translateY(35px); } to { opacity: 1; transform: none; } }
        .eyebrow { color: var(--accent); font: 800 10px monospace; letter-spacing: 3px; margin: 0 0 22px; }
        .eyebrow i { display: inline-block; width: 7px; height: 7px; background: var(--accent); border-radius: 50%; margin-right: 9px; box-shadow: 0 0 14px var(--accent); }
        .micro-label { color: #aaa; font: 11px monospace; letter-spacing: 4px; margin: 0 0 12px; }
        .home-copy h1 { font-size: clamp(47px,7.3vw,100px); line-height: .91; letter-spacing: -.075em; margin: 0; font-weight: 950; }
        .home-copy h1 span { color: transparent; -webkit-text-stroke: 1.5px var(--accent); }
        .home-copy h3 { font-size: clamp(11px,1.4vw,16px); letter-spacing: 2px; margin: 25px 0 14px; }
        .home-copy h3 b { color: var(--accent); }
        .description { color: #aaa7b4; max-width: 550px; font-size: 14px; line-height: 1.85; }
        .button-row { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; margin-top: 30px; }
        .action-primary, .action-secondary {
          display: inline-flex; align-items: center; gap: 12px; padding: 14px 18px;
          text-decoration: none; font-size: 10px; font-weight: 900; letter-spacing: 1px;
          border: 1px solid var(--accent); transition: .3s;
        }
        .action-primary { color: white; background: var(--accent); }
        .action-secondary { color: white; background: #ffffff08; border-color: #ffffff33; }
        .action-primary:hover, .action-secondary:hover { transform: translateY(-5px); box-shadow: 0 12px 35px rgba(var(--glow),.28); }
        .home-meta { display: flex; gap: 25px; margin-top: 38px; color: #85818f; font: 9px monospace; letter-spacing: 1px; }
        .home-meta span { display: flex; align-items: center; gap: 7px; }
        .home-art { height: min(570px,65vh); min-height: 350px; position: relative; display: grid; place-items: center; transition: transform .2s ease-out; }
        .portrait {
          position: absolute; width: 57%; height: 76%; overflow: hidden; border: 1px solid var(--accent);
          border-radius: 48% 48% 5px 5px; box-shadow: 0 0 70px rgba(var(--glow),.22);
          transform: rotate(3deg); z-index: 2;
        }
        .portrait img { object-fit: cover; object-position: center 25%; filter: contrast(1.04) saturate(.85); }
        .hero-orbit { position: absolute; border: 1px solid rgba(var(--glow),.55); border-radius: 50%; width: 85%; aspect-ratio: 1; transform: rotateX(68deg) rotateZ(-20deg); animation: orbitSpin 20s linear infinite; }
        .orbit-b { width: 105%; transform: rotateX(68deg) rotateZ(55deg); animation-duration: 27s; animation-direction: reverse; }
        .orbit-c { width: 72%; transform: rotateY(65deg) rotateZ(25deg); animation-duration: 18s; }
        @keyframes orbitSpin { to { rotate: 360deg; } }
        .hero-core { position: absolute; width: 95px; height: 95px; border-radius: 50%; display: grid; place-items: center; background: rgba(var(--glow),.15); border: 1px solid var(--accent); color: white; font-size: 26px; font-weight: 950; box-shadow: 0 0 50px rgba(var(--glow),.3); z-index: 3; right: 4%; bottom: 13%; }
        .floating-label { position: absolute; z-index: 4; display: flex; align-items: center; gap: 9px; padding: 12px 15px; background: #0b0a12dd; border: 1px solid rgba(var(--glow),.6); color: white; font: 9px monospace; letter-spacing: 1px; animation: float 4s ease-in-out infinite; }
        .floating-label svg { color: var(--accent); width: 15px; }
        .label-one { top: 15%; left: 0; }.label-two { bottom: 17%; left: 2%; animation-delay: -2s; }
        @keyframes float { 50% { transform: translateY(-12px); } }

        .content-layout { grid-template-columns: 1fr 1fr; }
        .section-heading h2, .projects-intro h2, .contact-copy h2 { font-size: clamp(43px,6.3vw,82px); line-height: .95; letter-spacing: -.065em; margin: 0 0 24px; }
        .section-heading h2 em, .projects-intro h2 em, .contact-copy h2 em { color: var(--accent); font-style: normal; }
        .stats { display: flex; gap: 30px; margin: 30px 0; }
        .stats div { display: flex; flex-direction: column; gap: 7px; }
        .stats strong { color: var(--accent); font-size: 32px; }
        .stats small { color: #898593; font: 9px monospace; }
        .about-visual { height: min(520px,60vh); position: relative; display: grid; place-items: center; }
        .about-frame { position: relative; width: 62%; height: 85%; overflow: hidden; border: 1px solid var(--accent); box-shadow: 0 0 60px rgba(var(--glow),.2); transform: rotate(-3deg); }
        .about-frame img { object-fit: cover; object-position: center 25%; }
        .about-stamp { position: absolute; right: 0; top: 8%; padding: 18px; color: var(--accent); background: #10091ddd; border: 1px solid var(--accent); font: 900 15px/1.5 monospace; transform: rotate(8deg); }
        .about-caption { position: absolute; bottom: 1%; left: 10%; font: 9px monospace; letter-spacing: 2px; color: #aaa; }
        .skills-layout { grid-template-columns: .8fr 1.2fr; }
        .skill-orbit { position: relative; width: 210px; height: 210px; margin-top: 35px; display: grid; place-items: center; }
        .orbit-track { position: absolute; inset: 0; border: 1px solid rgba(var(--glow),.6); border-radius: 50%; animation: orbitSpin 16s linear infinite; }
        .orbit-inner { inset: 23px; animation-direction: reverse; }
        .orbit-center { width: 75px; height: 75px; display: grid; place-items: center; background: rgba(var(--glow),.22); border: 1px solid var(--accent); border-radius: 18px; color: white; font-size: 24px; transform: rotate(45deg); box-shadow: 0 0 35px rgba(var(--glow),.3); }
        .orbit-word { position: absolute; color: white; background: #071321; border: 1px solid var(--accent); padding: 7px 9px; font: 9px monospace; }
        .word-one { top: -7px; left: 68px; }.word-two { right: -30px; top: 75px; }.word-three { bottom: -8px; left: 80px; }.word-four { left: -20px; top: 75px; }
        .skills-grid { display: grid; grid-template-columns: repeat(3,1fr); border-top: 1px solid #ffffff24; border-left: 1px solid #ffffff24; }
        .skill-card { min-height: 125px; border-right: 1px solid #ffffff24; border-bottom: 1px solid #ffffff24; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; transition: .3s; animation: cardIn .6s both; animation-delay: calc(var(--i) * 45ms); }
        @keyframes cardIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .skill-card:hover { background: rgba(var(--glow),.14); transform: translateY(-5px); }
        .skill-card span, .skill-card small { color: var(--accent); font: 9px monospace; }
        .skill-card strong { font-size: 15px; }
        .projects-layout { grid-template-columns: .75fr 1.25fr; }
        .project-selector { display: grid; margin-top: 30px; border-top: 1px solid #ffffff22; }
        .project-selector button { display: flex; align-items: center; gap: 15px; padding: 16px 5px; border: 0; border-bottom: 1px solid #ffffff22; color: #aaa; background: none; text-align: left; font-size: 12px; transition: .25s; }
        .project-selector button span { color: var(--accent); font: 10px monospace; }
        .project-selector button svg { margin-left: auto; opacity: 0; transition: .25s; }
        .project-selector button:hover, .project-selector button.project-selected { color: white; padding-left: 13px; }
        .project-selector button.project-selected svg { opacity: 1; }
        .project-showcase { border: 1px solid rgba(var(--glow),.45); background: #08080edb; padding: 17px; position: relative; animation: cardIn .5s both; box-shadow: 0 20px 70px #0007; }
        .project-image { position: relative; height: clamp(190px,30vh,330px); overflow: hidden; background: #111; }
        .project-image img { object-fit: cover; object-position: top center; transition: transform 1s; }
        .project-showcase:hover .project-image img { transform: scale(1.045); }
        .image-overlay { position: absolute; inset: 40% 0 0; background: linear-gradient(transparent,#08080e); }
        .project-image-label { position: absolute; top: 14px; left: 14px; background: #07070dbb; padding: 8px; color: var(--accent); font: 9px monospace; }
        .project-details { padding: 20px 5px 4px; }
        .project-details .eyebrow { margin-bottom: 10px; }
        .project-details h3 { font-size: clamp(24px,3vw,37px); margin: 0 0 10px; }
        .project-details>p:not(.eyebrow) { color: #aaa; font-size: 12px; line-height: 1.7; }
        .stack-tags { display: flex; gap: 7px; flex-wrap: wrap; margin: 15px 0; }
        .stack-tags span { border: 1px solid #ffffff25; padding: 7px 9px; color: #bbb; font: 9px monospace; }
        .project-actions { display: flex; flex-wrap: wrap; gap: 20px; }
        .project-actions a { display: flex; gap: 8px; align-items: center; color: var(--accent); font: 9px monospace; text-decoration: none; }
        .project-arrows { display: flex; justify-content: space-between; align-items: center; margin-top: 17px; color: #888; font: 10px monospace; }
        .project-arrows button, .bottom-navigation button { width: 35px; height: 35px; border: 1px solid #ffffff30; background: #ffffff08; color: white; display: grid; place-items: center; }
        .project-arrows button:hover, .bottom-navigation button:hover { border-color: var(--accent); color: var(--accent); }
        .project-arrows svg, .bottom-navigation svg { width: 15px; }
        .certificate-layout { grid-template-columns: .7fr 1.3fr; }
        .credential-count { display: flex; align-items: center; gap: 12px; color: var(--accent); margin-top: 35px; }
        .credential-count strong { font-size: 30px; }.credential-count span { font: 9px monospace; color: #aaa; }
        .certificate-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 12px; max-height: 65vh; overflow: auto; padding: 3px; }
        .certificate-card { text-align: left; border: 1px solid #ffffff25; background: #ffffff08; padding: 11px; color: white; transition: .3s; }
        .certificate-card:hover { border-color: var(--accent); transform: translateY(-5px); box-shadow: 0 10px 30px rgba(var(--glow),.15); }
        .certificate-image { position: relative; height: 125px; background: white; overflow: hidden; margin-bottom: 11px; }
        .certificate-image img { object-fit: contain; }
        .certificate-image span { position: absolute; inset: 0; display: grid; place-items: center; background: #08080dbb; color: white; opacity: 0; transition: .3s; font: 11px monospace; }
        .certificate-card:hover .certificate-image span { opacity: 1; }
        .certificate-card small { display: block; color: var(--accent); font: 8px monospace; margin-bottom: 8px; }
        .certificate-card strong { display: block; font-size: 11px; line-height: 1.5; }
        .contact-layout { grid-template-columns: 1fr 1fr; }
        .contact-email { display: inline-flex; gap: 12px; align-items: center; margin-top: 25px; padding-bottom: 10px; border-bottom: 1px solid var(--accent); color: white; font-size: clamp(13px,1.5vw,20px); text-decoration: none; }
        .social-links { display: flex; flex-wrap: wrap; gap: 22px; margin-top: 32px; }
        .social-links a { display: flex; gap: 8px; align-items: center; color: #aaa; font: 10px monospace; text-decoration: none; }
        .social-links a:hover { color: var(--accent); }.social-links svg { width: 15px; }
        .contact-visual { position: relative; height: 400px; display: grid; place-items: center; }
        .contact-ring { width: 260px; height: 260px; border: 1px solid var(--accent); border-radius: 50%; display: grid; place-items: center; box-shadow: 0 0 80px rgba(var(--glow),.2),inset 0 0 70px rgba(var(--glow),.12); animation: contactPulse 4s ease-in-out infinite; }
        .contact-ring:before, .contact-ring:after { content: ''; position: absolute; width: 330px; height: 130px; border: 1px solid rgba(var(--glow),.6); border-radius: 50%; transform: rotate(45deg); }
        .contact-ring:after { transform: rotate(-45deg); }
        .contact-ring span { color: var(--accent); font-size: 70px; font-weight: 950; }
        @keyframes contactPulse { 50% { transform: scale(1.06); box-shadow: 0 0 110px rgba(var(--glow),.35); } }
        .contact-orbit-text { position: absolute; bottom: 0; font: 9px monospace; color: #aaa; letter-spacing: 2px; text-align: center; }
        .bottom-navigation { position: absolute; z-index: 20; bottom: 0; left: 0; right: 0; height: 65px; border-top: 1px solid #ffffff20; display: flex; align-items: center; justify-content: space-between; padding: 0 5vw; background: #05050ac9; backdrop-filter: blur(16px); }
        .bottom-navigation>span { color: #777; font: 8px monospace; letter-spacing: 1px; }
        .bottom-navigation>div { display: flex; gap: 8px; }
        .bottom-navigation button:disabled { opacity: .25; cursor: not-allowed; }
        .page-indicators { position: absolute; z-index: 20; right: 2.5vw; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: 12px; }
        .page-indicators button { width: 7px; height: 7px; padding: 0; border: 0; border-radius: 10px; background: #ffffff55; transition: .3s; }
        .page-indicators button.dot-active { height: 27px; background: var(--accent); box-shadow: 0 0 13px var(--accent); }
        .certificate-modal { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #020207ed; backdrop-filter: blur(15px); padding: 55px 5vw 25px; }
        .modal-document { position: relative; width: min(100%,1000px); height: 78vh; }
        .certificate-modal p { color: white; font-size: 12px; }
        .modal-close { position: absolute; right: 25px; top: 20px; border: 1px solid #ffffff55; color: white; background: #ffffff12; padding: 10px; }
        @media(max-width:900px) {
          .screen { padding: 35px 7vw; }
          .home-layout { grid-template-columns: 1fr  .8fr; gap: 20px; }
          .home-copy h1 { font-size: clamp(42px,7vw,68px); }
          .content-layout, .projects-layout, .certificate-layout, .contact-layout { gap: 4vw; }
          .skills-grid { grid-template-columns: repeat(2,1fr); }
          .certificate-image { height: 100px; }
        }
        @media(max-width:650px) {
          .experience { min-height: 500px; }
          .navigation { height: 62px; padding: 0 17px; }
          .top-progress { top: 62px; }
          .nav-items { display: none; position: absolute; top: 62px; left: 0; right: 0; padding: 20px; background: #08070df2; flex-direction: column; align-items: stretch; gap: 4px; }
          .nav-items.nav-show { display: flex; }
          .nav-items button { text-align: left; padding: 13px; }
          .nav-contact { margin-left: auto; margin-right: 14px; padding: 9px; font-size: 8px; }
          .mobile-menu { display: block; }
          .screen-stage { inset: 64px 0 58px; }
          .screen { padding: 25px 24px 28px 19px; align-items: flex-start; overflow-y: auto; }
          .screen-active { animation: mobileEnter .55s both; }
          @keyframes mobileEnter { from { opacity: 0; transform: translateX(25px); } to { opacity: 1; transform: none; } }
          .home-layout, .content-layout, .projects-layout, .certificate-layout, .contact-layout { display: flex; flex-direction: column; align-items: stretch; gap: 20px; margin: auto 0; }
          .home-copy h1 { font-size: clamp(40px,11vw,65px); }
          .home-copy h3 { font-size: 10px; }
          .description { font-size: 12px; }
          .home-art { height: 270px; min-height: 270px; width: 100%; }
          .portrait { width: 43%; height: 85%; }
          .hero-orbit { width: 65%; }
          .orbit-b { width: 82%; }
          .hero-core { width: 65px; height: 65px; font-size: 19px; }
          .floating-label { font-size: 7px; padding: 8px; }
          .home-meta { font-size: 7px; gap: 13px; margin-top: 20px; }
          .section-heading h2, .projects-intro h2, .contact-copy h2 { font-size: clamp(39px,10vw,56px); }
          .about-visual { height: 270px; }
          .about-frame { width: 47%; height: 90%; }
          .about-stamp { font-size: 10px; padding: 10px; }
          .stats { gap: 22px; }
          .stats strong { font-size: 25px; }
          .skill-orbit { width: 155px; height: 155px; margin-top: 20px; }
          .orbit-center { width: 55px; height: 55px; }
          .orbit-word { font-size: 7px; }
          .skills-grid { grid-template-columns: repeat(2,1fr); }
          .skill-card { min-height: 90px; padding: 11px; }
          .skill-card strong { font-size: 12px; }
          .project-selector { margin-top: 12px; }
          .project-showcase { padding: 10px; }
          .project-image { height: 190px; }
          .project-details { padding-top: 13px; }
          .certificate-grid { grid-template-columns: repeat(2,1fr); max-height: none; overflow: visible; }
          .certificate-image { height: 82px; }
          .certificate-card { padding: 7px; }
          .certificate-card strong { font-size: 9px; }
          .certificate-card small { font-size: 7px; }
          .credential-count { margin-top: 15px; }
          .contact-visual { height: 220px; }
          .contact-ring { width: 145px; height: 145px; }
          .contact-ring:before, .contact-ring:after { width: 190px; height: 75px; }
          .contact-ring span { font-size: 40px; }
          .contact-orbit-text { font-size: 7px; }
          .bottom-navigation { height: 58px; padding: 0 15px; }
          .bottom-navigation>span { font-size: 6px; }
          .keyboard-hint { display: none; }
          .bottom-navigation button { width: 30px; height: 30px; }
          .section-number { top: 78px; right: 18px; font-size: 9px; }
          .page-indicators { display: none; }
        }
        @media(max-height:700px) and (min-width:651px) {
          .screen { padding-top: 25px; padding-bottom: 25px; }
          .home-art { height: 440px; }
          .certificate-image { height: 90px; }
          .skill-card { min-height: 90px; }
        }
        @media(prefers-reduced-motion:reduce) {
          *, *:before, *:after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>
    </main>
  );
}
