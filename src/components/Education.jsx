import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData'
import { SectionHeading } from './Shared'

export default function Education() {
  return (
    <section className="section container" id="education">
      <SectionHeading>Education</SectionHeading>
      <div className="panel education">
        <GraduationCap aria-hidden="true" size={32} />
        <div>
          <h3>{education.institution}</h3>
          <p>{education.degree}<br />{education.specialization}</p>
        </div>
        <div className="education-meta">
          <span>{education.period}</span>
          <strong>CGPA {education.cgpa}</strong>
        </div>
      </div>
    </section>
  )
}
