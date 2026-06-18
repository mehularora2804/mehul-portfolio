// Education.jsx
// Academic background section

import '../styles/Education.css'

function Education() {
  return (
    <section className="section" id="education">

      <div className="section-label">// 03. education</div>
      <h2 className="section-title">Education</h2>
      <div className="divider"></div>

      <div className="education-container">

        {/* Education card */}
        <div className="edu-card">

          {/* Top row — degree and year */}
          <div className="edu-header">
            <div>
              <h3 className="edu-degree">
                 Computer Science (Hons.)
              </h3>
              <div className="edu-college">
                Maharaja Agrasen College, University of Delhi
              </div>
            </div>
            <div className="edu-year">2022 — 2026</div>
          </div>

          {/* Divider line */}
          <div className="edu-divider"></div>

          {/* Relevant coursework */}
          <div className="edu-courses">
            <div className="edu-courses-label">
              // relevant coursework
            </div>
            <div className="edu-courses-grid">
              <span>Data Structures & Algorithms</span>
              <span>Object Oriented Programming</span>
              <span>Database Management Systems</span>
              <span>Operating Systems</span>
              <span>Computer Networks</span>
              <span>Web Technologies</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Education