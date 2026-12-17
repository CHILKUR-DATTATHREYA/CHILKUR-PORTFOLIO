
"use client";

import { useEffect, useState } from "react";

type Section = "home" | "about" | "skills" | "projects" | "education" | "certificates" | "contact";

const sections: { id: Section; label: string; number: string }[] = [
  { id: "home", label: "Home", number: "01" },
  { id: "about", label: "About", number: "02" },
  { id: "skills", label: "Skills", number: "03" },
  { id: "projects", label: "Projects", number: "04" },
  { id: "education", label: "Education", number: "05" },
  { id: "certificates", label: "Credentials", number: "06" },
  { id: "contact", label: "Contact", number: "07" },
];

const projects = [
  {
    number: "01",
    name: "CSK Electronics",
    type: "TV Repair & Service System",
    description: "A web application developed for a TV repair and service business.",
    tech: ["Python", "REST APIs", "Application Development"],
    image: "/project-reference-01.webp",
    live: "https://share.google/RyLamGMXFqRps5Bfl",
    github: "https://github.com/CHILKUR-DATTATHREYA/csk",
  },
  {
    number: "02",
    name: "ContextChatBot",
    type: "AI Context-Aware Conversational Assistant",
    description: "An AI-powered conversational application designed to work with context and user questions.",
    tech: ["Python", "Flask", "NLP", "Generative AI"],
    image: "/project-reference-02.webp",
    live: "https://context-chat-bot.vercel.app/",
    github: "https://github.com/CHILKUR-DATTATHREYA/ContextChatBot",
  },
  {
    number: "03",
    name: "Aura AI",
    type: "Recruitment Assessment",
    description: "An AI-powered recruitment assessment application.",
    tech: ["AI", "Python", "Full Stack"],
    image: "/project-reference-03.webp",
    live: "https://aura-ai-recruitment-assessment.vercel.app/",
    github: "https://github.com/CHILKUR-DATTATHREYA/aura-ai-assistant",
  },
];

const skills = [
  { title: "Programming", values: ["Python", "Java", "JavaScript", "C", "SQL"] },
  { title: "Web Development", values: ["HTML", "CSS", "Flask", "REST APIs"] },
  { title: "Database", values: ["MySQL", "DBMS"] },
  { title: "Core Concepts", values: ["Data Structures", "Operating Systems", "Machine Learning"] },
  { title: "Platforms & Tools", values: ["ServiceNow", "Salesforce", "Git", "GitHub", "VS Code"] },
];

const certificates = [
  { name: "ServiceNow Certified System Administrator", issuer: "ServiceNow", image: "/certificate-servicenow-csa.png" },
  { name: "ServiceNow Certified Application Developer", issuer: "ServiceNow", image: "/certificate-servicenow-cad.png" },
  { name: "Salesforce Certified Agentforce Specialist", issuer: "Salesforce", image: "/certificate-salesforce-agentforce.png" },
  { name: "Cisco AI Training", issuer: "Cisco", image: "/certificate-cisco-ai.png" },
  { name: "AWS Training", issuer: "AWS", image: "/certificate-aws-training.png" },
];

