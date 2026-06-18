import '../styles/About.css'

function About() {
  return (
    <section className="section" id="about">

      <div className="section-label">// 01. about_me</div>
      <h2 className="section-title">About Me</h2>
      <div className="divider"></div>

      <div className="about-container">

        {}
        <div className="about-text">
          <p>
            I'm a final-year Computer Science student at{' '}
            <span className="about-highlight">
              Maharaja Agrasen College, University of Delhi
            </span>
            , with a strong passion for Python development and
            problem solving.
          </p>
          <br />
          <p>
            I enjoy breaking down complex problems into clean,
            efficient solutions — whether that's implementing data
            structures from scratch or building full-stack web
            applications. I believe good code should be readable,
            maintainable, and purposeful.
          </p>
          <br />
          <p>
            When I'm not coding, I'm exploring new technologies,
            contributing to projects, and constantly looking for
            ways to grow as a developer. I'm currently seeking
            opportunities where I can contribute, learn, and build
            things that matter.
          </p>
        </div>

        {}
        <div className="about-facts">
          <div className="fact-card">
            <span className="fact-label">// currently</span>
            <span className="fact-value">Open to Internships</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">// education</span>
            <span className="fact-value"> Computer Science (Hons.) 2026</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">// focus</span>
            <span className="fact-value">Python & Web Dev</span>
          </div>
          <div className="fact-card">
            <span className="fact-label">// location</span>
            <span className="fact-value">Delhi, India</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About