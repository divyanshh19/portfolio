import { useState } from 'react'
import { CheckCircle2, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { SectionHeading, Socials } from './Shared'

export default function Contact({ onOpenResume }) {
  const [status, setStatus] = useState('idle')
  const { email, phone, location } = personalInfo

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const fields = new FormData(event.currentTarget)
    const name = fields.get('name').trim()
    const message = fields.get('message').trim()
    if (!name || !message) {
      setStatus('invalid')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name, email: fields.get('email'), message,
          _subject: `New Recruiter / Contact Message from ${name}`,
        }),
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      setStatus(response.ok && [true, 'true'].includes(result.success) ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="container section contact" id="contact">
      <div className="contact-copy">
        <SectionHeading>Contact Me</SectionHeading>
        <p>Open to internship and full-time opportunities in Software Engineering, Backend Development, Data Engineering and AI.</p>
        <address>
          <a href={'mailto:' + email}><Mail /> {email}</a>
          <a href={'tel:' + phone}><Phone /> {phone}</a>
          <span><MapPin /> {location}</span>
        </address>
        <Socials includeInstagram />
        <button className="text-link accent" onClick={onOpenResume}><Download size={16} /> Download Resume</button>
      </div>
      {status === 'sent' ? (
        <div className="panel confirmation" role="status">
          <CheckCircle2 className="accent" />
          <h3>Thank you for getting in touch.</h3>
          <p>Your message was submitted successfully.</p>
          <button className="button" onClick={() => setStatus('idle')}>Send another message</button>
        </div>
      ) : (
        <form className="panel" onSubmit={submit}>
          <label>Your name<input name="name" required autoComplete="name" maxLength={100} /></label>
          <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
          {status === 'invalid' && <p role="alert">Please include your name and a message.</p>}
          {status === 'error' && <p role="alert">I couldn’t confirm delivery. Please retry or <a href={'mailto:' + email}>email me directly</a>.</p>}
          <button className="button primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'} <Send size={16} />
          </button>
        </form>
      )}
    </section>
  )
}
