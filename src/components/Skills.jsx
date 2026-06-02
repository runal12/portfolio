import { Code, Server, Laptop, Database, Wrench, Cloud, Sparkles } from 'lucide-react'

export default function Skills() {
  const skillsData = [
    { category: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
    { category: 'Backend', items: ['Django', 'DRF', 'REST APIs', 'JWT Auth'] },
    { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'API Integration'] },
    { category: 'Database', items: ['MySQL', 'PostgreSQL'] },
    { category: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Postman', 'DBeaver'] },
    { category: 'Cloud', items: ['AWS (EC2, S3, RDS, Lambda)'] },
    { category: 'AI Tools', items: ['GitHub Copilot', 'Windsurf', 'Cursor'] },
  ]

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Languages': return <Code size={24} className="skill-card-icon" />
      case 'Backend': return <Server size={24} className="skill-card-icon" />
      case 'Frontend': return <Laptop size={24} className="skill-card-icon" />
      case 'Database': return <Database size={24} className="skill-card-icon" />
      case 'Tools': return <Wrench size={24} className="skill-card-icon" />
      case 'Cloud': return <Cloud size={24} className="skill-card-icon" />
      case 'AI Tools': return <Sparkles size={24} className="skill-card-icon" />
      default: return <Code size={24} className="skill-card-icon" />
    }
  }

  return (
    <section id="skills" className="section skills">
      <h2 className="section-title">Skills & Technologies</h2>
      <p className="skills-subtitle text-center">
        Hover to pause the scrolling and explore my core technical competencies.
      </p>

      {/* Infinite Auto-scrolling Marquee Slider */}
      <div className="skills-marquee-container">
        <div className="skills-marquee-track">
          {/* First loop */}
          {skillsData.map((skillGroup, index) => (
            <div key={`loop1-${index}`} className="skill-group-card">
              <div className="skill-card-header">
                <div className="skill-card-icon-container">
                  {getCategoryIcon(skillGroup.category)}
                </div>
                <h3 className="skill-group-title">{skillGroup.category}</h3>
              </div>
              <div className="skill-tags-list">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {/* Second cloned loop for flawless infinite scrolling */}
          {skillsData.map((skillGroup, index) => (
            <div key={`loop2-${index}`} className="skill-group-card">
              <div className="skill-card-header">
                <div className="skill-card-icon-container">
                  {getCategoryIcon(skillGroup.category)}
                </div>
                <h3 className="skill-group-title">{skillGroup.category}</h3>
              </div>
              <div className="skill-tags-list">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
