import '../styles/Contact.css'

function Contact() {

  
  const contactLinks = [
    {
      label: '// email',
      value: 'mehularora2804@gmail.com',
      href: 'mailto:mehularora2804@gmail.com',
      icon: '✉',
    },
    {
      label: '// github',
      value: 'github.com/mehularora2804',
      href: 'https://github.com/mehularora2804',
      icon: '⌥',
    },
    {
      label: '// linkedin',
      value: 'linkedin.com/in/mehul-arora-dev',
      href: 'https://linkedin.com/in/mehul-arora-dev',
      icon: '◈',
    },
  ]

  return (
    <section className="section" id="contact">

      <div className="section-label">// 06. contact</div>
      <h2 className="section-title">Get In Touch</h2>
      <div className="divider"></div>

      {/* Intro text */}
      <p className="contact-intro">
        I'm currently open to internship and junior developer
        opportunities. Whether you have a question, a project idea,
        or just want to say hi — my inbox is always open!
      </p>

      {/* Contact cards */}
      <div className="contact-cards">
        {contactLinks.map((link) => (
          <a
            href={link.href}
            target={link.href.startsWith('mailto') ? '_self' : '_blank'}
            rel="noreferrer"
            className="contact-card"
            key={link.label}
          >
            {}
            <span className="contact-icon">{link.icon}</span>

            <div className="contact-info">
              {}
              <span className="contact-label">{link.label}</span>

              {}
              <span className="contact-value">{link.value}</span>
            </div>

            {}
            <span className="contact-arrow">↗</span>
          </a>
        ))}
      </div>

      {}
      <footer className="footer">
        <div className="footer-line"></div>
        <p className="footer-text">
          <span className="footer-mono">
            // designed & built by
          </span>{' '}
          <span className="footer-name">Mehul Arora</span>
        </p>
        <p className="footer-copy">
          © 2026 · All rights reserved
        </p>
      </footer>

    </section>
  )
}

export default Contact