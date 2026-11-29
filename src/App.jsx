
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';
import './App.css';

const experiences = [
  {
    role: 'System Administrator',
    company: 'Sequretek IT Solutions',
    date: 'May 2026 – Present',
    description: 'Windows endpoint patch management, security updates, patch compliance, user account administration and IT troubleshooting.'
  },
  {
    role: 'Application Developer Intern',
    company: 'ParisarOne Technologies OPC Pvt. Ltd.',
    date: 'Jan 2026 – Mar 2026',
    description: 'Developed Flutter mobile applications and responsive web applications using HTML, CSS and JavaScript.'
  },
  {
    role: 'Web Developer',
    company: 'InternPe',
    date: 'July 2024 – August 2024',
    description: 'Designed and maintained websites, implemented features and improved performance and user experience.'
  }
];


function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <span className="eyebrow">
          <span className="status-dot"></span>
          SYSTEM ADMINISTRATOR & DEVELOPER
        </span>

        <h1 className="hero-title">
          KSHITIJ
          <br />
          <span>SHETTY.</span>
        </h1>

        <h2>Securing Systems. Building Experiences.</h2>

        <p>
          B.Sc. Information Technology graduate with experience
          in system administration, web development, programming,
          and database management.
        </p>

        <div className="actions">
          <NavLink to="/projects" className="btn">
            Explore My Work →
          </NavLink>

          <NavLink to="/contact" className="btn outline">
            Contact Me
          </NavLink>
        </div>

        <div className="hero-stats">
          <div>
            <strong>3</strong>
            <span>Professional Roles</span>
          </div>

          <div>
            <strong>9.5</strong>
            <span>CGPA</span>
          </div>

          <div>
            <strong>2026</strong>
            <span>Graduate</span>
          </div>
        </div>
      </div>

      {/* Neon KS logo - no image required */}
      <div className="hero-visual">
        <div className="hero-outer-ring">
          <div className="hero-inner-circle">
            <span>KS</span>
          </div>
        </div>
      </div>
    </section>
  );
}


function About() {
  return (
    <section className="page">
      <h1>About <span>Me</span></h1>
      <div className="card">
        <h2>My Journey</h2>
        <p>
          I have a strong interest in IT infrastructure, system
          administration and application development. My work
          includes Windows patch management, troubleshooting,
          web development and Flutter application development.
        </p>
      </div>
      <h2>Education</h2>
      <div className="grid">
        <div className="card">
          <h3>B.Sc. Information Technology</h3>
          <p>Vidyalankar School of Information Technology</p>
          <p>2023 – 2026 | CGPA: 9.5</p>
        </div>
        <div className="card">
          <h3>HSC</h3>
          <p>Guru Nanak Khalsa College</p>
          <p>2022 | 69%</p>
        </div>
        <div className="card">
          <h3>SSC</h3>
          <p>St. Paul High School</p>
          <p>2020 | 80%</p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="page">
      <h1>Work <span>Experience</span></h1>
      <div className="grid">
        {experiences.map((job) => (
          <article className="card" key={job.company}>
            <small>{job.date}</small>
            <h2>{job.role}</h2>
            <h3>{job.company}</h3>
            <p>{job.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    'C', 'C++', 'JavaScript', 'Python',
    'HTML', 'CSS', 'Flutter', 'MongoDB',
    'MySQL', 'SQL', 'Windows Administration',
    'Patch Management', 'Troubleshooting',
    'Communication', 'Teamwork', 'Leadership'
  ];

  return (
    <section className="page">
      <h1>Technical <span>Skills</span></h1>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill" key={skill}>✦ {skill}</div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: 'Smart Feedback Form Scheduling',
      description: 'A faculty feedback application featuring scheduled feedback collection, authentication and Firebase integration.',
      tech: 'Kotlin • Dart • Firebase'
    },
    {
      title: 'E-Commerce Website',
      description: 'A responsive e-commerce website with interactive pages and a user-friendly interface.',
      tech: 'HTML • CSS • JavaScript'
    },
    {
      title: 'Student Complaint Registration System',
      description: 'A system for students to register and manage complaints digitally.',
      tech: 'HTML • CSS • JavaScript • Java'
    }
  ];

  return (
    <section className="page">
      <h1>Featured <span>Projects</span></h1>
      <div className="grid">
        {projects.map((project) => (
          <article className="card" key={project.title}>
            <div className="project-symbol">⌘</div>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <small>{project.tech}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="page">
      <h1>My <span>Achievements</span></h1>
      <div className="grid">
        <div className="card"><h2>🥈 Semester 3</h2><p>Secured 2nd Rank</p></div>
        <div className="card"><h2>🏆 Semester 4</h2><p>Secured 1st Rank</p></div>
        <div className="card"><h2>💻 Hackathons</h2><p>Participated in college hackathons</p></div>
        <div className="card"><h2>🎤 Debate</h2><p>Runner-up in debate competition</p></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="page">
      <h1>Let's <span>Connect</span></h1>
      <div className="card contact">
        <h2>Have a project or opportunity?</h2>
        <p>I'm open to connecting about technology, IT roles and development projects.</p>
        <a href="mailto:shettykshitij214@gmail.com" className="btn">Email Me</a>
        <p><a href="tel:+919833709813">+91 9833709813</a></p>
        <p>
          <a href="https://www.linkedin.com/in/kshitij-shetty-181929283" target="_blank" rel="noopener noreferrer">
            View LinkedIn Profile ↗
          </a>
        </p>
      </div>
    </section>
  );
}

function App() {
  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/experience', 'Experience'],
    ['/skills', 'Skills'],
    ['/projects', 'Projects'],
    ['/achievements', 'Achievements'],
    ['/contact', 'Contact']
  ];

  return (
    <BrowserRouter>
      <header className="navbar">
        <NavLink to="/" className="logo">KS<span>.</span></NavLink>
        <nav>
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="page"><h1>404 — Page Not Found</h1><NavLink to="/" className="btn">Go Home</NavLink></section>} />
        </Routes>
      </main>
      <footer>© 2026 Kshitij Shetty · Built with React</footer>
    </BrowserRouter>
  );
}

export default App;
