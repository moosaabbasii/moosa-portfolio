import { info } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-row">
          <span>© {new Date().getFullYear()} {info.name}. Last updated {info.lastUpdated}.</span>
          <div className="footer-right">
            <span>University of South Florida, {info.location}</span>
            <a href={info.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={info.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  )
}
