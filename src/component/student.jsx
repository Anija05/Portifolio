import React from "react";
import quizImage from "../assets/quiz.png";
import templifyImage from "../assets/templify.png";
import boutiqueImage from "../assets/boutique.png";
import profileImage from "../assets/profile.png";

const skills = [
  { name: "HTML", symbol: "</>", type: "Structure" },
  { name: "CSS", symbol: "#", type: "Visual design" },
  { name: "JavaScript", symbol: "JS", type: "Interactivity" },
  { name: "React", symbol: "⚛", type: "Frontend" },
  { name: "SQL", symbol: "▤", type: "Data" },
  { name: "Django", symbol: "dj", type: "Backend" },
];

const headlineFirstLine = "Software";
const headlineSecondLine = "Developer";
const headlineLength = headlineFirstLine.length + headlineSecondLine.length;

const projects = [
  {
    number: "01",
    category: "FULL STACK · DJANGO",
    title: "Online Quiz Management",
    description:
      "An interactive Django quiz app with sign-in, multiple-choice questions, scoring, and result tracking.",
    tags: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
    theme: "project-peach",
    visual: (
      <img className="project-image" src={quizImage} alt="Online quiz page with multiple-choice questions" />
    ),
  },
  {
    number: "02",
    category: "FULL STACK · MARKETPLACE",
    title: "Templify – Website Template Marketplace",
    description:
      "A website-template marketplace where customers browse and buy templates, while admins manage listings.",
    tags: ["React.js", "Python", "Django REST Framework", "SQLite", "Razorpay"],
    theme: "project-lilac",
    visual: (
      <img className="project-image" src={templifyImage} alt="Templify website template management dashboard" />
    ),
  },
  {
    number: "03",
    category: "FRONTEND · BOUTIQUE",
    title: "Boutique Management Website",
    description:
      "A responsive boutique site for browsing clothing collections and viewing product details.",
    tags: ["HTML", "CSS", "JavaScript"],
    theme: "project-mint",
    url: "https://eloquent-blancmange-860a30.netlify.app/",
    visual: (
      <img className="project-image" src={boutiqueImage} alt="Boutique fashion website featuring a clothing collection" />
    ),
  },
];

function App() {
  const [visibleHeadlineCharacters, setVisibleHeadlineCharacters] = React.useState(0);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleHeadlineCharacters(headlineLength);
      return;
    }

    const isComplete = visibleHeadlineCharacters >= headlineLength;
    const timeout = window.setTimeout(
      () => setVisibleHeadlineCharacters(isComplete ? 0 : visibleHeadlineCharacters + 1),
      isComplete ? 900 : 75
    );

    return () => window.clearTimeout(timeout);
  }, [visibleHeadlineCharacters]);

  return (
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">HELLO, I’M ANIJA</div>
          <h1 aria-label="Software Developer">
            <span className="hero-title-line">
              {headlineFirstLine.slice(0, visibleHeadlineCharacters)}
            </span>
            <span className="hero-title-line">
              <span>{headlineSecondLine.slice(0, Math.max(0, visibleHeadlineCharacters - headlineFirstLine.length))}</span>
              <span className="hero-title-caret" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-intro">
            I create clear, thoughtful web experiences and enjoy turning ideas into
            useful projects as I grow across frontend and backend development.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">Explore my work <span>↗</span></a>
          </div>
          <div className="hero-footnote"><span>✳</span> Frontend-minded. Full-stack curious.</div>
        </div>
        <div className="hero-art">
          <div className="portrait-scene">
            <img className="portrait-image" src={profileImage} alt="Anija" />
          </div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-label"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="about-content">
          <h2>Curious by nature.<br /><span>Thoughtful by design.</span></h2>
          <div className="about-details">
            <p>
              Hi, I’m Anija — a software developer who enjoys turning ideas into
              <strong> clear, useful, and welcoming web experiences.</strong>{" "}
              I care about the details, from how an interface feels to how it
              works behind the scenes.
            </p>
            <p>
              I’m building my skills across the stack, using React and
              JavaScript for the frontend and SQL and Django on the backend.
              Each project is a chance to learn, refine my craft, and make
              something a little better.
            </p>
          </div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <div className="section-label"><span>02</span> MY SKILLS</div>
        <div className="skills-heading">
          <h2>Tools to turn ideas<br /><span>into real things.</span></h2>
          <p>From the browser to the database, here’s what I work with.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className={`skill-card skill-card-${index}`} key={skill.name}>
              <span className="skill-icon">{skill.symbol}</span>
              <span className="skill-type">{skill.type}</span>
              <h3>{skill.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="education section-wrap" id="education">
        <div className="section-label"><span>03</span> MY EDUCATION</div>
        <div className="education-card">
          <div className="education-degree">
            <span className="education-icon">CSE</span>
            <div>
              <small>BACHELOR’S DEGREE</small>
              <h2>Computer Science and Engineering</h2>
            </div>
          </div>
          <p>Building a strong foundation in software development, computer systems, programming, and problem-solving.</p>
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="section-label"><span>04</span> MY PROJECTS</div>
        <div className="projects-heading">
          <h2>A few things<br /><span>I’ve been making.</span></h2>
          <p>A collection of ideas, experiments, and projects<br />made with care and a healthy dose of curiosity.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.theme}`}>
                <span className="project-number">{project.number}</span>
                {project.visual}
              </div>
              <div className="project-info">
                <div className="project-meta"><span>{project.category}</span><span className="project-arrow">↗</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {project.url && (
                  <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="projects-note"><span>✳</span> These are personal project concepts — more real-world work coming soon.</div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-label"><span>05</span> CONTACT</div>
        <div className="contact-heading">
          <h2>Let’s connect.</h2>
          <p>Find me across email and social profiles.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:anijass2005@gmail.com">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 8 8-6H4l8 6Zm0 2L4 9v8h16V9l-8 6Z" />
              </svg>
            </span>
            <span><small>MAIL</small><strong>Email</strong></span>
            <b aria-hidden="true">↗</b>
          </a>
          <a href="https://github.com/Anija05" target="_blank" rel="noopener noreferrer">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </span>
            <span><small>CODE</small><strong>GitHub</strong></span>
            <b aria-hidden="true">↗</b>
          </a>
          <a href="https://www.linkedin.com/in/anija-s-s/" target="_blank" rel="noopener noreferrer">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M5.3 7.4A2.2 2.2 0 1 0 5.3 3a2.2 2.2 0 0 0 0 4.4ZM3.4 9.1h3.8V21H3.4V9.1ZM9.3 9.1h3.6v1.6h.05c.5-.95 1.73-1.95 3.56-1.95 3.8 0 4.5 2.5 4.5 5.75V21h-3.8v-5.85c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9.3V9.1Z" />
              </svg>
            </span>
            <span><small>NETWORK</small><strong>LinkedIn</strong></span>
            <b aria-hidden="true">↗</b>
          </a>
        </div>
      </section>

      <footer className="footer section-wrap">
        <span>Designed & built with curiosity <b>✳</b> © {new Date().getFullYear()} Anija</span>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;
