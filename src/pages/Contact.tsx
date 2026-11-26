import { info } from '../data/portfolio'

const contacts = [
  { label: 'Email', value: info.email, href: `mailto:${info.email}` },
  { label: 'GitHub', value: 'github.com/moosaabbasii', href: info.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/moosaabbasi', href: info.linkedin },
  { label: 'Location', value: 'Tampa, Florida', href: null },
]

export default function Contact() {
  return (
    <div>
      <h1 className="page-h1">Contact</h1>

      <p className="prose">
        I'm always happy to talk about research, CS PhD programs, or interesting
        problems in AI security or machine learning. Feel free to reach out.
      </p>

      <h2 className="page-h2">Get in Touch</h2>
      <div>
        {contacts.map(c => (
          <div key={c.label} className="contact-row">
            <span className="contact-label">{c.label}</span>
            {c.href ? (
              <a href={c.href} target={c.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">
                {c.value}
              </a>
            ) : (
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>{c.value}</span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-32">
        <a href={`mailto:${info.email}`} className="btn btn-primary">
          Send email
        </a>
      </div>
    </div>
  )
}
