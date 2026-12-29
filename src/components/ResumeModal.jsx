import { ArrowUpRight, Download } from 'lucide-react'
import { resumes } from '../data/portfolioData'
import Dialog from './Dialog'
import { ExternalLink } from './Shared'

export default function ResumeModal({ onClose }) {
  return (
    <Dialog title="Download Resume" onClose={onClose} className="resume-dialog">
      {resumes.filter(item => item.download).map(({ title, download, preview }) => (
        <div className="resume-option" key={title}>
          <h3>{title}</h3>
          <div className="project-links">
            <ExternalLink className="button primary" href={download} download>
              <Download size={17} /> Download PDF
            </ExternalLink>
            {preview && <ExternalLink className="text-link" href={preview}>Preview <ArrowUpRight size={16} /></ExternalLink>}
          </div>
        </div>
      ))}
    </Dialog>
  )
}
