import { ArrowRight, ArrowUpRight, ArrowLeftRight, FileScan, ScanLine, ShieldCheck, Star, Workflow } from 'lucide-react'
import { GithubIcon } from './Icons'
import { ExternalLink } from './Shared'
import Pipeline from './Pipeline'

const logos = { datasentinel: ShieldCheck, 'derma-ai': ScanLine, 'e-tradeloop': ArrowLeftRight, metadata: FileScan, onboarding: Workflow }

export function ProjectLinks({ project }) {
  return (
    <>
      {project.githubUrl && <ExternalLink className="text-link" href={project.githubUrl} aria-label={project.title + ' GitHub'}>
        <GithubIcon className="small-icon" /> GitHub
      </ExternalLink>}
      {project.liveDemoUrl && <ExternalLink className="text-link" href={project.liveDemoUrl} aria-label={project.title + ' Live Demo'}>
        Live Demo <ArrowUpRight size={16} />
      </ExternalLink>}
    </>
  )
}

export function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export default function ProjectCard({ project, onOpenModal }) {
  const { id, title, featured, subtitle, description, stack } = project
  const Icon = logos[id]
  const open = () => onOpenModal(project)
  return (
    <article className={'project panel ' + (featured ? 'featured' : '')} data-project={id}>
      <div className="project-copy">
        {featured && <span className="eyebrow"><Star size={15} /> Flagship Project</span>}
        <h3>{!featured && <span className="project-icon"><Icon size={22} /></span>}{title}</h3>
        <p className="subtitle">{subtitle}</p>
        <p>{description}</p>
        <Tags items={stack.slice(0, featured ? 5 : 4)} />
        <div className="project-links">
          <button className="button compact" aria-haspopup="dialog" aria-label={'View Details for ' + title} onClick={open}>
            View Details <ArrowRight size={16} />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
      {featured && <button className="pipeline" onClick={open} aria-haspopup="dialog" aria-label="Explore DataSentinel architecture">
        <Pipeline />
      </button>}
    </article>
  )
}
