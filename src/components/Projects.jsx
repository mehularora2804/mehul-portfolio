// Projects.jsx
// Portfolio projects section with GitHub links

import '../styles/Projects.css'

function Projects() {

  const projects = [
    {
      number: '01',
      title: 'Natural Language Processing using Python',
      description:
        'Built NLP pipelines for text preprocessing, TF-IDF vectorization, sentiment analysis, named entity recognition, and text classification. Applied machine learning techniques using NLTK, spaCy, and TensorFlow.',
      tech: ['Python', 'NLP', 'Machine Learning', 'NLTK', 'TensorFlow'],
      github: 'https://github.com/mehularora2804/Natural-Language-Processing-Python',
      highlight: true, 
    },
    {
      number: '02',
      title: 'Zomato Data Analysis',
      description:
        'Performed exploratory data analysis on Zomato restaurant data to identify trends in ratings, cuisines, pricing, and customer preferences. Cleaned and analyzed datasets using Python, Pandas, and NumPy, and created visualizations to derive business insights and support data-driven decision making.',
      tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA'],
      github: 'github.com/mehularora2804/zomato-bangalore-eda',
      highlight: true,
    },
    {
      number: '03',
      title: 'Developer Portfolio',
      description:
        'Personal portfolio website built with React and Vite. Features a dark developer theme, typing animation, smooth scroll navigation, responsive design, and component-based architecture.',
      tech: ['React', 'Vite', 'JavaScript', 'CSS'],
      github: 'https://github.com/mehularora2804',
      highlight: false,
    },
  ]

  return (
    <section className="section" id="projects">

      <div className="section-label">// 05. projects</div>
      <h2 className="section-title">Projects</h2>
      <div className="divider"></div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            className={`project-card ${project.highlight ? 'featured' : ''}`}
            key={project.number}
          >

            {}
            <div className="project-top">
              <span className="project-number">
                // {project.number}
              </span>

              {}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github"
                >
                  GitHub ↗
                </a>
              )}
            </div>

            {}
            <h3 className="project-title">{project.title}</h3>

            {}
            <p className="project-desc">{project.description}</p>

            {}
            <div className="project-tech">
              {project.tech.map((t) => (
                <span className="project-tech-badge" key={t}>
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

export default Projects