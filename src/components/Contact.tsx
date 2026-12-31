import { useState, type FormEvent } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import Section from './Section'
import { profile } from '../data/portfolio'

const empty = { name: '', email: '', message: '' }
type Field = keyof typeof empty

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Partial<typeof empty>>({})
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [sending, setSending] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found: Partial<typeof empty> = {}
    if (values.name.trim().length < 2) found.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) found.email = 'Enter a valid email address.'
    if (values.message.trim().length < 10) found.message = 'Write at least 10 characters.'
    setErrors(found); setStatus(null)
    if (Object.keys(found).length) return
    const company = new FormData(e.target as HTMLFormElement).get('company')
    setSending(true)
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, company }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setValues(empty); setStatus({ ok: true, text: 'Message received. Thank you.' })
    } catch (err) {
      setStatus({ ok: false, text: err instanceof Error && err.message ? err.message : 'Your message was not sent. Try again.' })
    } finally { setSending(false) }
  }

  const field = (key: Field, label: string) => {
    const props = { id: key, value: values[key], className: 'field', 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-error` : undefined,
      onChange: (e: { target: { value: string } }) => setValues({ ...values, [key]: e.target.value }) }
    return (
      <div>
        <label htmlFor={key}>{label}</label>
        {key === 'message' ? <textarea rows={5} {...props} /> : <input type={key === 'email' ? 'email' : 'text'} autoComplete={key} {...props} />}
        {errors[key] && <p id={`${key}-error`} className="text-base text-red-300">{errors[key]}</p>}
      </div>
    )
  }
  const links = [
    { label: 'Email', url: profile.email && `mailto:${profile.email}`, Icon: Mail },
    { label: 'GitHub', url: profile.github, Icon: Github },
    { label: 'LinkedIn', url: profile.linkedin, Icon: Linkedin },
  ]
  return (
    <Section id="contact" title="Contact me">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="max-w-md text-mist">Have an internship, a project or a question? I’d be glad to hear from you.</p>
          <ul className="mt-6 space-y-3">
            {links.map(({ label, url, Icon }) => (
              <li key={label}>
                {url ? <a href={url} target="_blank" rel="noreferrer" className="inline-flex gap-3 hover:text-saffron"><Icon />{label}</a>
                  : <span className="inline-flex gap-3 text-mist"><Icon />{label}: coming soon</span>}
              </li>
            ))}
          </ul>
        </div>
        <form noValidate onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-panel p-6">
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {field('name', 'Name')}{field('email', 'Email')}{field('message', 'Message')}
          <button className="btn btn-main disabled:opacity-60" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
          <p role="status" className={status?.ok ? 'text-emerald-300' : 'text-red-300'}>{status?.text}</p>
        </form>
      </div>
    </Section>
  )
}
