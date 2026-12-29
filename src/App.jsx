import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import DSA from './components/DSA'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import ResumeModal from './components/ResumeModal'

export default function App() {
  const [project, setProject] = useState(null)
  const [filter, setFilter] = useState('All')
  const [showResume, setShowResume] = useState(false)
  const openResume = () => setShowResume(true)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar onOpenResume={openResume} />
      <main id="main">
        <Hero onOpenResume={openResume} setFilter={setFilter} />
        <Projects onOpenModal={setProject} filter={filter} setFilter={setFilter} />
        <About />
        <Skills />
        <DSA />
        <Achievements />
        <Education />
        <Contact onOpenResume={openResume} />
      </main>
      <Footer />
      {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
    </>
  )
}
