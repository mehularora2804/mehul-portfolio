// Experience.jsx
// Work experience and internship section

import '../styles/Experience.css'

function Experience() {

  // Store experience data separately from UI
  // To add a new job — just add a new object here
  const experiences = [
    {
      role: 'Website Development',
      company: 'ICA Eduskills',
      period: '2025-2026',
      description: [
        'Developed and maintained responsive web pages using HTML, CSS, and JavaScript, improving overall user experience.',
        'Built interactive UI components and integrated them with backend APIs using REST architecture.',
        'Collaborated with the development team to implement new features and debug existing functionality.',
        'Gained hands-on experience with modern web development workflows including version control with Git.',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'REST APIs', 'Git'],
    },
  ]

  return (
    <section className="section" id="experience">

      <div className="section-label">// 04. experience</div>
      <h2 className="section-title">Experience</h2>
      <div className="divider"></div>

      <div className="experience-container">
        {experiences.map((exp) => (
          <div className="exp-card" key={exp.company}>

            {/* Top row — role, company, period */}
            <div className="exp-header">
              <div className="exp-left">
                {/* Role title */}
                <h3 className="exp-role">{exp.role}</h3>

                {/* Company name */}
                <div className="exp-company">{exp.company}</div>
              </div>

              <div className="exp-right">
                {/* Period badge */}
                <div className="exp-period">{exp.period}</div>

                {/* Type badge e.g. Internship */}
                <div className="exp-type">{exp.type}</div>
              </div>
            </div>

            {/* Thin divider line */}
            <div className="exp-divider"></div>

            {/* Bullet points — map over description array */}
            <ul className="exp-description">
              {exp.description.map((point, i) => (
                <li key={i}>
                  <span className="exp-bullet">▹</span>
                  {point}
                </li>
              ))}
            </ul>

            {/* Tech stack used */}
            <div className="exp-tech">
              {exp.tech.map((t) => (
                <span className="exp-tech-badge" key={t}>
                  {t}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Experience