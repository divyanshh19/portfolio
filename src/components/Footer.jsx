import { ArrowUp } from 'lucide-react'
import { Brand } from './Shared'

export default function Footer() {
  return (
    <footer className="container">
      <Brand />
      <small>© {new Date().getFullYear()} Divyansh Dubey</small>
      <a href="#home" className="text-link">Back to top <ArrowUp size={16} /></a>
    </footer>
  )
}
