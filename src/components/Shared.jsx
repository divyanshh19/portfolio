import { ArrowUpRight, BrainCircuit, Database, Server, Workflow } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './Icons'
import { personalInfo } from '../data/portfolioData'

export const expertiseIcons = [Server, Database, BrainCircuit, Workflow]

export function Brand() {
  return <a className="brand" href="#home" aria-label="Divyansh Dubey home">
    <img src={import.meta.env.BASE_URL + 'favicon.svg'} width="38" height="38" alt="" />
    <span>Divyansh<span className="accent">.Dubey</span></span>
  </a>
}

export function ExternalLink({ children, ...props }) {
  return <a {...props} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function Socials({ includeInstagram = false }) {
  const links = [
    ['GitHub', personalInfo.githubUrl, GithubIcon],
    ['LinkedIn', personalInfo.linkedinUrl, LinkedinIcon],
    ['LeetCode', personalInfo.leetcodeUrl, null],
  ]
  if (includeInstagram) links.push(['Instagram', personalInfo.instagramUrl, InstagramIcon])
  return (
    <div className="socials">
      {links.map(([label, url, Icon]) => (
        <ExternalLink href={url} key={label}>
          {Icon ? <Icon className="social-icon" /> : <span className="leetcode-icon" aria-hidden="true" />}
          {label}<ArrowUpRight size={13} aria-hidden="true" />
        </ExternalLink>
      ))}
    </div>
  )
}

export function SectionHeading({ children }) {
  return <h2 className="section-heading">{children}</h2>
}
