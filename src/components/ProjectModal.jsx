import { ChevronDown } from 'lucide-react'
import ArchitectureDiagram from './ArchitectureDiagram'
import Dialog from './Dialog'
import { ProjectLinks, Tags } from './ProjectCard'

export default function ProjectModal({ project, onClose }) {
  const { title, subtitle, problem, flows, highlights, fields, note, stack, screenshot, screenshotAlt } = project
  return (
    <Dialog title={title} subtitle={subtitle} onClose={onClose}>
      <p>{problem}</p>
      {note && <p className="project-note">{note}</p>}
      <ArchitectureDiagram flows={flows} />
      <h3>Engineering contributions</h3>
      <ul className="contributions">{highlights.map(text => <li key={text}>{text}</li>)}</ul>
      {fields && <><h3>Extracted fields</h3><Tags items={fields} /></>}
      <h3>Technology stack</h3>
      <Tags items={stack} />
      {screenshot && <details className="preview">
        <summary>Project screenshot <ChevronDown size={18} /></summary>
        <img loading="lazy" src={import.meta.env.BASE_URL + 'projects/' + screenshot} alt={screenshotAlt} />
      </details>}
      <div className="project-links">
        <ProjectLinks project={project} />
        <button className="button compact" onClick={onClose}>Close</button>
      </div>
    </Dialog>
  )
}
