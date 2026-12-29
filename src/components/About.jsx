import { aboutPillars } from '../data/portfolioData'
import { expertiseIcons, SectionHeading } from './Shared'

export default function About() {
  return (
    <section className="section container" id="about">
      <SectionHeading>About Me</SectionHeading>
      <div className="about-grid">
        <div className="biography">
          <p>I'm a final-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at RNS Institute of Technology, Bengaluru.</p>
          <p>I enjoy building software that solves practical problems, from secure REST APIs and automated data pipelines to computer vision applications and AI-assisted investigation workflows.</p>
          <p>My recent work includes developing a data quality and observability platform, building a skin lesion classification system and automating customer onboarding workflows.</p>
          <p>I also regularly practice Data Structures and Algorithms in Java and explore system design, database optimization and software architecture.</p>
        </div>
        <div className="expertise">
          {aboutPillars.map(({ title, description }, index) => {
            const Icon = expertiseIcons[index]
            return <article className="panel" key={title}>
              <Icon size={23} /><h3>{title}</h3><p>{description}</p>
            </article>
          })}
        </div>
      </div>
    </section>
  )
}
