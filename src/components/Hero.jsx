import { ArrowDown, Award, ChartNoAxesCombined, Download, FolderGit2, GraduationCap, Mail, MapPin, ShieldCheck } from 'lucide-react'
import { personalInfo, aboutPillars } from '../data/portfolioData'
import { projectsData } from '../data/projects'
import { expertiseIcons, Socials } from './Shared'

const stats = [
  [FolderGit2, projectsData.length, 'Engineering Projects'],
  [ShieldCheck, '15+', 'Secured REST APIs'],
  [ChartNoAxesCombined, '93.27%', 'ROC-AUC · DermaAI'],
  [Award, '2×', '100 Days LeetCode Badges'],
]

function EngineeringStack({ setFilter }) {
  const labels = ['Backend', 'DataOps', 'AI / ML', 'Automation']
  return (
    <div className="engineering" role="group" aria-label="Engineering highlights. Filter projects by specialty.">
      <img src={import.meta.env.BASE_URL + 'stack.svg'} width="640" height="510" fetchPriority="high" alt="" />
      {aboutPillars.map(({ filter, area }, index) => {
        const Icon = expertiseIcons[index]
        return (
          <a href="#projects" key={filter} className={'callout callout-' + index}
            aria-label={`${labels[index]} — ${area} projects`} title={area}
            onClick={() => setFilter(filter)}>
            <Icon /> {labels[index]}
          </a>
        )
      })}
    </div>
  )
}

export default function Hero({ onOpenResume, setFilter }) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="intro">
            <p className="availability">Open to Internships &amp; Full-Time Opportunities</p>
            <h1 id="hero-title">{personalInfo.name}<span aria-hidden="true">.</span></h1>
            <p className="headline">Software Engineer <span className="separator">|</span> <span className="accent">Backend, Data &amp; AI</span></p>
            <p className="intro-description">{personalInfo.shortIntro}</p>
            <p className="location"><MapPin /> Bengaluru, India <span aria-hidden="true" /> <GraduationCap /> 2027 Graduate</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects" onClick={() => setFilter('All')}>View Projects <ArrowDown size={17} /></a>
              <button className="button" onClick={onOpenResume}><Download size={17} /> Download Resume</button>
              <a className="button transparent" href="#contact"><Mail size={17} /> Contact Me</a>
            </div>
            <Socials />
          </div>
          <EngineeringStack setFilter={setFilter} />
        </div>
        <dl className="stats">
          {stats.map(([Icon, value, label]) => (
            <div key={label}>
              <dt><Icon aria-hidden="true" />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
