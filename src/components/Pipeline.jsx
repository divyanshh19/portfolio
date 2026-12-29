import { Activity, ChartColumn, Database, FileSpreadsheet, Network, Shield, TriangleAlert } from 'lucide-react'

// A compact version of the source → validation → monitoring flow.
export default function Pipeline() {
  return (
    <svg viewBox="0 0 510 282" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="route"><stop stopColor="#2452aa" /><stop offset=".5" stopColor="#78cfff" /><stop offset="1" stopColor="#376ee8" /></linearGradient>
        <linearGradient id="central" x2=".8" y2="1"><stop stopColor="#2253ba" /><stop offset="1" stopColor="#071a4a" /></linearGradient>
        <pattern id="pins" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M3 0v6" stroke="#548aff" strokeWidth="2" /></pattern>
      </defs>
      <g stroke="#3573e5" strokeDasharray="4 6" opacity=".54">
        <circle cx="255" cy="141" r="105" /><circle cx="255" cy="141" r="88" />
      </g>
      <path stroke="url(#route)" strokeWidth="1.8" d="M78 58h45q16 0 16 16v29q0 17 17 17h55M78 224h45q16 0 16-16v-29q0-17 17-17h55M78 141h354M300 120h44q17 0 17-17V89q0-17 17-17h54M300 162h44q17 0 17 17v14q0 17 17 17h54" />
      {[[114,58],[167,141],[139,183],[361,103],[376,141],[390,210]].map(([cx,cy]) => (
        <g key={cx} className="pipeline-dot"><circle cx={cx} cy={cy} r="8" fill="#457cff" opacity=".23" /><circle cx={cx} cy={cy} r="3" fill="#87d6ff" /></g>
      ))}
      {[[FileSpreadsheet,54,58],[Database,54,141],[Network,54,224],[ChartColumn,456,72],[Activity,456,141],[TriangleAlert,456,210]].map(([Icon,x,y]) => (
        <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
          <rect x="-24" y="-24" width="48" height="48" rx="12" fill="var(--panel)" stroke="#4278ce"/>
          <Icon x="-12" y="-12" size={24} color="var(--accent)" />
        </g>
      ))}
      <g transform="translate(255 141)">
        {[0,90,180,270].map(a => <rect key={a} transform={`rotate(${a})`} x="-39" y="-63" width="78" height="12" fill="url(#pins)" />)}
        <rect x="-53" y="-53" width="106" height="106" rx="20" fill="url(#central)" stroke="#7bb9ff" strokeWidth="1.5" />
        <rect x="-46" y="-46" width="92" height="92" rx="15" stroke="#4478ff" />
        <Shield x="-34" y="-34" size={68} color="#8fc4ff" fill="#164ab6" strokeWidth="1.25" />
        <Activity x="-18" y="-20" size={36} color="white" />
      </g>
    </svg>
  )
}
