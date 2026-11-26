import { projects } from '../data/portfolio'

const featured = projects.filter(p => p.featured)
const others = projects.filter(p => !p.featured)

function GitHubIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
      <path d="M7 1a6 6 0 00-1.898 11.69c.3.055.41-.13.41-.288v-1.03C3.74 11.73 3.388 10.5 3.388 10.5c-.274-.695-.67-.88-.67-.88-.548-.375.042-.367.042-.367.605.042.924.62.924.62.538.922 1.413.656 1.757.5.054-.389.21-.657.383-.807-1.339-.152-2.747-.67-2.747-2.978 0-.658.235-1.195.62-1.616-.062-.152-.27-.764.059-1.593 0 0 .505-.162 1.655.617A5.773 5.773 0 017 4.013c.511.002 1.025.07 1.506.202 1.148-.779 1.652-.617 1.652-.617.33.829.123 1.44.06 1.593.386.42.62.958.62 1.616 0 2.313-1.41 2.824-2.753 2.973.216.187.41.555.41 1.118v1.657c0 .16.108.347.414.288A6.001 6.001 0 007 1z" fill="currentColor"/>
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path d="M7 1h4v4M11 1L6.5 5.5M5 2H2a1 1 0 00-1 1v7a1 1 0 001 1h7a1 1 0 001-1V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function Projects() {
  return (
    <div>
      <h1 className="page-h1">Projects</h1>
      <p className="prose">
        A selection of projects spanning AI security, full-stack engineering,
        and algorithms. Source code on{' '}
        <a href="https://github.com/moosaabbasii" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>.
      </p>

      <h2 className="page-h2">Featured</h2>
      <div className="projects-grid">
        {featured.map(p => (
          <div key={p.name} className="project-card">
            <div>
              <div className="pc-emoji">{p.emoji}</div>
              <div className="pc-name">{p.name}</div>
              <div className="pc-tag">{p.tagline}</div>
              {p.year && <div className="pc-year">{p.year}</div>}
            </div>
            <p className="pc-desc">{p.description}</p>
            <div className="pc-tech">
              {p.tech.slice(0, 5).map(t => <span key={t} className="tag">{t}</span>)}
              {p.tech.length > 5 && <span className="tag">+{p.tech.length - 5}</span>}
            </div>
            <div className="pc-links">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon /> Code
                </a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  <ExternalIcon /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2 className="page-h2">More Projects</h2>
      <div className="projects-grid">
        {others.map(p => (
          <div key={p.name} className="project-card">
            <div>
              <div className="pc-emoji">{p.emoji}</div>
              <div className="pc-name">{p.name}</div>
              <div className="pc-tag">{p.tagline}</div>
              {p.year && <div className="pc-year">{p.year}</div>}
            </div>
            <p className="pc-desc">{p.description}</p>
            <div className="pc-tech">
              {p.tech.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
            </div>
            <div className="pc-links">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon /> Code
                </a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  <ExternalIcon /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
