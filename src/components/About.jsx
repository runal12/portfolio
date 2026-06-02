import heroImg from '../assets/hero.png'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-content">
        <h2 className="section-title">
          About Me
        </h2>
        <div className="about-grid">
          <div className="about-left">
            <img
              src={heroImg}
              alt="Runal Gurnule"
              className="about-image"
            />
          </div>
          <div className="about-text">
            <p className="about-description">
              Python Full-Stack Developer experienced in building scalable web applications using Django, Django REST
Framework (DRF), React.js, and MySQL. Skilled in developing RESTful APIs, authentication systems, and
database-driven platforms. Strong foundation in Object-Oriented Programming (OOP), API design, and
backend architecture. Familiar with modern development tools including Git, Docker, Linux environments,
cloud basics (AWS), and AI-assisted development workflows.
            </p>
            <div>
              <h4 className="about-info-title">Additional Information</h4>
              <ul className="about-info-list">
                <li>• Strong problem-solving and analytical skills</li>
                <li>• Experience working with full software development lifecycle (SDLC)</li>
                <li>• Quick learner with the ability to adapt to new technologies</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

