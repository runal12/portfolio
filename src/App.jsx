import { useState, useEffect } from 'react'
import { Sun, Moon, ArrowUp } from 'lucide-react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import './index.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-close mobile menu when clicking/touching/scrolling outside of it
  useEffect(() => {
    if (!isMenuOpen) return

    const handleOutsideClickOrScroll = (e) => {
      const mobileMenu = document.querySelector('.nav-mobile-menu')
      const menuBtn = document.querySelector('.nav-menu-btn')
      
      // If clicking or scrolling outside the menu and not on the menu button
      if (
        (mobileMenu && !mobileMenu.contains(e.target) && menuBtn && !menuBtn.contains(e.target)) ||
        e.type === 'scroll'
      ) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClickOrScroll)
    document.addEventListener('touchstart', handleOutsideClickOrScroll)
    window.addEventListener('scroll', handleOutsideClickOrScroll, { passive: true })

    return () => {
      document.removeEventListener('mousedown', handleOutsideClickOrScroll)
      document.removeEventListener('touchstart', handleOutsideClickOrScroll)
      window.removeEventListener('scroll', handleOutsideClickOrScroll)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const sections = document.querySelectorAll('.section')
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.15, rootMargin: '-20% 0px -55% 0px' }
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <div>
      <nav className="nav">
        <div className="nav-content">
          <div className="nav-left">
            <span className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Portfolio
            </span>
          </div>
          <div className="nav-right">
            <div className="nav-links">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1)
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.name}
                  </a>
                )
              })}
            </div>
            <button
              className="theme-toggle-btn"
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun /> : <Moon />}
            </button>
            <button
              className="nav-hire-btn"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Hire Me
            </button>
            <button
              className="nav-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className={`nav-mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <div>
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1)
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`nav-mobile-link ${isActive ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              })}
              <button
                className="nav-mobile-hire-btn"
                onClick={() => {
                  setIsMenuOpen(false)
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Hire Me
              </button>
            </div>
          </div>
        )}
      </nav>

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />

      <footer className="footer">
        <p className="footer-text">
          © 2026 Runal Gurnule. Built with React & Vite.
        </p>
      </footer>

      {/* Premium Back-to-Top Floating Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="scroll-to-top"
          aria-label="Scroll to Top"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  )
}

export default App
