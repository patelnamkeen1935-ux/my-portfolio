
import { useState } from 'react';
import { FaDesktop } from "react-icons/fa";
import { FaServer } from "react-icons/fa";
import {
  FaMoon,
  FaSun,
  FaHome,
  FaUser,
  FaCode,
  FaLaptopCode,
  FaGraduationCap,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaGithub,
  FaExternalLinkAlt,
  FaLinkedin,
  FaPencilAlt,
  FaBriefcase
} from 'react-icons/fa';

const navigation = [
  { label: 'Home', id: 'home', icon: FaHome },
  { label: 'About', id: 'about', icon: FaUser },
  { label: 'Skills', id: 'skills', icon: FaCode },
  { label: 'Projects', id: 'projects', icon: FaLaptopCode },
  { label: 'Education', id: 'education', icon: FaGraduationCap },
  { label: 'Experience', id: 'experience', icon: FaBriefcase },
  { label: 'Contact', id: 'contact', icon: FaEnvelope }
];

const projects = [
  {
    number: '01',
    title: 'Task Flow',
    description:
      'A task management application designed to organize and track daily tasks through a simple, user-friendly interface.',
    technologies: ['React', 'JavaScript', 'Bootstrap'],
    image:
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1000&q=85',
    github: '',
    demo: 'https://taskflow-com.web.app'
  },
  {
    number: '02',
    title: 'Weather Checker',
    description:
      'A weather application that lets users check weather information for different cities.',
    technologies: ['React', 'JavaScript', 'API Integration'],
    image:
      'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1000&q=85',
    github: '',
    demo: 'https://weather-city-check.web.app/'
  },
  {
    number: '03',
    title: 'Wexa AI — Developer Graph Explorer',
    description:
      'A developer graph exploration application for exploring developer profiles, technical skills, projects, and career connections.',
    technologies: ['AI', 'FastAPI', 'CognoDB Database'],
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    github: 'https://github.com/abhix2090/Wexa-ai-project',
    demo: 'https://wexa-com-fi.onrender.com'
  },
  {
    number: '04',
    title: 'Event Feedback System',
    description:
      'A full-stack web application for collecting event feedback using a React frontend, Flask backend, and SQLite database.',
    technologies: ['React', 'SQLite', 'Flask'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',
    github: 'https://github.com/abhix2090/Feedback.app',
    demo: 'https://feedback-frontend-ltqv.onrender.com/'
  }
];

const stats = [
  { number: '250+', label: 'CODING CHALLENGES' },
  { number: '100+', label: 'WEB INTERFACES' },
  { number: '50+', label: 'BACKEND APIs' },
  { number: '2', label: 'REAL WORLD PROJECTS' },
];

const EMAIL = 'misalsujal24@gmail.com';

const experience = [
  {
    company: 'Path Med Care',
    role: 'Full Stack Developer Intern',
    duration: 'September 2026 – Present',
    location: 'Remote · Bangalore',
    description: 'Contributing to full-stack development tasks and application features during the internship. Currently focusing on implementing features such as profiles and daily work flows. Working with application data, API communication, debugging and testing application features on Android devices. Collaborating with the development team to build, improve, and maintain application functionality. ',
    icon: FaPencilAlt
  },
  {
    company: 'ROSTRIS VERSE PRIVATE LIMITED',
    role: 'Python Developer Intern',
    duration: 'January 2025 – June 2025 · 6 months',
    location: 'Hybrid · Pune, Maharashtra, India',
    description: 'Gained internship experience in a professional work environment. Developed and integrated application components using React.js and Python. Worked with database operations and application data management. Gained some practical exposure to Linux, Cloud Computing.',
    icon: FaPencilAlt
  }
];

const skills = [
  'Python',
  'React JS',
  'Flutter',
  'AI',
  'JavaScript',
  'HTML & CSS',
  'Bootstrap',
  'Redux',
  'Django',
  'REST APIs',
  'Flask',
  'FastAPI',
  'Postman',
  'MySQL',
  'MongoDB',
  'Numpy',
  'Pandas',
  'SQLite',
  'ollama',
  'Git & GitHub'
];

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className={`portfolio ${darkMode ? 'dark-mode' : ''}`}>
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        
<div className="sidebar-profile">
  <div className="animated-laptop" aria-label="Animated AI laptop">
    <div className="laptop-screen">
      <div className="screen-content">
        <span className="ai-glow">✦</span>
        <span className="ai-text">SI</span>
        <span className="ai-caption">BUILDING FUTURE</span>
      </div>
    </div>

    <div className="laptop-base">
      <div className="laptop-keyboard" />
      <div className="laptop-trackpad" />
    </div>
  </div>

  <h2>Sujal Misal</h2>
  <p>Full Stack Developer</p>
</div>


        <nav className="sidebar-nav">
          {navigation.map(({ label, id, icon: Icon }) => (
            <button
              key={id}
              className={`nav-link-custom ${
                activeSection === id ? 'active' : ''
              }`}
              onClick={() => handleNavigation(id)}
            >
              <Icon className="nav-icon" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <p>© Copyright ©2026 All rights reserved | Sujal Misal </p>
        </div>
      </aside>

      <main className="main-content">
        <section id="home" className="content-section hero-section">
          <div className="section-inner">
            <p className="eyebrow">HELLO, WORLD!</p>

            <h1>
              I'm <span>Sujal Misal</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p className="section-description">
              I build web applications and enjoy turning ideas into
              practical digital experiences. I am continuously learning
              and improving my development skills.
              I work with modern technologies to develop interactive interfaces
              and create meaningful user experiences. I am continuously learning new tools,
              improving my coding and problem-solving skills, and exploring better ways 
              to build efficient, reliable, and scalable applications.
            </p>

            <div className="hero-actions">
              <button
                className="primary-btn"
                onClick={() => handleNavigation('projects')}
              >
                VIEW MY WORK <FaLaptopCode />
              </button>

              <a
                className="secondary-btn"
                href="/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                VIEW / DOWNLOAD CV
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/patelnamkeen1935-ux/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub Profile"
              >
                <FaGithub />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/sujal-misal-564492420/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-decoration">
  <div className="code-orbit orbit-one"></div>
  <div className="code-orbit orbit-two"></div>

  <span className="floating-code code-one">{"</>"}</span>
  <span className="floating-code code-two">{"<React />"}</span>
  <span className="floating-code code-three">{".py"}</span>
  <span className="floating-code code-four">API</span>
  <span className="floating-code code-five">01</span>
  <span className="floating-code code-six">{"{}"}</span>
  

  <div className="hero-code-center">
    <FaCode />
    <span>Build. Learn.</span>
    <span> Create.</span>
  </div>
</div>
        </section>

        <section id="about" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">ABOUT</p>
            <h2 className="section-title">WHO AM I?</h2>

            <p className="section-description">
              I’m a passionate Full Stack Developer who loves turning ideas into practical, user-friendly digital experiences. 
              I enjoy building applications that solve real-world problems and create meaningful impact. From crafting responsive 
              frontends to developing reliable backend APIs, I’m always eager to learn, experiment with new technologies, and improve 
              my skills through hands-on projects. I believe in writing clean code, thinking creatively, and growing with every challenge. 
              My goal is simple: keep building, keep learning, and turn innovative ideas into reality.
            </p>

            <div className="info-grid">
              <div className="info-card">
                <FaCode />
                <h3>Development</h3>
                <p>Building web applications and useful features.</p>
              </div>

              <div className="info-card">
                <FaDesktop />
                <h3>Frontend Development</h3>
                <p>Creating responsive, interactive user interfaces using React, JavaScript, Flutter, HTML, CSS, and Bootstrap.</p>
              </div>

               <div className="info-card">
                <FaServer />
                <h3>Backend Development</h3>
                <p>Creating REST APIs and backend services using Python, Django, and FastAPI.</p>
               </div>

              <div className="info-card">
                <FaLaptopCode />
                <h3>Problem Solving</h3>
                <p>Learning by debugging, testing, and improving code.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="hire-banner">
          <div>
            <h2>Happy to meet you.</h2>
            <h3>Let’s build something meaningful together.</h3>
            <button className="hire-btn" onClick={() => handleNavigation('home')}>
              Hire Me
            </button>
          </div>
        </section>

        <section className="stats-banner" aria-label="Development statistics">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <h2>{stat.number}</h2>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">MY SPECIALTY</p>
            <h2 className="section-title">MY SKILLS</h2>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill}>
                  <FaCode />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">MY WORK</p>
            <h2 className="section-title">RECENT PROJECTS</h2>

            <p className="section-description">
              Explore my web applications and development projects, featuring frontend interfaces, backend 
              integration, and practical software solutions. These projects are working properly on browser.
            </p>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-image-wrapper">
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      className="project-image"
                      loading="lazy"
                    />
                    <span className="project-category">
                      {project.technologies[0]}
                    </span>
                  </div>

                  <div className="project-content">
                    <span className="project-number">
                      PROJECT {project.number}
                    </span>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link project-github"
                        >
                          <FaGithub /> GitHub
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaExternalLinkAlt /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">EDUCATION</p>
            <h2 className="section-title">EDUCATION</h2>

            <div className="timeline-card">
              <FaGraduationCap />

              <div>
                <h3>B.Tech in CSE (Computer Science Engineering)</h3>
                <p>RGPV University,Bhopal,M.P.</p>
                <span>Computer Science & Engineering</span>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">EXPERIENCE</p>
            <h2 className="section-title">WORK EXPERIENCE</h2>

            <div className="experience-timeline">
              {experience.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="experience-item" key={item.company}>
                    <div className="experience-icon"><Icon /></div>
                    <div className="experience-card">
                      <h3>{item.role}</h3>
                      <h4>{item.company}</h4>
                      <p className="experience-duration">{item.duration}</p>
                      <p className="experience-location">{item.location}</p>
                      <p className="experience-description">{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="content-section">
          <div className="section-inner">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="section-title">CONTACT ME</h2>

            <p className="section-description">
              I am interested in entry-level development opportunities
              and projects where I can continue learning and contribute.
              Feel free to connect with me through Email, GitHub or LinkedIn.
            </p>

            <div className="contact-card">
              <FaEnvelope />

              <div>
                <h3>Have an opportunity?</h3>
                <p>
                  Connect with me to discuss development opportunities,
                  collaborations, or projects.
                </p>

                <a className="email-link" href={`mailto:${EMAIL}`}>
                  <FaEnvelope /> {EMAIL}
                </a>

                <div className="contact-links">
                  <a
                    href="https://github.com/patelnamkeen1935-ux/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>

                  <a
                    href="https://www.linkedin.com/in/sujal-misal-564492420/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="main-footer">
          © {new Date().getFullYear()} Sujal Misal
        </footer>
      </main>
    </div>
  );
}

export default App;