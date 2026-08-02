import { useEffect, useMemo, useRef, useState } from 'react'
import heroImg from './assets/my.jpeg'
import {
  SiReact, SiKotlin, SiSwift, SiFirebase,
  SiAndroid, SiAndroidstudio, SiApple, SiBluetooth, SiXcode,
} from 'react-icons/si'
import './App.css'

function App() {
  const heroName = 'Praveen Fernando'
  const heroDescription =
    'I build digital experiences with motion, clarity, and personality. Every interface is designed to feel engaging, responsive, and memorable.'
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [typedName, setTypedName] = useState(prefersReducedMotion ? heroName : '')
  const [typedDescription, setTypedDescription] = useState(
    prefersReducedMotion ? heroDescription : '',
  )
  const [isTypingDescription, setIsTypingDescription] = useState(false)
  const portfolioRef = useRef(null)

  const projects = useMemo(
    () => [
      {
        title: 'Fast Food',
        type: 'Food Delivery Platform',
        description:
          'A real-time food delivery app where users order from nearby shops and riders deliver to their location. Features live order tracking, Google Maps integration, rider management, push notifications, and a Spring Boot backend with WebSocket-driven status updates.',
        stack: ['React Native', 'Spring Boot', 'Google Maps', 'Firebase', 'WebSocket', 'Redux', 'MySQL'],
        link: '/projects/baby-care.html',
      },
      {
        title: 'BreakDown App',
        type: 'Mobile Application',
        description:
          'A location-based mobile app connecting broken-down drivers with nearby mechanics. Features one-tap SOS breakdown reporting, live mechanic tracking on Google Maps, dual registration for drivers and mechanics, and real-time push notifications.',
        stack: ['React Native', 'Google Maps', 'Firebase', 'Node.js', 'MongoDB'],
        link: '/projects/breakdown-app.html',
      },
      {
        title: 'Sandy Fashion House',
        type: 'E-Commerce Platform',
        description:
          'A premium fashion e-commerce website with AR try-on features, personalized recommendations, and seamless checkout experience.',
        stack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        link: '/projects/sandy-fashion.html',
      },
      // {
      //   title: 'E-Wings Education',
      //   type: 'Learning Management System',
      //   description:
      //     'An online education platform featuring interactive courses, live classrooms, progress tracking, and AI-powered personalized learning paths.',
      //   stack: ['React', 'Django', 'WebRTC', 'PostgreSQL'],
      //   link: '/projects/e-wings-education.html',
      // },
      // {
      //   title: 'Snap Meet',
      //   type: 'Video Communication App',
      //   description:
      //     'A real-time video conferencing application with HD quality, screen sharing, recording capabilities, and collaborative workspace features.',
      //   stack: ['React', 'WebRTC', 'Node.js', 'MongoDB'],
      //   link: '/projects/snap-meet.html',
      // },
    ],
    [],
  )

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(progress)
      setShowScrollTop(window.scrollY > 260)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    let nameIndex = 0
    let descriptionIndex = 0
    let nameTimer = null
    let descriptionTimer = null

    const typeDescription = () => {
      setIsTypingDescription(true)
      descriptionIndex += 1
      setTypedDescription(heroDescription.slice(0, descriptionIndex))

      if (descriptionIndex < heroDescription.length) {
        descriptionTimer = window.setTimeout(typeDescription, 18)
      } else {
        setIsTypingDescription(false)
      }
    }

    const typeName = () => {
      nameIndex += 1
      setTypedName(heroName.slice(0, nameIndex))

      if (nameIndex < heroName.length) {
        nameTimer = window.setTimeout(typeName, 85)
      } else {
        descriptionTimer = window.setTimeout(typeDescription, 220)
      }
    }

    nameTimer = window.setTimeout(typeName, 280)

    return () => {
      if (nameTimer) {
        window.clearTimeout(nameTimer)
      }
      if (descriptionTimer) {
        window.clearTimeout(descriptionTimer)
      }
    }
  }, [heroDescription, heroName, prefersReducedMotion])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-section]'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            setActiveSection(entry.target.getAttribute('id') || 'home')
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (event) => {
    const { clientX, clientY } = event
    document.documentElement.style.setProperty('--pointer-x', `${clientX}px`)
    document.documentElement.style.setProperty('--pointer-y', `${clientY}px`)
  }

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    const navHeight = document.querySelector('.top-nav')?.offsetHeight ?? 68
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8
    window.scrollTo({ top, behavior: 'smooth' })
  }

  const tiltCard = (event) => {
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const rotateY = ((x / bounds.width) * 2 - 1) * 8
    const rotateX = ((y / bounds.height) * -2 + 1) * 8

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const resetTilt = (event) => {
    event.currentTarget.style.transform = ''
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isScrollHintHidden = scrollProgress > 10

  return (
    <main
      className="portfolio"
      ref={portfolioRef}
      onPointerMove={handlePointerMove}
    >
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <header className="top-nav">
        <nav>
          <a className={activeSection === 'home' ? 'active' : ''} href="#home" onClick={(e) => scrollToSection(e, 'home')}>
            Home
          </a>
          <a
            className={activeSection === 'about' ? 'active' : ''}
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
          >
            About
          </a>
          <a
            className={activeSection === 'projects' ? 'active' : ''}
            href="#projects"
            onClick={(e) => scrollToSection(e, 'projects')}
          >
            Projects
          </a>
          <a
            className={activeSection === 'contact' ? 'active' : ''}
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
          >
            Contact
          </a>
        </nav>
        {/* <a href="#contact" className="nav-cta">
          Hire Me
        </a> */}
      </header>

      <section id="home" className="hero section-reveal" data-section>
        <div className="hero-text">
          <p className="eyebrow">Hi there, I am</p>
          <h1>
            {typedName}
            <span
              className={`typing-caret${typedName.length < heroName.length ? ' is-visible' : ''}`}
              aria-hidden="true"
            />
          </h1>
          <p className="hero-role">MOBILE | UI/UX DEVELOPER</p>
          <p className="hero-copy">
            {typedDescription}
            <span
              className={`typing-caret typing-caret-copy${isTypingDescription ? ' is-visible' : ''}`}
              aria-hidden="true"
            />
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-solid">
              View My Work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s Connect
            </a>
          </div>
        </div>


        <figure className="hero-photo-wrap">
        {/* <figure className="hero-photo-wrap1"/> */}
          <img src={heroImg} alt="Praveen Fernando" className="hero-photo" />
        </figure>

        <div className="hero-top-strip" aria-label="Quick profile highlights">
          <span>Available For New Projects</span>
          <span>Based In Sri Lanka</span>
          <span>Mobile And UI Specialist</span>
        </div>

        <a
          href="#about"
          className={`scroll-cue${isScrollHintHidden ? ' is-hidden' : ''}`}
          aria-label="Scroll down to about section"
        >
          <span className="scroll-cue-copy">
            <span className="scroll-cue-title">Scroll down</span>
            {/* <span className="scroll-cue-subtitle">
              {scrollHintPercent}% explored
            </span> */}
          </span>
          <span className="scroll-mouse" aria-hidden="true">
            <span className="scroll-wheel" />
          </span>
          <span className="arrow" />
        </a>
      </section>

      <section id="about" className="about section-reveal" data-section>
        <div className="about-header">
          <div>
            <h2>About Me</h2>
            <p className="about-intro">
              I am a passionate Software Engineer specialising in mobile development, with a dual academic
              foundation in Mathematics and Software Engineering from two globally ranked universities.
              I thrive at the intersection of low-level native engineering and elegant user experience,
              building products that are fast, reliable, and beautifully crafted.
            </p>
          </div>
        </div>

        <div className="about-grid">

          {/* Education */}
          <div className="about-block">
            <p className="about-block-label">Education</p>
            <div className="edu-cards">
              <div className="edu-card">
                <div className="edu-card-top">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/en/f/f9/Logo_of_the_University_of_Colombo.png"
                    alt="University of Colombo"
                    className="edu-uni-logo"
                  />
                  <span className="edu-rank-badge">THE Rank 1001–1200 · 2026</span>
                </div>
                <h3>BSc in Mathematics</h3>
                <p className="edu-uni">University of Colombo, Faculty of Science · Sri Lanka</p>
                <p className="edu-desc">
                  Specialised in Dual Mathematics covering Pure Mathematics — real analysis, abstract
                  algebra, topology, number theory — and Applied Mathematics including differential
                  equations, numerical methods, mathematical modelling, and mechanics. Sri Lanka&apos;s
                  oldest and most prestigious higher education institution, founded in 1921.
                </p>
              </div>
              <div className="edu-card">
                <div className="edu-card-top">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/en/c/c3/Birmingham_City_University_logo_with_white_tiger.jpg"
                    alt="Birmingham City University"
                    className="edu-uni-logo edu-uni-logo--light"
                  />
                  <span className="edu-rank-badge">THE Rank 801–1000 · 2026</span>
                </div>
                <h3>BSc (Hons) Software Engineering</h3>
                <p className="edu-uni">Birmingham City University · United Kingdom</p>
                <p className="edu-desc">
                  Mastered Software Engineering with comprehensive coverage of software architecture,
                  design patterns, agile methodologies, full-stack development, mobile engineering,
                  cloud computing, and real-world industry project experience. BCU is one of the UK&apos;s
                  leading modern universities with a strong Computer Science ranking (501–600 globally).
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="about-block">
            <p className="about-block-label">Experience</p>
            <div className="exp-timeline">
              <div className="exp-item">
                <div className="exp-dot" />
                <div className="exp-content">
                  <div className="exp-header">
                    <h3>Software Engineer — Mobile</h3>
                    <span className="exp-badge exp-badge-current">Current</span>
                  </div>
                  <p className="exp-company">Synergen Technology Labs · Sri Lanka</p>
                  <p className="exp-desc">
                    Promoted directly from Intern to Software Engineer, bypassing the Associate
                    level — a recognition of demonstrated expertise and impact. Leading mobile
                    development initiatives across iOS and Android platforms with production-grade
                    code delivery.
                  </p>
                  <div className="exp-tech-pills">
                    {[
                      { label: 'React Native',   Icon: SiReact,         color: '#61DAFB' },
                      { label: 'Kotlin',          Icon: SiKotlin,        color: '#7F52FF' },
                      { label: 'Java',            Icon: null },
                      { label: 'Swift',           Icon: SiSwift,         color: '#F05138' },
                      { label: 'Obj-C',           Icon: null },
                      { label: 'Firebase',        Icon: SiFirebase,      color: '#FFCA28' },
                      { label: 'BLE / IoT',       Icon: SiBluetooth,     color: '#0082FC' },
                      { label: 'WebSocket',       Icon: null },
                      { label: 'MQTT',            Icon: null },
                      { label: 'WebRTC',          Icon: null },
                      { label: 'Android Studio',  Icon: SiAndroidstudio, color: '#3DDC84' },
                      { label: 'Xcode',           Icon: SiXcode,         color: '#147EFB' },
                    ].map(({ label, Icon, color }) => (
                      <span key={label} className="exp-tech-pill">
                        {Icon && <Icon className="exp-tech-icon" style={{ color }} />}
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="exp-item">
                <div className="exp-dot" />
                <div className="exp-content">
                  <h3>Intern Software Engineer — Mobile</h3>
                  <p className="exp-company">Synergen Technology Labs · Sri Lanka</p>
                  <p className="exp-desc">
                    Completed internship in mobile development, contributing to real-world projects
                    in React Native and native iOS/Android, gaining deep hands-on industry experience.
                  </p>
                  <div className="exp-tech-pills">
                    {[
                      { label: 'React Native',  Icon: SiReact,    color: '#61DAFB' },
                      { label: 'Android (Java)', Icon: SiAndroid,  color: '#3DDC84' },
                      { label: 'iOS (Swift)',    Icon: SiApple,    color: '#888888' },
                      { label: 'Firebase',       Icon: SiFirebase, color: '#FFCA28' },
                      { label: 'GPS / Maps',     Icon: null },
                    ].map(({ label, Icon, color }) => (
                      <span key={label} className="exp-tech-pill">
                        {Icon && <Icon className="exp-tech-icon" style={{ color }} />}
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Expertise */}
          <div className="about-block about-block-wide">
            <p className="about-block-label">Mobile Engineering Expertise · 2+ Years</p>
            <div className="skills-matrix">
              <div className="skill-group">
                <h4>Frameworks & Languages</h4>
                <ul>
                  <li>React Native (Advanced)</li>
                  <li>Flutter &amp; Dart</li>
                  <li>Native Android — Kotlin &amp; Java</li>
                  <li>Native iOS — Swift &amp; Objective-C</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Native Bridges & Modules</h4>
                <ul>
                  <li>React Native Native Bridging</li>
                  <li>Custom Native Modules &amp; Turbo Modules</li>
                  <li>Native Event Listeners</li>
                  <li>SDK Management &amp; Integration</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>System & Background</h4>
                <ul>
                  <li>Android Alarm Manager &amp; WorkManager</li>
                  <li>Background Services &amp; JobScheduler</li>
                  <li>Foreground Services</li>
                  <li>Custom Library Writing &amp; Publishing</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Connectivity & IoT</h4>
                <ul>
                  <li>Bluetooth Low Energy (BLE) &amp; IoT Devices</li>
                  <li>WebSocket &amp; Real-Time Streams</li>
                  <li>MQTT Protocol</li>
                  <li>WebRTC (Video / Data Channels)</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Firebase</h4>
                <ul>
                  <li>Firebase Authentication</li>
                  <li>Firestore &amp; Realtime Database</li>
                  <li>Push Notifications (FCM / APNs)</li>
                  <li>Project &amp; User Management</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Tools & IDEs</h4>
                <ul>
                  <li>Android Studio</li>
                  <li>Xcode</li>
                  {/* <li>Instruments &amp; Memory Profiler</li> */}
                  <li>CI/CD Pipelines</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CV Preview */}
          <div className="about-block about-block-wide cv-preview-block">
            <p className="about-block-label">Curriculum Vitae — Preview</p>
            <div className="cv-preview">
              <div className="cvp-doc">

                {/* ── Header ── */}
                <div className="cvp-doc-header">
                  <div className="cvp-doc-header-text">
                    <h3 className="cvp-doc-name">PRAVEEN FERNANDO</h3>
                    <p className="cvp-doc-subtitle">
                      Graduate of Bachelor Of Science<br />
                      Graduate Software Engineer
                    </p>
                    <div className="cvp-doc-contacts">
                      {/* <span><span className="cvp-icon">✉</span> praveenf947@gmail.com</span> */}
                      {/* <span><span className="cvp-icon">☎</span> (+94) 76 4165971</span> */}
                    </div>
                  </div>
                  <img src={heroImg} alt="Praveen Fernando" className="cvp-doc-photo" />
                </div>

                <hr className="cvp-hr" />

                {/* ── About Me ── */}
                <div className="cvp-doc-section">
                  <p className="cvp-doc-section-title">ABOUT ME</p>
                  <p className="cvp-doc-body">
                    A dedicated and focused software engineering graduate who has completed a Bachelor of
                    Science degree, building a strong foundation in software development and statistical
                    decision-making. Experienced in web, mobile, and software design, with practical exposure through
                    individual, group, and industrial projects. As a dual degree holder, I have developed strong time
                    management and communication skills, and I remain passionate about continuous learning and delivering
                    high-quality, impactful solutions.
                  </p>
                </div>

                <hr className="cvp-hr" />

                {/* ── Skills ── */}
                <div className="cvp-doc-section">
                  <p className="cvp-doc-section-title">SKILLS</p>
                  <div className="cvp-doc-skills">
                    <p><strong>Programming Languages:</strong> Java, Python, JavaScript, PHP, C#</p>
                    <p><strong>Web Development:</strong> React, Node.js (Express), Java (Servlet, EJB, JMS)</p>
                    <p><strong>Mobile:</strong> React Native, Android (Java)</p>
                    <p><strong>Database:</strong> SQL, MongoDB, Firebase</p>
                  </div>
                </div>

                <hr className="cvp-hr" />

                {/* ── Project Work ── */}
                <div className="cvp-doc-section">
                  <p className="cvp-doc-section-title">PROJECT WORK</p>

                  <div className="cvp-doc-proj-item">
                    <p className="cvp-doc-proj-title">ZEN — Student Management System</p>
                    <p className="cvp-doc-body">A fully automated student management system with QR code scanning to track attendance, manage payments, and monitor student progress across platforms (web and mobile).</p>
                    <p className="cvp-doc-stack">Node.js | React | React Native | MySQL</p>
                  </div>

                  <div className="cvp-doc-proj-item">
                    <p className="cvp-doc-proj-title">Sandy Fashion House — Online Fashion Store</p>
                    <p className="cvp-doc-body">Full-stack e-commerce web app with user registration, login, product search, purchasing, and wishlist management using Java Servlets and Hibernate ORM.</p>
                    <p className="cvp-doc-stack">Java Servlet | MySQL | Hibernate | JavaScript | HTML | CSS</p>
                  </div>

                  <div className="cvp-doc-proj-item">
                    <p className="cvp-doc-proj-title">BreakDown — Android Mechanic Finder App</p>
                    <p className="cvp-doc-body">Android app to assist drivers in locating nearby mechanics, integrating GPS and Google Maps API for real-time location tracking.</p>
                    <p className="cvp-doc-stack">Java | Firebase | Google Maps API | GPS</p>
                  </div>

                  <div className="cvp-doc-proj-item">
                    <p className="cvp-doc-proj-title">Auction Hub — Online Bid Management System</p>
                    <p className="cvp-doc-body">Scalable real-time auction platform that instantly updates the highest bid value as new bids are submitted.</p>
                    <p className="cvp-doc-stack">Java EJB | Servlet | JMS | WebSocket | JavaScript</p>
                  </div>
                </div>

                <hr className="cvp-hr" />

                {/* ── Education ── */}
                <div className="cvp-doc-section">
                  <p className="cvp-doc-section-title">EDUCATION</p>

                  <div className="cvp-doc-edu-row">
                    <div>
                      <p className="cvp-doc-edu-uni">University of Colombo</p>
                      <p className="cvp-doc-edu-deg">Bachelor of Science</p>
                    </div>
                    <div className="cvp-doc-edu-right">
                      <p>Apr 2022 – May 2025</p>
                      <p className="cvp-doc-edu-note">(Completed by May 2025)</p>
                    </div>
                  </div>

                  <div className="cvp-doc-edu-row">
                    <div>
                      <p className="cvp-doc-edu-uni">Birmingham City University UK</p>
                      <p className="cvp-doc-edu-note-sm">(Java Institute For Advanced Technology)</p>
                      <p className="cvp-doc-edu-deg">BSc(Hons) in Software Engineering (TopUp)(UG)</p>
                    </div>
                    <div className="cvp-doc-edu-right">
                      <p>Nov 2021 – Nov 2025</p>
                      <p className="cvp-doc-edu-note">(Completed by September 2025)</p>
                    </div>
                  </div>

                  <div className="cvp-doc-edu-row cvp-doc-edu-row--single">
                    <div>
                      <p className="cvp-doc-edu-uni">G.C.E Advanced Level (Mathematics Stream)</p>
                      <p className="cvp-doc-edu-deg">Combined Mathematics — B, Chemistry — B, Physics — B &nbsp;·&nbsp; Z Score 1.3895</p>
                    </div>
                  </div>

                  <div className="cvp-doc-edu-row cvp-doc-edu-row--last">
                    <div>
                      <p className="cvp-doc-edu-uni">G.C.E Ordinary Level</p>
                      <p className="cvp-doc-edu-deg">8A&apos;s and 1B</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Download overlay */}
              <a href="./public/cv/cv.pdf" download className="cvp-download-overlay">
                <span className="cvp-dl-icon">⬇</span>
                <span>Download Full CV</span>
              </a>
            </div>
          </div>

          {/* Backend & Tech Stack */}
          <div className="about-block about-block-wide">
            <p className="about-block-label">Backend &amp; Technical Skills</p>
            <div className="skills-matrix">
              <div className="skill-group">
                <h4>Backend Frameworks</h4>
                <ul>
                  <li>Spring Boot (Java)</li>
                  <li>Node.js &amp; Express</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Programming Languages</h4>
                <ul>
                  <li>Java &amp; Kotlin</li>
                  <li>TypeScript &amp; JavaScript</li>
                  <li>Swift &amp; Objective-C</li>
                  <li>Python</li>
                  <li>C++ &amp; C#</li>
                  <li>Dart</li>
                  <li>HTML &amp; CSS / SCSS</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Databases</h4>
                <ul>
                  <li>MySQL</li>
                  <li>MongoDB</li>
                  <li>Firebase Firestore</li>
                  <li>SQLite &amp; Room (Android)</li>
                  <li>Core Data (iOS)</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Architecture & Patterns</h4>
                <ul>
                  <li>Redux &amp; State Management</li>
                  <li>RESTful</li>
                  <li>Microservices</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Cloud & DevOps</h4>
                <ul>
                  <li>Docker &amp; Kubernetes - Basic Knowldge</li>
                  <li>Git &amp; GitHub Actions</li>
                  <li>Firebase Hosting</li>
                </ul>
              </div>
              <div className="skill-group">
                <h4>Other Skills</h4>
                <ul>
                  <li>UI/UX Design (Figma)</li>
                  <li>Agile / Scrum</li>
                  <li>Unit &amp; Integration Testing</li>
                  <li>App Store &amp; Play Store Deployment</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section id="projects" className="projects section-reveal" data-section>
        <h2>Previous Project Works</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article
              key={project.title}
              className="project-card"
              onPointerMove={tiltCard}
              onPointerLeave={resetTilt}
            >
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Case Study</a>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="contact section-reveal is-visible"
        data-section
      >
        <h2>Let&apos;s Build Something Great</h2>
        <p>
          Looking for a developer who can combine engineering with visual
          experience? I would love to hear about your project.
        </p>
        {/* <div className="contact-links">
          <a href="mailto:praveen@example.com">praveenf947@gmail.com</a>
          <a href="">+(94) 764165971</a>
          <a href="https://www.linkedin.com/in/praveen-fernando-675a7a259/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/PraveenFernndo" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div> */}
      </section>

      <button
        type="button"
        className={`scroll-up-btn${showScrollTop ? ' is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </main>
  )
}

export default App
