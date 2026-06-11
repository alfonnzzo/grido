import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',            label: 'Inicio' },
  { to: '/productos',   label: 'Productos' },
  { to: '/promociones', label: 'Promociones' },
  { to: '/sucursales',  label: 'Sucursales' },
  { to: '/contacto',    label: 'Contacto' },
]

export function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  /* Cerrar menú al cambiar de ruta */
  useEffect(() => setOpen(false), [pathname])

  /* Sombra al hacer scroll */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header>
      <nav
        className="navbar"
        role="navigation"
        aria-label="Navegación principal"
        style={scrolled ? { boxShadow: '0 4px 24px rgba(0,0,0,0.22)' } : undefined}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Grido — ir al inicio">
            gri<span className="accent">do</span>
          </Link>

          <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={pathname === to ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/promociones" className="nav-promo" onClick={() => setOpen(false)}>
                🍦 Ofertas
              </Link>
            </li>
          </ul>

          <button
            className="hamburger"
            id="hamburger"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  )
}