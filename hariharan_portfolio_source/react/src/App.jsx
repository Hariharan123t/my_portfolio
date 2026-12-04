import React, { useEffect, useState } from "react";
import "./style.css";

const projects = [
  {
    id: "fitness",
    className: "art-fitness",
    date: "Application development · September 2024",
    artTitle: "iOS Fitness Tracking Application",
    type: "Full-stack application",
    title: "Development of an iOS-Based Fitness Tracking Application",
    summary: "End-to-end fitness application work covering requirements, UI/UX wireframing, backend development and deployment. The application scope includes personalized reminders, social updates and task timeline management.",
    tags: ["iOS", "Java", "Figma", "Backend"],
    detail: "Architected and delivered a full-stack iOS fitness application, covering requirement gathering, UI/UX wireframing, backend development and deployment. Designed the interface in Figma and translated mockups into application screens. The project description includes a Java backend supporting user authentication, profile management, workout-data persistence and social activity feeds, alongside personalized workout reminders."
  },
  {
    id: "forest",
    className: "art-forest",
    date: "Research project · April 2023",
    artTitle: "Remote Forest Fire Detection",
    type: "Machine learning research",
    title: "Detection of Forest Fires in Remote Regions Using ML Techniques",
    summary: "Designed and evaluated a machine-learning pipeline for early fire detection in satellite imagery, including preprocessing, feature engineering and comparative model evaluation.",
    tags: ["Random Forest", "SVM", "CNN", "Satellite imagery"],
    detail: "Designed and evaluated a machine-learning pipeline to detect early signs of forest fires in satellite imagery from remote, sensor-sparse regions. Work included data preprocessing, feature engineering and model selection across Random Forest, SVM and CNN-based approaches. Findings were compiled into a research paper outlining algorithmic performance trade-offs and potential deployment strategies."
  },
  {
    id: "train",
    className: "art-train",
    date: "Research project · February 2025",
    artTitle: "Train Compartment Safety",
    type: "Computer vision research",
    title: "Detecting Criminal Activities in Train Compartments using ML Techniques",
    summary: "Proposed a surveillance system using computer vision and ML, with work involving video annotation, data augmentation, object detection and action-recognition evaluation.",
    tags: ["Computer Vision", "Object Detection", "Action Recognition"],
    detail: "Proposed a surveillance system using computer vision and machine learning to identify suspicious behaviour inside train compartments. Work included domain-specific video-data collection and annotation, data augmentation, object-detection and action-recognition model evaluation, and consideration of latency and edge-deployment constraints."
  }
];

const skills = [
  ["01 / LANGUAGE", "Java", "Programming"],
  ["02 / WEB", "HTML5", "Markup"],
  ["03 / WEB", "CSS3", "Styling"],
  ["04 / WEB", "JavaScript", "Client-side development"],
  ["05 / DATABASE", "MongoDB", "Database"],
  ["06 / DESIGN", "Figma", "UI/UX design"],
  ["07 / DOMAIN", "Machine Learning", "Algorithms"],
  ["08 / DOMAIN", "Computer Vision", "Visual analysis"],
  ["09 / DOMAIN", "Data Science", "Fundamentals"],
  ["10 / CORE", "Problem Solving", "Analytical skills"]
];

