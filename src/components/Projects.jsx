export default function Projects() {
  const projects = [
    {
      title: 'Resume Screening & Ranking System',
      description: 'ML-powered resume screening system to rank candidates using NLP-based similarity models, improving candidate filtering efficiency by ~40%. Designed RESTful APIs using DRF and implemented JWT-based authentication.',
      tech: ['Django', 'React.js', 'REST API', 'JWT', 'MySQL', 'Scikit-learn', 'pdfplumber'],
      github: 'https://github.com/runal12/resume-ranker.git',
      date: 'Feb 2026 – Mar 2026'
    },
    {
      title: 'SkillX – Professional Networking Platform',
      description: 'Full-stack professional networking platform enabling users to connect based on skills and interests. Implemented secure JWT authentication, developed REST APIs for profiles and messaging, and integrated real-time chat functionality.',
      tech: ['Django', 'React.js', 'REST API', 'JWT', 'MySQL'],
      github: 'https://github.com/runal12/skillx.git',
      date: 'Nov 2025 – Jan 2026'
    }
  ]

  return (
    <section id="projects" className="section projects">
      <h2 className="section-title">Featured Projects</h2>
      <p className="projects-subtitle text-center">
        A selection of my recent full-stack applications and engineering projects.
      </p>
      
      <div className="projects-content">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-meta">
              <span className="project-date">{project.date}</span>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            
            <div className="project-tech">
              {project.tech.map((tech, techIndex) => (
                <span key={techIndex} className="project-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button project-button-primary"
              >
                Github Repo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
