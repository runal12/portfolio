import { GraduationCap, Calendar, Award } from 'lucide-react'

export default function Education() {
  const education = [
    {
      degree: 'B.E. – Electronics & Telecommunication',
      institution: 'Govt. College of Engineering, Chandrapur',
      year: '2021 – 2025',
      details: 'CGPA: 7.62',
      focus: 'Object-Oriented Programming, Data Structures, Digital Communication'
    },
    {
      degree: 'Higher Secondary (HSC)',
      institution: 'R.D. College of Science, Aheri',
      year: '2019 – 2021',
      details: 'Result: 71.00%',
      focus: 'Science Stream (Physics, Chemistry, Mathematics)'
    }
  ]

  return (
    <section id="education" className="section education">
      <h2 className="section-title">
        Education
      </h2>
      <div className="education-content">
        {education.map((edu, index) => (
          <div
            key={index}
            className="education-card-wrapper"
          >
            <div className="education-card-inner">
              {/* Front Face */}
              <div className="education-card-front">
                <div className="edu-icon-container">
                  <GraduationCap size={40} className="edu-card-icon" />
                </div>
                <h3 className="education-title">
                  {edu.degree}
                </h3>
                <p className="education-institution">
                  {edu.institution}
                </p>
                <span className="edu-hover-hint">Hover for details →</span>
              </div>

              {/* Back Face */}
              <div className="education-card-back">
                <div className="edu-back-item">
                  <Calendar size={18} className="edu-back-icon" />
                  <span className="edu-back-label">Timeline:</span>
                  <span className="edu-back-value">{edu.year}</span>
                </div>
                
                <div className="edu-back-item">
                  <Award size={18} className="edu-back-icon" />
                  <span className="edu-back-label">Performance:</span>
                  <span className="edu-score-badge">{edu.details}</span>
                </div>

                <div className="edu-back-focus">
                  <span className="focus-title">Key Areas:</span>
                  <p className="focus-text">{edu.focus}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
