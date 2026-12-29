import { useState } from 'react'
import { ChevronDown, Cpu } from 'lucide-react'
import { skillGroups } from '../data/skills'
import { SectionHeading } from './Shared'

function SkillGroup({ group }) {
  return (
    <article className="skill">
      {group.icon
        ? <span className="tech-icon" style={{ maskImage: `url(${import.meta.env.BASE_URL}icons/${group.icon}.svg)` }} aria-hidden="true" />
        : <Cpu className="tech-icon" />}
      <div>
        <h3>{group.name}</h3>
        <p><strong>{group.primary.join(' · ')}</strong> · {group.other.join(' · ')}</p>
      </div>
    </article>
  )
}

export default function Skills() {
  const [category, setCategory] = useState('All')
  return (
    <section className="section container" id="skills">
      <div className="section-bar">
        <SectionHeading>Technical Skills</SectionHeading>
        <div className="select-wrap">
          <select aria-label="Filter skills by category" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="All">All categories</option>
            {skillGroups.map(({ name }) => <option key={name}>{name}</option>)}
          </select>
          <ChevronDown size={16} />
        </div>
      </div>
      <div className="skill-groups panel">
        {skillGroups.filter(group => category === 'All' || group.name === category)
          .map(group => <SkillGroup group={group} key={group.name} />)}
      </div>
    </section>
  )
}
