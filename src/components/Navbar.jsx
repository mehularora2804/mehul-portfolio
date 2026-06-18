import { useState,useEffect } from "react";
import '../styles/Navbar.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    // 
    return () => window.removeEventListener('scroll', handleScroll)
  }, []) // 

 
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false) 
  }

  const navLinks = [
    { label: 'About', id: 'About' },
    { label: 'Skills', id: 'Skills' },
    { label: 'Education', id: 'Education' },
    { label: 'Experience', id: 'Experience' },
    { label: 'Projects', id: 'Projects' },
    { label: 'Contact', id: 'Contact' },
  ]

  return (
   
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>

      <div className="navbar-logo" onClick={() => scrollToSection('hero')}>
        &gt; mehul.dev<span className="cursor"></span>
      </div>

      {}
      <ul className="navbar-links">
        {navLinks.map((link) => (
          <li key={link.id}>
            <button onClick={() => scrollToSection(link.id)}>
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      {}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {}
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <ul className="mobile-menu">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button onClick={() => scrollToSection(link.id)}>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar