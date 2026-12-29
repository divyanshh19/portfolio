import { Medal, Presentation, Target, Trophy } from 'lucide-react'
import { achievementsData } from '../data/portfolioData'
import { SectionHeading } from './Shared'

const icons = [Trophy, Target, Presentation, Medal]

export default function Achievements() {
  return (
    <section className="section container" id="achievements">
      <SectionHeading>Achievements</SectionHeading>
      <div className="achievements">
        {achievementsData.map(({title, description}, index) => {
          const Icon = icons[index]
          return <article key={title}>
            <Icon size={23} /><h3>{title}</h3><p>{description}</p>
          </article>
        })}
      </div>
    </section>
  )
}
