import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { info } from '../data/portfolio'

const links = [
  { to: '/', label: 'About', end: true },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/profile', label: 'Profile' },
  { to: '/contact', label: 'Contact' },
  { to: info.resume, label: 'CV', external: true },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <Link to="/" className="nav-brand">
          <img className="nav-mark" src="/avatar.png" alt="" width={34} height={34} />
          {info.name}
        </Link>

        <div className="nav-right">
          <ul id="main-nav-links" className={`nav-links${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
            {links.map(({ to, label, end, external }) => (
              <li key={label}>
                {external ? (
                  <a className="nav-cv" href={to} target="_blank" rel="noopener noreferrer">{label}</a>
                ) : (
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) => isActive ? 'active' : ''}
                  >
                    {label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <button
            className="nav-toggle"
            onClick={() => setOpen(o => !o)}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-nav-links"
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}