const certifications = [
  ["01", "Introduction to MongoDB", "MongoDB · 18 September 2024"],
  ["02", "Front End Development — HTML", "Great Learning · July 2024"],
  ["03", "Data Science Foundations", "Great Learning · August 2024"],
  ["04", "Oracle Cloud Infrastructure 2024 Certified", "Oracle University · 31 July 2024"]
];

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-head">
      <div className="section-kicker">{number} / {label}</div>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.className}`}>
        <div className="art-label">{project.date}</div>
        <div className="art-title">{project.artTitle}</div>
      </div>
      <div className="project-content">
        <div className="project-type">{project.type}</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <button className="details-btn" onClick={() => onOpen(project)}>PROJECT OVERVIEW ↗</button>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = event => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="modal open" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="section-kicker">{project.date}</div>
        <h2 id="modalTitle">{project.title}</h2>
        <p>{project.detail}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header>
        <div className="container nav">
          <a className="brand" href="#home">HARI<span>.</span></a>
          <button className="menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className={`nav-links ${menuOpen ? "show" : ""}`}>
            {["Overview", "Projects", "Expertise", "Profile", "Contact"].map((item, index) => (
              <a key={item} href={`#${["home", "projects", "expertise", "profile", "contact"][index]}`} onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </nav>
          <a className="nav-cta" href="mailto:hariharan83647@gmail.com">GET IN TOUCH ↗</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container"><div className="hero-inner">
            <div className="eyebrow">Computer Science & Engineering</div>
            <h1>S. <span>HARIHARAN</span></h1>
            <p className="hero-role">Software Development · Machine Learning · Computer Vision</p>
            <p className="hero-copy">Computer Science and Engineering professional with academic project experience in application development, backend systems, interface design and machine-learning research. Focused on translating technical requirements into structured, practical solutions.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">VIEW SELECTED WORK ↓</a>
              <a className="btn btn-secondary" href="mailto:hariharan83647@gmail.com">CONTACT</a>
            </div>
            <div className="hero-meta">
              <span><strong>CGPA</strong> &nbsp;8.0</span>
              <span><strong>INSTITUTION</strong> &nbsp;Saveetha School of Engineering</span>
              <span><strong>LOCATION</strong> &nbsp;Chennai, India</span>
            </div>
          </div></div>
        </section>

        <section className="section section-dark" id="projects"><div className="container">
          <SectionHeading number="01" label="Selected work" title="PROJECTS & RESEARCH" description="Academic and application-development work spanning full-stack implementation, machine learning and computer vision." />
          <div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />)}</div>
        </div></section>

        <section className="section" id="expertise"><div className="container">
          <SectionHeading number="02" label="Technical capabilities" title="TECHNICAL EXPERTISE" description="Programming languages, development technologies, tools and technical domains documented in my resume." />
          <div className="skills-grid">{skills.map(([index, name, detail]) => <div className="skill" key={name}><div className="skill-index">{index}</div><strong>{name}</strong><small>{detail}</small></div>)}</div>
        </div></section>

        <section className="section section-dark" id="profile"><div className="container">
          <SectionHeading number="03" label="Background" title="PROFILE & EDUCATION" />
          <div className="profile-grid">
            <div className="panel">
              <p>Computer Science and Engineering background with project experience across software application development, interface design, backend implementation and machine-learning research.</p>
              <p>Project work has involved translating requirements into application features, preparing and evaluating data for ML workflows, and considering practical implementation constraints. Areas of interest include software engineering, web technologies and applied AI.</p>
            </div>
            <div className="panel">
              <div className="section-kicker" style={{ marginBottom: 15 }}>Academic qualification</div>
              <div className="education-entry">
                <h3>Bachelor of Engineering</h3>
                <p>Computer Science and Engineering</p>
                <p>Saveetha School of Engineering, Chennai</p>
                <p className="education-meta">August 2022 – Present</p>
                <span className="cgpa">CGPA: 8.0</span>
              </div>
            </div>
          </div>
        </div></section>

        <section className="section" id="certifications"><div className="container">
          <SectionHeading number="04" label="Professional development" title="CERTIFICATIONS" />
          <div className="cert-grid">{certifications.map(([number, title, issuer]) => <article className="cert" key={number}><div className="cert-mark">{number}</div><h3>{title}</h3><p>{issuer}</p></article>)}</div>
        </div></section>

        <section className="section section-dark" id="contact"><div className="container">
          <div className="contact-panel">
            <div>
              <div className="section-kicker">05 / Contact</div>
              <h2>PROFESSIONAL ENQUIRIES</h2>
              <p>For opportunities, technical discussions or project collaboration, please use the contact details below.</p>
              <div className="contact-links">
                <a href="mailto:hariharan83647@gmail.com">hariharan83647@gmail.com</a>
                <a href="tel:+916383926903">+91 63839 26903</a>
              </div>
            </div>
            <a className="contact-button" href="mailto:hariharan83647@gmail.com">SEND AN EMAIL ↗</a>
          </div>
        </div></section>
      </main>

      <footer><div className="container footer-inner"><strong>© {new Date().getFullYear()} S. Hariharan</strong><span>Software Development · Machine Learning · Computer Vision</span></div></footer>
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
