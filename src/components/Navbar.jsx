import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download, Menu, Moon, Sun, X } from 'lucide-react'
import { Brand } from './Shared'

const links = [
  ['home', 'Home'], ['projects', 'Projects'], ['about', 'About'], ['skills', 'Skills'],
  ['dsa', 'Problem Solving'], ['achievements', 'Achievements'], ['education', 'Education'], ['contact', 'Contact'],
]
const more = links.slice(4, 7)

export default function Navbar({ onOpenResume }) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')
  const [menu, setMenu] = useState(null)
  const [active, setActive] = useState('home')
  const header = useRef(null)
  const trigger = useRef(null)

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* Storage is optional. */ }
  }

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 110)
      setActive(bottom ? 'contact' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menu) return
    function dismiss(event) {
      if (!header.current.contains(event.target)) setMenu(null)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setMenu(null)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])

  function toggle(event, name) {
    trigger.current = event.currentTarget
    setMenu(menu === name ? null : name)
  }

  function navLink([id, title]) {
    return <a key={id} href={'#' + id} aria-current={id === active ? 'location' : undefined}>{title}</a>
  }

  return (
    <header ref={header} className="site-header" onClick={event => {
      if (event.target.closest('a')) setMenu(null)
    }}>
      <div className="container topbar">
        <Brand />
        <nav className="desktop-nav" aria-label="Main">
          {links.slice(0, 4).map(navLink)}
          <div className="more-links">
            <button aria-controls="more" aria-expanded={menu === 'more'} onClick={event => toggle(event, 'more')}
              className={more.some(([id]) => id === active) ? 'accent' : ''}>
              More <ChevronDown size={15} />
            </button>
            <div id="more" className="menu-panel" hidden={menu !== 'more'}>{more.map(navLink)}</div>
          </div>
          {navLink(links.at(-1))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="button compact" onClick={() => { setMenu(null); onOpenResume() }}>
            <Download size={16} /> Resume
          </button>
          <button className="icon-button mobile-toggle" aria-label="Navigation menu" aria-expanded={menu === 'mobile'}
            aria-controls="mobile" onClick={event => toggle(event, 'mobile')}>
            {menu === 'mobile' ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="mobile" hidden={menu !== 'mobile'} aria-label="Mobile" className="menu-panel">{links.map(navLink)}</nav>
      </div>
    </header>
  )
}
