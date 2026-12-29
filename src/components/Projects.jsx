import { projectsData, filters } from '../data/projects'
import { SectionHeading } from './Shared'
import ProjectCard from './ProjectCard'

export default function Projects({ onOpenModal, filter, setFilter }) {
  const visible = projectsData.filter(item => filter === 'All' || item.categories.includes(filter))
  return (
    <section id="projects" className="container section projects">
      <div className="section-bar">
        <SectionHeading>Featured Projects</SectionHeading>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(label => (
            <button key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{visible.length} projects shown for {filter}</p>
      <div className="project-grid">
        {visible.map(project => <ProjectCard key={project.id} project={project} onOpenModal={onOpenModal} />)}
      </div>
    </section>
  )
}
