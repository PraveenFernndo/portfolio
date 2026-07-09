import { useEffect, useMemo, useRef, useState } from 'react'
import heroImg from './assets/my.jpeg'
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
        title: 'Project One',
        type: 'Web Application',
        description:
          'A responsive product platform focused on speed, modern UI, and smooth user onboarding.',
        stack: ['React', 'Node.js', 'MongoDB'],
        link: '#',
      },
      {
        title: 'Project Two',
        type: 'Mobile Experience',
        description:
          'A mobile-first interface with clean navigation patterns and engaging interactions.',
        stack: ['React Native', 'Firebase', 'REST API'],
        link: '#',
      },
      {
        title: 'Project Three',
        type: 'Business Dashboard',
        description:
          'An analytics dashboard that translates complex metrics into quick, practical insights.',
        stack: ['React', 'Chart.js', 'Express'],
        link: '#',
      },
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
          <a className={activeSection === 'home' ? 'active' : ''} href="#home">
            Home
          </a>
          <a
            className={activeSection === 'about' ? 'active' : ''}
            href="#about"
          >
            About
          </a>
          <a
            className={activeSection === 'projects' ? 'active' : ''}
            href="#projects"
          >
            Projects
          </a>
          <a
            className={activeSection === 'contact' ? 'active' : ''}
            href="#contact"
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
        <h2>About Me</h2>
        <p>
          I enjoy turning ideas into polished digital products that feel alive.
          My focus is on clean architecture, smooth animations, and strong user
          experience from first click to final interaction.
        </p>
        <div className="highlights">
          <article>
            <h3>What I Do</h3>
            <p>
              Frontend development, UI implementation, and responsive experience
              design for web and mobile.
            </p>
          </article>
          <article>
            <h3>My Approach</h3>
            <p>
              I blend visual storytelling with performance-focused development.
            </p>
          </article>
          <article>
            <h3>Current Goal</h3>
            <p>
              Collaborate on impactful products and keep pushing interaction
              quality to the next level.
            </p>
          </article>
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
              <a href={project.link}>View Case Study</a>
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
        <div className="contact-links">
          <a href="mailto:praveen@example.com">praveen@example.com</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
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
