
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

const [formStatus, setFormStatus] = useState("");

const handleContactSubmit = async (e) => {
  e.preventDefault();
  setFormStatus("Sending...");

  try {
    const response = await fetch(
      "https://formspree.io/f/xrpkkyjn",
      {
        method: "POST",
        body: new FormData(e.target),
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (response.ok) {
      setFormStatus("Message sent successfully! Thank you for contacting me.");
      e.target.reset();
    } else {
      setFormStatus("Something went wrong. Please try again.");
    }
  } catch (error) {
    setFormStatus("Unable to send your message. Please try again.");
  }
};

  const navLinks = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Certificates",
  "Contact",
];
  const skills = [
    "Java",
    "Python",
    "JavaScript",
    "React.js",
    "HTML & CSS",
    "SQL",
    "Git & GitHub",
    "Data Structures & Algorithms",
  ];

  const projects = [
    {
      number: "01",
      title: "MPLADS Insight",
      description:
        "An AI-powered government project monitoring platform designed to identify anomalies, potential fraud risks, and inefficiencies in MPLADS implementation data.",
      tech: ["React", "Vite", "Tailwind CSS", "Python"],
      status: "In Development",
      github: "https://github.com/Dhananjay1207/SyntaxSquad",
    },
    {
      number: "02",
      title: "SmartSalary",
      description:
        "An AI-driven personal finance application for early-career professionals, offering personalized guidance on salary management, budgeting, and investments.",
      tech: ["Next.js", "AI", "Personal Finance"],
      status: "Live Demo",
      github: "https://github.com/Dhananjay1207/SyntaxSquad1",
      demo:
        "https://697643d8840b0b1754153f62--idyllic-starburst-3e50b3.netlify.app/onboarding",
    },
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          DG<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span></span> AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="intro">HELLO, I'M</p>

            <h1>
              Dhananjay
              <br />
              <span>Gupta.</span>
            </h1>

            <h2>
              Aspiring Software Engineer
              <span className="purple-dot">.</span>
            </h2>

            <p className="hero-description">
              I build modern web applications, solve problems with code,
              and continuously explore new technologies to become a better
              software engineer.
            </p>

            
<div className="hero-buttons">
  <a href="#projects" className="primary-btn">
    Explore My Work <ArrowUpRight size={18} />
  </a>

  <a href="#contact" className="secondary-btn">
    Contact Me
  </a>

 <a
  href="/Dhananjay_Gupta_Resume.pdf"
  download="Dhananjay_Gupta_Resume.pdf"
  className="secondary-btn"
>
  Download Resume
</a>
</div>


            <div className="social-links">
              <a
                href="https://github.com/Dhananjay1207"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href="https://www.linkedin.com/in/dhananjay-gupta-b9064b427/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Code2 />
              </a>

              <a
                href="mailto:dhananjaygabc@gmail.com"
                aria-label="Email"
              >
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow"></div>

            <div className="code-card">
              <div className="code-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>developer.js</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span> developer = {"{"}
                </p>
                <p className="indent">
                  name: <span className="code-green">'Dhananjay'</span>,
                </p>
                <p className="indent">
                  role: <span className="code-green">'Software Engineer'</span>,
                </p>
                <p className="indent">skills: [</p>
                <p className="indent2">
                  <span className="code-green">'React'</span>,{" "}
                  <span className="code-green">'Java'</span>,
                </p>
                <p className="indent2">
                  <span className="code-green">'Python'</span>,{" "}
                  <span className="code-green">'SQL'</span>
                </p>
                <p className="indent">],</p>
                <p className="indent">
                  learning: <span className="code-green">'Every Day'</span>,
                </p>
                <p className="indent">
                  passion: <span className="code-green">'Building Things'</span>
                </p>
                <p>{"};"}</p>
                <p className="code-comment">// Always improving 🚀</p>
              </div>
            </div>

            <div className="floating-icon icon-one">
              <Code2 />
            </div>
            <div className="floating-icon icon-two">{"{ }"}</div>
          </div>

          <a href="#about" className="scroll-down">
            SCROLL TO EXPLORE <ChevronDown size={16} />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT ME</div>

          <h2 className="section-title">
            Building technology to <span>solve real problems.</span>
          </h2>

          <p className="about-text">
            I'm Dhananjay Gupta, a third-year Computer Engineering
            student at MGM College of Engineering, with a CGPA of 8.4.
            I'm an aspiring software engineer passionate about building
            practical applications and exploring new technologies.

            I have experience working with Java, Python, React.js,
            PHP, and databases. I also completed a six-week internship
            in Data Analysis using Python at Milestone Institute of
            Technology. Currently, I'm strengthening my Data Structures
            and Algorithms skills while developing real-world projects.
          </p>

          <div className="about-stats">
            <div>
              <strong>8.4</strong>
              <span>Current CGPA</span>
            </div>

            <div>
              <strong>6 Weeks</strong>
              <span>Internship Experience</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Projects Worked On</span>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section skills-section" id="skills">
          <div className="section-label">02 / MY TOOLKIT</div>

          <h2 className="section-title">
            Technologies I <span>work with.</span>
          </h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                <Code2 size={19} />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

{/* EXPERIENCE & ACHIEVEMENTS SECTION */}
<section className="section experience-section" id="experience">
  <div className="section-label">03 / EXPERIENCE & ACHIEVEMENTS</div>

  <h2 className="section-title">
    My journey of <span>learning and building.</span>
  </h2>

  <div className="experience-grid">
    <article className="experience-card">
      <div className="experience-icon">
        <Code2 size={22} />
      </div>
      <span className="experience-tag">INTERNSHIP</span>
      <h3>Data Analysis Using Python</h3>
      <h4>Milestone Institute of Technology</h4>
      <p>
        Completed a six-week internship focused on data analysis
        using Python, including data cleaning, preprocessing,
        analysis and visualization.
      </p>
      <span className="experience-duration">6 Weeks</span>
    </article>

    <article className="experience-card">
      <div className="experience-icon">
        <Code2 size={22} />
      </div>
      <span className="experience-tag">HACKATHON</span>
      <h3>Smart India Hackathon</h3>
      <h4>Internal College Participation</h4>
      <p>
        Participated in the internal college-level Smart India
        Hackathon selection process and explored problem-solving
        through technology.
      </p>
    </article>

    <article className="experience-card">
      <div className="experience-icon">
        <Code2 size={22} />
      </div>
      <span className="experience-tag">HACKATHON</span>
      <h3>GDG Tech Rush</h3>
      <h4>Hackathon Participant</h4>
      <p>
        Participated in GDG Tech Rush and worked on SmartSalary,
        an AI-driven personal finance application.
      </p>
    </article>
  </div>
</section>


        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          <div className="section-label">04 / SELECTED WORK</div>

          <h2 className="section-title">
            Projects that reflect <span>my journey.</span>
          </h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <ArrowUpRight />
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-status">{project.status}</div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Code2 size={16} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>


{/* CERTIFICATES SECTION */}
<section className="section certificates-section" id="certificates">
  <div className="section-label">05 / CERTIFICATIONS & ACHIEVEMENTS</div>

  <h2 className="section-title">
    Proof of my <span>learning journey.</span>
  </h2>

  <div className="certificates-grid">

    <article className="certificate-card">
      <img
        src="/certificates/01_Industrial_Training_Data_Analysis_Python.webp"
        alt="Industrial Training Certificate"
      />
      <span className="certificate-tag">INDUSTRIAL TRAINING</span>
      <h3>Data Analysis and Visualization with Python</h3>
      <p>Milestone Institute of Technology</p>
      <a href="/certificates/01_Industrial_Training_Data_Analysis_Python.webp"
         target="_blank" rel="noopener noreferrer">
        View Certificate <ExternalLink size={16} />
      </a>
    </article>

    <article className="certificate-card">
      <img
        src="/certificates/02_Smart_India_Hackathon_2026.webp"
        alt="Smart India Hackathon Certificate"
      />
      <span className="certificate-tag">HACKATHON</span>
      <h3>Smart India Hackathon 2026</h3>
      <p>MGM College of Engineering & Technology</p>
      <a href="/certificates/02_Smart_India_Hackathon_2026.webp"
         target="_blank" rel="noopener noreferrer">
        View Certificate <ExternalLink size={16} />
      </a>
    </article>

    <article className="certificate-card">
      <img
        src="/certificates/04_TechBrain_2_Coders_Arena_2024.webp"
        alt="TechBrain 2.0 Certificate"
      />
      <span className="certificate-tag">COMPETITION</span>
      <h3>TechBrain 2.0 – Coder's Arena</h3>
      <p>A.R. Kalsekar Polytechnic</p>
      <a href="/certificates/04_TechBrain_2_Coders_Arena_2024.webp"
         target="_blank" rel="noopener noreferrer">
        View Certificate <ExternalLink size={16} />
      </a>
    </article>

    <article className="certificate-card">
      <img
        src="/certificates/05_GDG_TechRush_Appreciation_2026.webp"
        alt="GDG TechRush Certificate"
      />
      <span className="certificate-tag">CERTIFICATE OF APPRECIATION</span>
      <h3>GDG TechRush Hackathon</h3>
      <p>Google Developer Groups On Campus – MGM</p>
      <a href="/certificates/05_GDG_TechRush_Appreciation_2026.webp"
         target="_blank" rel="noopener noreferrer">
        View Certificate <ExternalLink size={16} />
      </a>
    </article>

    <article className="certificate-card">
      <img
        src="/certificates/06_IJARSCT_RFID_Attendance_Publication.webp"
        alt="RFID Attendance System Publication Certificate"
      />
      <span className="certificate-tag">RESEARCH PUBLICATION</span>
      <h3>RFID Attendance System</h3>
      <p>IJARSCT – Volume 5, Issue 7</p>
      <a href="/certificates/06_IJARSCT_RFID_Attendance_Publication.webp"
         target="_blank" rel="noopener noreferrer">
        View Certificate <ExternalLink size={16} />
      </a>
    </article>

  </div>

  <div className="education-certificate">
    <h3>Educational Qualification</h3>
    <p>Diploma in Computer Technology – First Distinction</p>
    <p>Maharashtra State Board of Technical Education · 2025</p>
    <a
      href="/certificates/03_Diploma_Computer_Technology.webp"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Diploma Certificate <ExternalLink size={16} />
    </a>
  </div>
</section>


{/* CONTACT SECTION */}
<section className="section contact-section" id="contact">
  <div className="section-label">06 / GET IN TOUCH</div>

  <h2 className="contact-title">
    Have an idea?
    <br />
    Let's <span>build it.</span>
  </h2>

  <p>
    I'm always interested in learning, collaborating and discussing
    interesting software projects. Feel free to contact me!
  </p>

  <form className="contact-form" onSubmit={handleContactSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Your Full Name"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email Address"
      required
    />

    <input
      type="text"
      name="subject"
      placeholder="Subject"
      required
    />

    <textarea
      name="message"
      placeholder="Write your message here..."
      rows="5"
      required
    />

    <button type="submit" className="primary-btn">
      Send Message <Mail size={18} />
    </button>

    {formStatus && (
      <p className="form-status" role="status">
        {formStatus}
      </p>
    )}
  </form>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          DG<span>.</span>
        </a>

        <p>Designed & Built by Dhananjay Gupta © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
