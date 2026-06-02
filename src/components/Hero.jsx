import heroImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">
            Runal Gurnule
          </h1>
          <p className="hero-subtitle">
            Full Stack Developer | Django | React | REST APIs | MySQL
          </p>
          <p className="hero-description">
            Python Full-Stack Developer experienced in building scalable web applications using Django, Django REST Framework (DRF), React.js, and MySQL.
          </p>
          <p className="hero-contact">
            Pune, India | <a href="tel:+918999753382" className="hero-contact-link">+91-8999753382</a>
          </p>
          <div className="hero-buttons">
            <a
              href="mailto:runalgurnule@gmail.com"
              className="contact-icon-btn"
              aria-label="Send Email"
              title="Send Email"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/runal-gurnule-92b79a27a/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://github.com/runal12"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </div>
        </div>
        <div className="hero-right">
          <img
            src={heroImg}
            alt="Runal Gurnule"
            className="hero-image"
          />
        </div>
      </div>
      <a
        href="#about"
        className="hero-scroll"
      >
        <span>Scroll down</span>
        <span className="hero-scroll-arrow">↓</span>
      </a>
    </section>
  )
}

