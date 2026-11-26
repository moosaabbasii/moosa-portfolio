import { experience, info, presentations } from '../data/portfolio'

const typeOrder = ['Research', 'Industry', 'Leadership']
const typeLabel: Record<string, string> = {
  Research: 'Research',
  Industry: 'Work Experience',
  Leadership: 'Leadership',
}

const grouped = typeOrder
  .map(t => ({ type: t, entries: experience.filter(e => e.type === t) }))
  .filter(g => g.entries.length > 0)

function Presentations() {
  return (
    <section>
      <h2 className="page-h2">Presentations & Abstracts</h2>
      <ul className="pub-list">
        {presentations.map(p => (
          <li key={p.title} className="pub">
            <span className="pub-date">{p.date}</span>
            <div>
              <p className="pub-title">{p.title}</p>
              {p.authors.length > 0 && (
                <p className="pub-authors">
                  {p.authors.map((a, i) => (
                    <span key={a}>
                      {a === info.name ? <strong>{a}</strong> : a}
                      {i < p.authors.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
              )}
              {p.venues.map(({ venue, status }) => (
                <p key={venue} className="pub-venue">
                  <span>{p.kind} · {venue}</span>
                  <span className="tag tag-accent pub-status">{status}</span>
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Research() {
  return (
    <div>
      <h1 className="page-h1">Research & Experience</h1>
      <p className="prose">
        My research focuses on the security of AI-enabled systems and using
        machine learning to improve security analysis.
      </p>

      {grouped.map(({ type, entries }) => (
        <div key={type}>
          <section>
            <h2 className="page-h2">{typeLabel[type]}</h2>
            {entries.map(e => (
              <div key={e.role + e.company} className="research-entry">
                <p className="re-meta">{e.period}</p>
                <p className="re-role">{e.role}</p>
                <p className="re-org">
                  {e.company}
                  {e.org ? ` · ${e.org}` : ''}
                  {e.advisor ? ` · ${e.advisor}` : ''}
                </p>
                <ul className="re-bullets">
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </section>
          {type === 'Research' && <Presentations />}
        </div>
      ))}
    </div>
  )
}
