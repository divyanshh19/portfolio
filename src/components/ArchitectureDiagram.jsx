import { useState } from 'react'
import { ArrowRight, CornerDownRight } from 'lucide-react'

function RiskRoutes({ branches, outcomes }) {
  return (
    <div className="routes">
      <div className="branches">
        {branches.map(([level, ...reviewers]) => (
          <div key={level}>
            <strong>{level}</strong>
            {reviewers.map(reviewer => <span key={reviewer}><CornerDownRight size={14} /> {reviewer}</span>)}
          </div>
        ))}
      </div>
      <ul className="outcomes" aria-label="Possible outcomes">
        {outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
      </ul>
    </div>
  )
}

function Flow({ flow }) {
  const [selected, select] = useState(0)
  return (
    <>
      <ol className="steps">
        {flow.steps.map(([label, detail], index) => (
          <li key={label}>
            {index > 0 && <ArrowRight size={16} />}
            <button onClick={() => select(index)} aria-pressed={index === selected}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {label}
            </button>
            {selected === index && <p className="inline-detail" role="status">{detail}</p>}
          </li>
        ))}
      </ol>
      <p className="explanation" role="status"><strong>{flow.steps[selected][0]}</strong> {flow.steps[selected][1]}</p>
      {flow.branches && <RiskRoutes branches={flow.branches} outcomes={flow.outcomes} />}
    </>
  )
}

export default function ArchitectureDiagram({ flows }) {
  const [active, setActive] = useState(0)
  const flow = flows[active]

  function moveTab(event) {
    const count = flows.length
    const next = {
      ArrowRight: (active + 1) % count, ArrowLeft: (active + count - 1) % count,
      Home: 0, End: count - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    event.currentTarget.children[next].focus()
  }

  return (
    <div className="architecture">
      <h3>{flows.length > 1 ? 'Architecture & data flow' : flow.title}</h3>
      {flows.length > 1 && (
        <div className="tabs" role="tablist" aria-label="Architecture views" onKeyDown={moveTab}>
          {flows.map(({ title }, index) => (
            <button key={title} role="tab" id={'view-' + index} aria-selected={active === index}
              aria-controls={'flow-' + index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>
              {title}
            </button>
          ))}
        </div>
      )}
      {flows.map((item, index) => (
        <div className="flow" key={item.title} id={'flow-' + index} hidden={active !== index}
          {...(flows.length > 1 ? { role: 'tabpanel', 'aria-labelledby': 'view-' + index } : {})}>
          {active === index && <Flow flow={item} />}
        </div>
      ))}
    </div>
  )
}
