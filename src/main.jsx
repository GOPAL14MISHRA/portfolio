import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const profile = {
  name: "Gopal Mishra",
  role: "software Developer",
  email: "mishragopal532a20@gmail.com",
  github: "https://github.com/GOPAL14MISHRA",
  linkedin: "https://www.linkedin.com/in/gopal-mishra-403920324?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resume: "/resume.pdf"
};

const projects = [
  {
    number: "01",
    name: "Dharmik Threads",
    type: "E-commerce · Full Stack",
    description: "A responsive e-commerce platform for premium hardware products, with product catalogues, product details, admin product management and authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Firebase Auth"],
    link: "https://github.com/GOPAL14MISHRA/Dharmik-Threads",
    label: "View source"
  },
  {
    number: "02",
    name: "ChatApp",
    type: "Real-time communication",
    description: "A real-time chat application with Google authentication, Firestore-powered messaging, presence updates and typing indicators.",
    stack: ["React", "Firebase", "Firestore"],
    link: "https://chat-app27-gamma.vercel.app/",
    label: "Live project"
  },
  {
    number: "03",
    name: "Mega Blog Platform",
    type: "Frontend · State management",
    description: "A blog platform built with reusable React components, Redux state management, Appwrite integration and rich-text editing.",
    stack: ["React", "Redux", "Appwrite", "TinyMCE"],
    link: "https://github.com/GOPAL14MISHRA",
    label: "Explore GitHub"
  },
  {
    number: "04",
    name: "ApplyAI",
    type: "Full Stack · Productivity",
    description: "A job application assistant concept with mailbox sync, resume upload and optimization, job matching, and a full-stack API architecture.",
    stack: ["React", "Node.js", "MongoDB", "Redis", "AI APIs"],
    link: "https://github.com/GOPAL14MISHRA",
    label: "Explore GitHub"
  }
];

const skillGroups = [
  { title: "Programming", items: ["Java", "Data Structures & Algorithms", "JavaScript"] },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database & Tools", items: ["MongoDB", "MySQL", "Firebase", "Git", "GitHub"] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const current = sections.reverse().find(id => {
        const el = document.getElementById(id);
        return el && window.scrollY >= el.offsetTop - 180;
      });
      if (current) setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="noise" />
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">G<span>.</span></span><span>GOPAL MISHRA</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["about", "skills", "projects", "experience", "contact"].map(item =>
            <a key={item} className={active === item ? "active" : ""} href={`#${item}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
              <p className="hero-intro">Hey, I'm</p>
              <h1>Gopal<br /><span className="gradient-text">Mishra.</span></h1>
              <div className="role-line"><span className="role-bar" /> {profile.role} <span className="role-muted">/ Full Stack Developer</span></div>
              <p className="hero-description">I build practical digital experiences, solve problems with code, and turn ideas into reliable products.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">Explore my work <span>↗</span></a>
                <a className="btn btn-ghost" href="#contact">Let's connect</a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
                <a href={`mailto:${profile.email}`}>EMAIL ↗</a>
              </div>
            </div>
            <div className="hero-art" aria-label="Decorative developer graphic">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="code-card">
                <div className="code-top"><span /><span /><span /><small>developer.java</small></div>
                <div className="code-body">
                  <p><i>01</i> <b>class</b> <strong>Developer</strong> {"{"}</p>
                  <p><i>02</i> &nbsp; String name = <em>"Gopal"</em>;</p>
                  <p><i>03</i> &nbsp; String focus = <em>"Building"</em>;</p>
                  <p><i>04</i> &nbsp; <b>void</b> create() {"{"}</p>
                  <p><i>05</i> &nbsp;&nbsp; learn();</p>
                  <p><i>06</i> &nbsp;&nbsp; build();</p>
                  <p><i>07</i> &nbsp; {"}"}</p>
                  <p><i>08</i> {"}"}</p>
                  <div className="cursor-line"><span /></div>
                </div>
              </div>
              <div className="floating-chip chip-java">☕ JAVA</div>
              <div className="floating-chip chip-react">◈ REACT</div>
              <div className="floating-chip chip-dsa">⌘ DSA</div>
              <div className="hero-glow" />
            </div>
          </div>
          <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
          <div className="hero-index">01 / 06</div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading"><span className="section-kicker">01 — ABOUT ME</span><h2>Curious mind.<br /><span className="muted">Builder's mindset.</span></h2></div>
          <div className="about-layout">
            <div className="about-main">
              <p className="lead">I'm a Computer Science undergraduate who enjoys creating useful software and understanding how things work under the hood.</p>
              <p>My development journey spans problem-solving with Java and building full-stack web applications. I like breaking complex problems into smaller pieces, learning by building, and improving through feedback.</p>
              <p>Currently pursuing B.Tech in Computer Science at Bhagwan Parshuram Institute of Technology (GGSIPU), with an expected graduation in 2028.</p>
            </div>
            <div className="about-stats">
              <div className="stat-card"><strong>293<span>+</span></strong><small>LeetCode problems solved</small></div>
              <div className="stat-card"><strong>2028</strong><small>B.Tech graduation</small></div>
              <div className="stat-card"><strong>01</strong><small>Industry internship completed</small></div>
              <div className="stat-note">Always learning.<br /><span>Always shipping.</span></div>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="skills">
          <div className="section-heading"><span className="section-kicker">02 — TOOLKIT</span><h2>Technologies I<br /><span className="muted">work with.</span></h2></div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => <div className="skill-card" key={group.title}>
              <div className="skill-card-top"><span>0{index + 1}</span><span className="skill-arrow">↗</span></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </div>)}
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <div className="section-heading heading-row"><div><span className="section-kicker">03 — SELECTED WORK</span><h2>Things I've<br /><span className="muted">built.</span></h2></div><p className="heading-aside">A few projects where I turned concepts into working software.</p></div>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.label} for ${project.name}`}>↗<small>{project.label}</small></a>
            </article>)}
          </div>
        </section>

        <section className="section section-wrap" id="experience">
          <div className="section-heading"><span className="section-kicker">04 — EXPERIENCE</span><h2>Learning by<br /><span className="muted">doing.</span></h2></div>
          <div className="experience-card">
            <div className="experience-date">JUN 2026 — JUL 2026</div>
            <div className="experience-detail">
              <span className="experience-label">FULL STACK DEVELOPER INTERN</span>
              <h3>Chaotic Jack</h3>
              <p>Worked on Dharmik Threads, an e-commerce website for premium hardware products. Contributed to responsive UI, product catalogue and detail views, admin-side product management, authentication flow and frontend–backend integration.</p>
              <div className="project-stack"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>Firebase Auth</span></div>
            </div>
            <div className="experience-mark">✳</div>
          </div>
          <div className="education-row">
            <div><span className="section-kicker">EDUCATION</span><h3>B.Tech — Computer Science & Engineering</h3><p>Bhagwan Parshuram Institute of Technology · GGSIPU</p></div>
            <span className="education-year">2024 — 2028</span>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-kicker">05 — WHAT'S NEXT?</span>
            <h2>Have a good<br />project in <span className="gradient-text">mind?</span></h2>
            <p>I'm actively looking for internship opportunities where I can contribute, learn, and grow with a team.</p>
            <a className="btn btn-primary contact-btn" href={`mailto:${profile.email}`}>Say hello <span>↗</span></a>
            <div className="contact-bottom">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <div><a href={profile.github} target="_blank" rel="noreferrer">GITHUB ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><span>© {new Date().getFullYear()} GOPAL MISHRA</span><span>DESIGNED & BUILT WITH INTENTION <b>✳</b></span><a href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);