import '../styles/Skills.css'

function Skills() {

  const skillCategories = [
    {
      category: '// languages',
      skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: '// frameworks & libraries',
      skills: ['React', 'Node.js', 'Flask'],
    },
    {
      category: '// tools & platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'Postman'],
    },
    {
      category: '// cs fundamentals',
      skills: [
        'Data Structures',
        'Algorithms',
        'OOP',
        'REST APIs',
        'Problem Solving',
      ],
    },
  ]

  return (
    <section className="section" id="skills">

      <div className="section-label">// 02. skills</div>
      <h2 className="section-title">Technical Skills</h2>
      <div className="divider"></div>

      <div className="skills-container">
        {}
        {skillCategories.map((group) => (
          <div className="skill-group" key={group.category}>

            {}
            <div className="skill-category-label">
              {group.category}
            </div>

            {}
            <div className="skill-badges">
              {group.skills.map((skill) => (
                <span className="skill-badge" key={skill}>
                  <span className="skill-dot"></span>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default Skills