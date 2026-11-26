import {
  PiBankLight,
  PiEnvelopeSimpleLight,
  PiFileTextLight,
  PiGithubLogoLight,
  PiLinkedinLogoLight,
} from 'react-icons/pi'
import { info } from '../data/portfolio'

const PORTRAIT = '/Linkedin_image.png'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-photo-wrap">
        <img src={PORTRAIT} alt="Portrait of Moosa Abbasi" className="sidebar-photo" width={800} height={800} />
      </div>

      <p className="sidebar-name">{info.name}</p>

      <div className="sidebar-affil">
        <PiBankLight size={20} aria-hidden="true" />
        <span>University of South Florida, Tampa</span>
      </div>

      <p className="sidebar-desc">
        Undergraduate researcher in CS focused on AI security, vision-language models, and ML-based analysis. Applying to CS PhD programs.
      </p>

      <div className="sidebar-icons">
        <a href={`mailto:${info.email}`} title={info.email} aria-label="Email">
          <PiEnvelopeSimpleLight size={25} />
        </a>
        <a href={info.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
          <PiGithubLogoLight size={25} />
        </a>
        <a href={info.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
          <PiLinkedinLogoLight size={25} />
        </a>
        <a href={info.resume} target="_blank" rel="noopener noreferrer" title="CV (PDF)" aria-label="CV">
          <PiFileTextLight size={25} />
        </a>
      </div>
    </aside>
  )
}
