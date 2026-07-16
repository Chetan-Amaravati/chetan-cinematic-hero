'use client'

import VideoIntro from '../components/VideoIntro/VideoIntro'
import styles from './page.module.css'

export default function HomePage() {
  return (
    <main className={styles.main}>
      {/* 1. Cinematic Hero Section */}
      <VideoIntro
        videoSrc="/videos/chetan-hero.mp4"
        eyebrow="Full Stack Developer — Java · AI / Data Science"
        firstName="Chetan"
        lastName="Amaravati"
        role="B.E in Artificial Intelligence & Data Science and Java Full Stack Developer Intern at TAP Academy, building high-performance web products."
        nextSectionId="projects"
      />

      {/* 2. Projects Section */}
      <section id="projects" className={styles.section}>
        <div className={styles.header}>
          <span className={styles.tagline}>Selected Work</span>
          <h2 className={styles.title}>Projects</h2>
        </div>

        <div className={styles.projectsGrid}>
          {/* Project 1 */}
          <div className={styles.projectCard}>
            <div className={styles.projectMeta}>
              <span className={styles.projectNumber}>JAN 2026 – MAY 2026</span>
            </div>
            <h3 className={styles.projectTitle}>FashionStore</h3>
            <p className={styles.projectDescription}>
              Built a full-stack FashionStore web application with authentication, cart, and checkout features. Developed a responsive e-commerce UI for Men, Women, and Kids collections, integrating MySQL for stable database management.
            </p>
            <div className={styles.projectTags}>
              <span className={styles.tag}>Java</span>
              <span className={styles.tag}>JSP</span>
              <span className={styles.tag}>Servlets</span>
              <span className={styles.tag}>JDBC</span>
              <span className={styles.tag}>MySQL</span>
            </div>
          </div>

          {/* Project 2 */}
          <div className={styles.projectCard}>
            <div className={styles.projectMeta}>
              <span className={styles.projectNumber}>MAR 2025 – DEC 2025</span>
            </div>
            <h3 className={styles.projectTitle}>Resume Parser</h3>
            <p className={styles.projectDescription}>
              Developed an AI-based resume parser for extracting structured data from PDF and DOCX files. Built a Streamlit web interface with drag-and-drop upload functionality, improving screening efficiency using NLP keyword extraction.
            </p>
            <div className={styles.projectTags}>
              <span className={styles.tag}>Python</span>
              <span className={styles.tag}>NLP</span>
              <span className={styles.tag}>Streamlit</span>
            </div>
          </div>

          {/* Project 3 */}
          <div className={styles.projectCard}>
            <div className={styles.projectMeta}>
              <span className={styles.projectNumber}>FEB 2025</span>
            </div>
            <h3 className={styles.projectTitle}>DocuNotary</h3>
            <p className={styles.projectDescription}>
              Built a blockchain-based document verification and notarization system. Implemented SHA-256 hashing and MetaMask authentication for secure validation, deploying optimized smart contracts on Ganache testnet.
            </p>
            <div className={styles.projectTags}>
              <span className={styles.tag}>Solidity</span>
              <span className={styles.tag}>Ethereum</span>
              <span className={styles.tag}>Web3.js</span>
              <span className={styles.tag}>Ganache</span>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* 3. Experience Section */}
      <section id="experience" className={styles.section}>
        <div className={styles.header}>
          <span className={styles.tagline}>Professional History</span>
          <h2 className={styles.title}>Experience</h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <span className={styles.timelineDot} />
            <div className={styles.timelineHeader}>
              <div>
                <h3 className={styles.timelineRole}>Java Full Stack Developer Intern</h3>
                <span className={styles.timelineCompany}>TAP Academy</span>
              </div>
              <span className={styles.timelineDate}>JAN 2026 – PRESENT</span>
            </div>
            <ul className={styles.bulletList}>
              <li className={styles.bulletItem}>Learned and implemented Core Java and Object-Oriented Programming concepts.</li>
              <li className={styles.bulletItem}>Developed full-stack web applications using Java, JSP, Servlets, JDBC, HTML, CSS, and MySQL.</li>
              <li className={styles.bulletItem}>Built real-time projects including authentication, cart management, and checkout systems.</li>
              <li className={styles.bulletItem}>Improved backend development and problem-solving skills through hands-on coding practice.</li>
            </ul>
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* 4. Education & Achievements Section */}
      <section id="education" className={styles.section}>
        <div className={styles.aboutGrid}>
          {/* Education list */}
          <div>
            <div className={styles.header}>
              <span className={styles.tagline}>Academic Path</span>
              <h2 className={styles.title}>Education</h2>
            </div>
            <div className={styles.skillsContainer}>
              <div className={styles.educationCard}>
                <h3 className={styles.educationTitle}>SDM Institute of Technology</h3>
                <p className={styles.educationDegree}>B.E in Artificial Intelligence & Data Science</p>
                <div className={styles.educationMeta}>
                  <span>CGPA: 7.70</span>
                  <span>2022 – 2026 | Ujire, KA</span>
                </div>
              </div>

              <div className={styles.educationCard}>
                <h3 className={styles.educationTitle}>Vidyabharathi PU College</h3>
                <p className={styles.educationDegree}>Pre-University Course</p>
                <div className={styles.educationMeta}>
                  <span>Percentage: 62.66%</span>
                  <span>2020 – 2022 | Hubli, KA</span>
                </div>
              </div>

              <div className={styles.educationCard}>
                <h3 className={styles.educationTitle}>Sacred Heart English Medium School</h3>
                <p className={styles.educationDegree}>Secondary School</p>
                <div className={styles.educationMeta}>
                  <span>Percentage: 64.32%</span>
                  <span>2016 – 2020 | Hubli, KA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Achievements */}
          <div>
            <div className={styles.header}>
              <span className={styles.tagline}>Credentials</span>
              <h2 className={styles.title}>Skills & Honors</h2>
            </div>

            <div className={styles.skillsContainer}>
              {/* Skills */}
              <div className={styles.skillsGroup}>
                <span className={styles.skillsGroupTitle}>Skills Matrix</span>
                <div className={styles.skillsList}>
                  <span className={styles.skillBadge}>Java</span>
                  <span className={styles.skillBadge}>Python</span>
                  <span className={styles.skillBadge}>C</span>
                  <span className={styles.skillBadge}>Spring Boot</span>
                  <span className={styles.skillBadge}>React</span>
                  <span className={styles.skillBadge}>SQL</span>
                  <span className={styles.skillBadge}>MongoDB</span>
                  <span className={styles.skillBadge}>REST APIs</span>
                  <span className={styles.skillBadge}>Data Structures</span>
                  <span className={styles.skillBadge}>Problem Solving</span>
                </div>
              </div>

              {/* Achievements */}
              <div className={styles.skillsGroup}>
                <span className={styles.skillsGroupTitle}>Achievements</span>
                <ul className={styles.bulletList}>
                  <li className={styles.bulletItem}>Participated in HACKABHiGNA Hackathon, Adichunchanagiri Institute of Technology (Oct 2025)</li>
                  <li className={styles.bulletItem}>Completed Data Analytics Job Simulation by Deloitte (Jun 2025)</li>
                  <li className={styles.bulletItem}>Completed Artificial Intelligence Program from EduVetha (Dec 2023)</li>
                  <li className={styles.bulletItem}>Received Promising Innovator Award at IdeaStorm (Sep 2025)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* 5. Contact Section */}
      <section id="contact" className={styles.section}>
        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <div className={styles.header}>
              <span className={styles.tagline}>Get In Touch</span>
              <h2 className={styles.title}>Let's Connect</h2>
            </div>
            <p className={styles.contactIntro}>
              Feel free to reach out if you'd like to collaborate on web development projects, explore generative AI integrations, or discuss potential roles.
            </p>
            <div className={styles.socials}>
              <a href="mailto:chetanamaravati07@gmail.com" className={styles.socialLink}>
                <span>// EMAIL</span> chetanamaravati07@gmail.com
              </a>
              <a href="tel:+917760099141" className={styles.socialLink}>
                <span>// PHONE</span> +91 7760099141
              </a>
            </div>

            <div className={styles.socialIcons}>
              <a
                href="https://github.com/Chetan-Amaravati"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIconBtn}
                title="GitHub"
                aria-label="Chetan Amaravati's GitHub"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/chetan-amaravati"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIconBtn}
                title="LinkedIn"
                aria-label="Chetan Amaravati's LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Name</label>
                <input type="text" className={styles.formInput} placeholder="Your name" required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Email</label>
                <input type="email" className={styles.formInput} placeholder="Your email address" required />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Message</label>
                <textarea className={styles.formTextarea} placeholder="Tell me about your project..." required></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}