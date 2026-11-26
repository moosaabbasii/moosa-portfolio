import { Link } from 'react-router-dom'
import BlockField from '../components/BlockField'
import { researchInterests, news, experience } from '../data/portfolio'

const currentWork = experience.filter(entry => entry.showInCurrentWork ?? (entry.type === 'Research'))

export default function Home() {
  return (
    <div>
      <header className="home-intro">
        <BlockField className="block-field--intro" />
        <div className="home-intro-copy">
          <h1 className="page-h1">About Me</h1>
          <p className="prose">
            I am an undergraduate researcher in Computer Science at the{' '}
            <strong>University of South Florida</strong>, where I work in the
            Bellini College of AI, Cybersecurity and Computing. My research
            sits at the intersection of security and AI — I study how to make
            AI-enabled systems more secure and how to use AI to improve security
            analysis.
          </p>
        </div>
      </header>

      <h2 className="page-h2">Background</h2>
      <p className="prose">
        I started in CS with a focus on systems and algorithms, then shifted toward
        security when I joined the AICC project — a Canvas-integrated LLM tutor
        deployed across 40+ USF courses. What started as a security assessment
        became a broader question: how do you systematically evaluate the security
        of AI-integrated platforms that weren't designed with adversarial inputs
        in mind?
      </p>
      <p className="prose">
        Since then I've worked on three parallel research threads: security
        assessment of LLM systems, vision-language models for medical imaging
        (laparoscopic endometriosis detection), and machine learning applied to
        financial data reconciliation. Each project has pushed me to think carefully
        about evaluation methodology and the gap between reported numbers and
        real-world reliability.
      </p>
      <p className="prose">
        I'm a member of the{' '}
        <strong>CRA UR2PhD Program</strong> and the USF Honors College, working
        toward applying to CS PhD programs in fall 2027.
      </p>

      <h2 className="page-h2">Current Work</h2>
      <ul className="work-list" role="list">
        {currentWork.map(project => (
          <li key={project.role + project.company} className="work-item">
            <h3 className="work-title">{project.role}: {project.company}</h3>
            <p className="work-meta">
              {[project.advisor, project.org, project.period].filter(Boolean).join(' · ')}
            </p>
            <p className="prose">{project.workSummary ?? project.bullets[0]}</p>
          </li>
        ))}
      </ul>

      <Link to="/research" className="more-link">Full research history and presentations →</Link>

      <h2 className="page-h2">Research Interests</h2>
      <p className="prose">
        My research focus includes:{' '}
        {researchInterests.map((r, i) => (
          <span key={r}>
            <strong>{r}</strong>
            {i < researchInterests.length - 2 ? ', ' : i === researchInterests.length - 2 ? ', and ' : '.'}
          </span>
        ))}
      </p>

      <h2 className="page-h2">News</h2>
      <div className="news-list">
        {news.map((n, i) => (
          <div key={i} className="news-item">
            <span className="news-date">{n.date}</span>
            <span>{n.text}</span>
          </div>
        ))}
      </div>

      <hr className="divider" />

      <p className="note">
        I am applying to CS PhD programs for fall 2027, with interests in
        AI security, security testing methodology, and vision-language model
        evaluation. Feel free to reach out at{' '}
        <a href="mailto:moosaabbasi@usf.edu">moosaabbasi@usf.edu</a>.
      </p>
    </div>
  )
}
