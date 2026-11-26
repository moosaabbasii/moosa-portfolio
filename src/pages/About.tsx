import { skills, certifications, coursework, badges, info } from '../data/portfolio'

export default function About() {
  return (
    <div>
      <h1 className="page-h1">Academic Profile</h1>
      <a href={info.resume} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ marginBottom: 8 }}>
        Download CV (PDF)
      </a>

      <h2 className="page-h2">Education</h2>
      <div className="research-entry" style={{ paddingTop: 0 }}>
        <p className="re-role">B.S. Computer Science, Honors College</p>
        <p className="re-org">University of South Florida · Bellini College of AI, Cybersecurity and Computing</p>
        <p style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 12 }}>Expected May 2027 · GPA 3.86 / 4.0</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
          {badges.map(b => <span key={b.text} className="tag tag-accent">{b.text}</span>)}
        </div>
        <div>
          <p className="skills-label">Relevant Coursework</p>
          <div className="skills-items">
            {coursework.map(c => <span key={c} className="tag">{c}</span>)}
          </div>
        </div>
      </div>

      <h2 className="page-h2">Technical Skills</h2>
      {skills.map(s => (
        <div key={s.category} className="skills-block">
          <p className="skills-label">{s.category}</p>
          <div className="skills-items">
            {s.items.map(item => <span key={item} className="tag">{item}</span>)}
          </div>
        </div>
      ))}

      <h2 className="page-h2">Certifications & Programs</h2>
      {certifications.map(cert => (
        <div key={cert.title} className="research-entry">
          <p className="re-meta">{cert.year}</p>
          <p className="re-role">{cert.title}</p>
          <p className="re-org">{cert.issuer}</p>
          {cert.courses.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {cert.courses.map(c => <span key={c} className="tag">{c}</span>)}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