export default function Portfolio() {
  const [active, setActive] = useState<Section>("home");
  const [intro, setIntro] = useState(true);
  const [certificate, setCertificate] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 5200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.dataset.section = active;
  }, [active]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCertificate(null);
      if (event.key === "ArrowRight") {
        setActive(sections[(sections.findIndex(s => s.id === active) + 1) % sections.length].id);
      }
      if (event.key === "ArrowLeft") {
        setActive(sections[(sections.findIndex(s => s.id === active) - 1 + sections.length) % sections.length].id);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [active]);

  const navigate = (id: Section) => {
    setActive(id);
    setMenu(false);
    setCertificate(null);
  };

  const currentIndex = sections.findIndex(s => s.id === active);

  return (
    <main className={`portfolio section-${active} theme-${theme}`} data-theme={theme}>
      <div className="ambient-light light-a" />
      <div className="ambient-light light-b" />
      <div className="light-streak" />
      <div className="grain" />

      {intro && (
        <div className="cinematic-intro">
          <div className="intro-topline">
            <span>INDEPENDENT DEVELOPER</span>
            <span>HYDERABAD / INDIA</span>
          </div>

          <div className="intro-center">
            <div className="intro-overline">THE PORTFOLIO OF</div>
            <div className="intro-name">
              <span>CHILKUR</span>
              <span>DATTATHREYA</span>
            </div>
            <div className="intro-role">FULL STACK DEVELOPER</div>
            <div className="intro-loading"><span /></div>
          </div>

          <div className="intro-bottomline">
            <span>DESIGN. DEVELOP. DEPLOY.</span>
            <button onClick={() => setIntro(false)}>SKIP INTRO ↗</button>
          </div>
        </div>
      )}

      <header className="navbar">
        <button className="brand" onClick={() => navigate("home")}>
          <span className="brand-mark">D.</span>
          <span className="brand-name">DATTATHREYA<small>DEVELOPER PORTFOLIO</small></span>
        </button>

        <button className="mobile-menu" onClick={() => setMenu(!menu)}>
          {menu ? "✕" : "☰"}
        </button>

        <nav className={menu ? "nav-links nav-open" : "nav-links"}>
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => navigate(section.id)}
              className={active === section.id ? "nav-item active" : "nav-item"}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme(current => current === "dark" ? "light" : "dark")}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        >
          <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
          <small>{theme === "dark" ? "LIGHT" : "DARK"}</small>
        </button>

        <a className="nav-cta" href="mailto:dattathreyachilkur@gmail.com">
          LET'S TALK <span>↗</span>
        </a>
      </header>

      <div className="page-area">
        <aside className="side-index">
          <span className="side-caption">NAVIGATION</span>
          <div className="index-list">
            {sections.map((section, i) => (
              <button
                key={section.id}
                className={active === section.id ? "index-dot selected" : "index-dot"}
                onClick={() => navigate(section.id)}
                title={section.label}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          <span className="side-caption vertical">SCROLL LESS · EXPLORE MORE</span>
        </aside>

        <div className="page-content" key={active}>
          {active === "home" && (
            <section className="screen home-screen">
              <div className="hero-copy">
                <div className="availability"><i /> AVAILABLE FOR OPPORTUNITIES</div>
                <p className="hero-kicker">HELLO, I'M</p>
                <h1 className="hero-name">
                  CHILKUR
                  <span>DATTATHREYA<span className="red-period">.</span></span>
                </h1>
                <div className="hero-profession"><i /> FULL STACK DEVELOPER</div>
                <p className="hero-description">
                  I transform ideas into digital experiences through software
                  development, intelligent applications and creative problem solving.
                </p>
                <div className="hero-buttons">
                  <button className="red-button" onClick={() => navigate("projects")}>
                    EXPLORE MY WORK <span>↗</span>
                  </button>
                  <button className="dark-button" onClick={() => navigate("about")}>
                    DISCOVER MORE
                  </button>
                </div>
                <div className="hero-socials">
                  <a href="https://github.com/CHILKUR-DATTATHREYA" target="_blank" rel="noreferrer">GITHUB ↗</a>
                  <a href="https://www.linkedin.com/in/chilkur-dattathreya-344957285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
                  <span>HYDERABAD, INDIA</span>
                </div>
              </div>

              <div className="hero-art">
                <div className="hero-ring ring-one" />
                <div className="hero-ring ring-two" />
                <div className="hero-ring ring-three" />
                <div className="hero-photo">
                  <img src="/profile.jpeg" alt="Chilkur Dattathreya" />
                  <div className="photo-gradient" />
                  <div className="photo-label">
                    <span>THE PERSON BEHIND THE CODE</span>
                    <strong>BUILDING WHAT'S NEXT.</strong>
                  </div>
                </div>
                <div className="hero-float float-one">CREATIVE THINKING <b>✳</b></div>
                <div className="hero-float float-two">DEVELOPER / 2026</div>
                <div className="hero-art-number">01 — 07</div>
              </div>
            </section>
          )}

          {active === "about" && (
            <section className="screen">
              <SectionTitle number="02" label="GET TO KNOW ME" title="Beyond the code." description="A little about the person behind the projects." />
              <div className="about-layout">
                <div className="about-photo">
                  <img src="/profile.jpeg" alt="Chilkur Dattathreya" />
                  <span>HYDERABAD / INDIA</span>
                </div>
                <div className="about-content">
                  <div className="red-panel">
                    <small>MY INTRODUCTION</small>
                    <h3>Curiosity drives me. Building keeps me moving.</h3>
                    <p>
                      I'm a Computer Science Engineering undergraduate at CMR
                      College of Engineering & Technology. I enjoy developing
                      software applications, exploring AI technologies and
                      building full-stack solutions.
                    </p>
                    <p>
                      My journey includes practical project development,
                      internship experience and professional platform
                      certifications. I believe in learning by building.
                    </p>
                  </div>
                  <div className="stats">
                    <Stat value="2027" label="GRADUATION" />
                    <Stat value="8.11" label="CGPA / 10" />
                    <Stat value="03" label="FEATURED PROJECTS" />
                  </div>
                  <div className="quote-line">“LEARN CONSTANTLY. BUILD FEARLESSLY.”</div>
                </div>
              </div>
            </section>
          )}

          {active === "skills" && (
            <section className="screen">
              <SectionTitle number="03" label="MY TOOLKIT" title="Skills & technologies." description="The tools and concepts I use to turn ideas into applications." />
              <div className="skills-layout">
                <div className="skill-list">
                  {skills.map((group, i) => (
                    <div className="skill-card" key={group.title}>
                      <div className="skill-heading">
                        <span>0{i + 1}</span>
                        <h3>{group.title}</h3>
                        <b>{group.values.length} ITEMS</b>
                      </div>
                      <div className="skill-tags">
                        {group.values.map(skill => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="skill-feature">
                  <div className="skill-emblem">DEV<span>✳</span></div>
                  <small>MY APPROACH</small>
                  <h3>Learn it.<br />Build it.<br /><em>Improve it.</em></h3>
                  <p>Strong fundamentals, practical implementation and continuous learning.</p>
                  <div className="skill-feature-line">01 — PROBLEM SOLVING</div>
                  <div className="skill-feature-line">02 — DEVELOPMENT</div>
                  <div className="skill-feature-line">03 — CONTINUOUS LEARNING</div>
                </div>
              </div>
            </section>
          )}

          {active === "projects" && (
            <section className="screen">
              <SectionTitle number="04" label="SELECTED WORK" title="Things I've built." description="Explore my featured applications and development work." />
              <div className="projects-grid">
                {projects.map(project => (
                  <article className="project-card" key={project.number}>
                    <div className="project-meta">
                      <span>PROJECT / {project.number}</span><b>↗</b>
                    </div>
                    <div className="project-image">
                      <img src={project.image} alt={project.name} />
                      <div className="project-image-caption">{project.name}</div>
                    </div>
                    <div className="project-body">
                      <small>{project.type}</small>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      <div className="project-tech">
                        {project.tech.map(t => <span key={t}>{t}</span>)}
                      </div>
                      <div className="project-actions">
                        <a href={project.live} target="_blank" rel="noreferrer">LIVE APPLICATION ↗</a>
                        <a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE ↗</a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {active === "education" && (
            <section className="screen">
              <SectionTitle number="05" label="ACADEMIC JOURNEY" title="Learning in progress." description="The academic foundation behind my technical journey." />
              <div className="education-layout">
                <div className="education-list">
                  <Education year="2024 — 2027" type="BACHELOR'S DEGREE" title="B.Tech — Computer Science & Engineering" place="CMR College of Engineering & Technology" score="CGPA 8.11 / 10" />
                  <Education year="2021 — 2024" type="DIPLOMA" title="Diploma — Computer Science" place="Pallavi Engineering College" score="CGPA 8.32 / 10" />
                  <Education year="2021" type="SCHOOL EDUCATION" title="Secondary School Certificate" place="SSC" />
                </div>
                <div className="education-highlight">
                  <small>THE NEXT CHAPTER</small>
                  <strong>2027</strong>
                  <h3>Building towards the next opportunity.</h3>
                  <p>Each stage has strengthened my computer science foundation and encouraged me to explore practical development.</p>
                  <button className="red-button" onClick={() => navigate("certificates")}>VIEW CREDENTIALS ↗</button>
                </div>
              </div>
            </section>
          )}

          {active === "certificates" && (
            <section className="screen">
              <SectionTitle number="06" label="PROFESSIONAL DEVELOPMENT" title="Credentials." description="Select a credential to open its certificate." />
              <div className="certificate-grid">
                {certificates.map((item, i) => (
                  <button className="certificate-card" key={item.name} onClick={() => setCertificate(i)}>
                    <span className="certificate-count">CREDENTIAL / 0{i + 1}</span>
                    <span className="certificate-symbol">✳</span>
                    <small>{item.issuer}</small>
                    <strong>{item.name}</strong>
                    <span className="certificate-view">VIEW CERTIFICATE ↗</span>
                  </button>
                ))}
              </div>
              {certificate !== null && (
                <div className="certificate-modal" onClick={() => setCertificate(null)}>
                  <div className="certificate-window" onClick={e => e.stopPropagation()}>
                    <div className="certificate-window-head">
                      <div>
                        <small>CERTIFICATE PREVIEW</small>
                        <h3>{certificates[certificate].name}</h3>
                      </div>
                      <button onClick={() => setCertificate(null)}>✕</button>
                    </div>
                    <img src={certificates[certificate].image} alt={certificates[certificate].name} />
                    <a href={certificates[certificate].image} target="_blank" rel="noreferrer">OPEN FULL IMAGE ↗</a>
                  </div>
                </div>
              )}
            </section>
          )}

          {active === "contact" && (
            <section className="screen contact-screen">
              <div className="contact-content">
                <small>07 / LET'S CONNECT</small>
                <h2>Have an idea?<br /><em>Let's build it.</em></h2>
                <p>Interested in collaborating, discussing opportunities or connecting about technology? Reach out.</p>
                <a className="contact-email" href="mailto:dattathreyachilkur@gmail.com">
                  dattathreyachilkur@gmail.com <span>↗</span>
                </a>
                <div className="contact-socials">
                  <a href="https://github.com/CHILKUR-DATTATHREYA" target="_blank" rel="noreferrer">GITHUB ↗</a>
                  <a href="https://www.linkedin.com/in/chilkur-dattathreya-344957285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
                </div>
              </div>
              <div className="contact-graphic"><div /><div /><strong>D.</strong></div>
              <div className="contact-footer"><span>CHILKUR DATTATHREYA</span><span>FULL STACK DEVELOPER</span><span>© 2026</span></div>
            </section>
          )}
        </div>
      </div>

      <footer className="bottom-bar">
        <span>PORTFOLIO / 2026</span>
        <div className="progress-track"><span style={{ width: `${((currentIndex + 1) / sections.length) * 100}%` }} /></div>
        <div className="page-navigation">
          <button onClick={() => navigate(sections[(currentIndex - 1 + sections.length) % sections.length].id)}>←</button>
          <span>{String(currentIndex + 1).padStart(2, "0")} / 07</span>
          <button onClick={() => navigate(sections[(currentIndex + 1) % sections.length].id)}>→</button>
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({ number, label, title, description }: { number: string; label: string; title: string; description: string }) {
  return (
    <div className="section-title">
      <div><small>{number} / 07</small><span>{label}</span></div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return <div className="stat"><strong>{value}</strong><span>{label}</span></div>;
}

function Education({ year, type, title, place, score }: { year: string; type: string; title: string; place: string; score?: string }) {
  return (
    <div className="education-card">
      <span className="education-year">{year}</span>
      <div className="education-marker" />
      <div><small>{type}</small><h3>{title}</h3><p>{place}</p>{score && <b>{score}</b>}</div>
    </div>
  );
}
