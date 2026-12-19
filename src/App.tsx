import { useEffect, useState, type FormEvent } from 'react'
import profilePhoto from './assets/profile.png'
import './App.css'

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const skills = ['Technology', 'AI Development', 'Design', 'Learning']

const projects = [
  {
    title: 'Neighborhood Library',
    description:
      'A small catalog where neighbors list books they are happy to lend, with a simple request flow.',
    tags: ['React', 'TypeScript'],
  },
  {
    title: 'Focus Timer',
    description:
      'A quiet work timer with gentle breaks, built to keep a study session on one screen.',
    tags: ['React', 'CSS'],
  },
  {
    title: 'Trail Notes',
    description:
      'A weekend journal for hikes: route, weather, and a short note about what stood out.',
    tags: ['Design', 'Writing'],
  },
]

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function ProfilePortrait() {
  return (
    <img className="portrait" src={profilePhoto} alt="Varun Raj" width={196} height={196} />
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  useReveal()

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <div className="site">
      <header className="header">
        <a className="brand" href="#top">
          Varun Raj.
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={menuOpen ? 'nav open' : 'nav'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="eyebrow">Hello, I'm</p>
            <h1 id="hero-name">Varun Raj</h1>
            <p className="role">Developer. Creator. Lifelong learner.</p>
            <p className="lede">
              Passionate about technology and building meaningful things.
            </p>
            <a className="button button-touch" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="portrait-frame">
            <ProfilePortrait />
          </div>
        </section>

        <section id="about" className="section reveal" aria-labelledby="about-heading">
          <h2 id="about-heading">About me</h2>
          <p>
            I enjoy learning new technologies, solving problems and creating
            digital experiences.
          </p>
        </section>

        <section id="skills" className="section reveal" aria-labelledby="skills-heading">
          <h2 id="skills-heading">My skills & interests</h2>
          <ul className="pills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section id="projects" className="section reveal" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <p className="section-intro">
            A few things I have been building while learning in public.
          </p>
          <ul className="project-grid">
            {projects.map((project, index) => (
              <li key={project.title} className={`project-card cover-${index + 1}`}>
                <div className="project-cover" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tags">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section reveal" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <div className="contact-layout">
            <div>
              <p>
                I am always glad to talk about a project, a class, or something
                new to learn. The form stays in your browser — nothing is sent
                to a server.
              </p>
              <ul className="contact-links">
                <li>
                  <a href="mailto:varun.raj@example.com">varun.raj@example.com</a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/varun-raj" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://github.com/varunraj" rel="noreferrer">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Message
                <textarea name="message" rows={4} required />
              </label>
              <button type="submit" className="button">
                Send note
              </button>
              {sent ? (
                <p className="form-note" role="status">
                  Thanks. This sample form does not deliver messages.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>Let's connect</p>
          <p className="footer-links">
            <a href="mailto:varun.raj@example.com">Email</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/varun-raj" rel="noreferrer">
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href="https://github.com/varunraj" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
