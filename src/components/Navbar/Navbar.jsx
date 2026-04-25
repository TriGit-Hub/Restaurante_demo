import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const navLinks = [
  { label: 'Menú', href: '#menu' },
  { label: 'Sucursales', href: '#sucursales' },
  { label: 'Promociones', href: '#promociones' },
  { label: 'Reseñas', href: '#resenas' },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="navbar-inner container">
        <a href="#" className="navbar-logo" onClick={() => setMobileOpen(false)}>
          <span className="logo-leaf">🌿</span>
          <span className="logo-text">Mezquite</span>
        </a>

        <nav className="navbar-links" aria-label="Navegación principal">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="dark-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
          >
            <span className="toggle-icon">{darkMode ? '☀️' : '🌙'}</span>
          </button>

          <a href="#sucursales" className="btn-reservar desktop-only">
            Reservar Mesa
          </a>

          <button
            className="hamburger mobile-only"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <span className={`ham-line ${mobileOpen ? 'is-open' : ''}`} />
            <span className={`ham-line mid ${mobileOpen ? 'is-open' : ''}`} />
            <span className={`ham-line ${mobileOpen ? 'is-open' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#sucursales"
              className="mobile-nav-link mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Reservar Mesa →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
