import { Award, Calendar, ShieldCheck, ArrowUpRight } from 'lucide-react'

export default function Certifications() {
  const certifications = [
    {
      title: 'Python Full-stack Developer Intern',
      institution: 'The Kiran Academy, Pune',
      year: 'Sep 2025 – Apr 2026',
      skills: 'Python, Django, React.js, MySQL, REST API development, OOP principles'
    }
  ]

  return (
    <section id="certifications" className="section certifications">
      <h2 className="section-title">
        Certifications
      </h2>
      <div className="certifications-content">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="certification-card-wrapper"
          >
            <div className="certification-card-inner">
              {/* Front Face */}
              <div className="certification-card-front">
                <div className="cert-icon-container">
                  <Award size={40} className="cert-card-icon" />
                </div>
                <h3 className="certification-title">
                  {cert.title}
                </h3>
                <p className="certification-institution">
                  {cert.institution}
                </p>
                <span className="cert-hover-hint">Hover for details →</span>
              </div>

              {/* Back Face */}
              <div className="certification-card-back">
                <div className="cert-status-badge">
                  <ShieldCheck size={18} className="verified-seal-icon" />
                  <span>Credential Active & Verified</span>
                </div>

                <div className="cert-back-item">
                  <Calendar size={18} className="cert-back-icon" />
                  <span className="cert-back-label">Duration:</span>
                  <span className="cert-back-value">{cert.year}</span>
                </div>

                <div className="cert-skills-block">
                  <span className="skills-block-title">Acquired Competencies:</span>
                  <p className="skills-block-text">{cert.skills}</p>
                </div>

                <div className="cert-verify-button">
                  <span>Verified Intern ID</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
