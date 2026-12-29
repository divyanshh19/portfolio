import { ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { ExternalLink, SectionHeading } from './Shared'

export default function DSA() {
  return (
    <section className="section container problem-solving" id="dsa">
      <div>
        <SectionHeading>Problem Solving</SectionHeading>
        <p>I practice data structures and algorithms (DSA) in Java. For each solution, I compare time and space complexity and test edge cases.</p>
      </div>
      <ExternalLink className="button" href={personalInfo.leetcodeUrl}>
        <span className="leetcode-icon" aria-hidden="true" /> LeetCode Profile <ArrowUpRight size={16} />
      </ExternalLink>
    </section>
  )
}
