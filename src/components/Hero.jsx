// Hero.jsx
// First section — name, animated title, intro, buttons

import { useState, useEffect } from 'react'
import '../styles/Hero.css'

function Hero() {
  // This stores how many letters of the title are shown so far
  const [displayText, setDisplayText] = useState('')

  // The full title we want to type out
  const fullText = 'Python Developer & CS Student'

  // index tracks which letter we're currently on
  const [index, setIndex] = useState(0)

  // This effect runs every time 'index' changes
  // It adds one letter at a time with a 80ms delay
  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        // Add the next letter to displayText
        setDisplayText((prev) => prev + fullText[index])
        // Move to next letter
        setIndex((prev) => prev + 1)
      }, 80) // 80ms between each letter

      // Cleanup timeout if component unmounts
      return () => clearTimeout(timeout)
    }
  }, [index]) // runs again every time index changes

  // Smooth scroll to projects section
  const scrollToProjects = () => {
    document.getElementById('projects')
      .scrollIntoView({ behavior: 'smooth' })
  }

  // Smooth scroll to contact section
  const scrollToContact = () => {
    document.getElementById('contact')
      .scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">

      {/* Small green label at top */}
      <div className="hero-tag">// hello world</div>

      {/* Your name — biggest text on the page */}
      <h1 className="hero-name">
        Hi, I'm <span className="hero-highlight">Mehul Arora</span>
      </h1>

      {/* Animated typing title */}
      <h2 className="hero-title">
        {displayText}
        {/* Cursor blinks at end of typed text */}
        <span className="cursor"></span>
      </h2>

      {/* One liner about you */}
      <p className="hero-desc">
        Passionate about building clean, efficient software — from algorithms
        and data structures to real-world applications that solve meaningful
        problems. Currently pursuing B.Sc. Computer Science (Hons.) at
        Maharaja Agrasen College, University of Delhi.
      </p>

      {/* Two action buttons */}
      <div className="hero-buttons">
        <button className="btn-primary" onClick={scrollToProjects}>
          View Projects
        </button>
        <button className="btn-outline" onClick={scrollToContact}>
          Contact Me
        </button>
      </div>

      {/* Social links row */}
      <div className="hero-socials">

        <a
          href="https://github.com/mehularora2804"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <span className="hero-dot">·</span>

        <a
          href="https://linkedin.com/in/mehul-arora-dev"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <span className="hero-dot">·</span>

        <a href="mailto:mehularora2804@gmail.com">
          mehularora2804@gmail.com
        </a>

      </div>

    </section>
  )
}

export default Hero