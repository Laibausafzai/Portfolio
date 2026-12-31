import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
const ids = ['home', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = ids.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140)
      setActive(atEnd ? 'contact' : passed[passed.length - 1] ?? 'home')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="font-display font-bold"><span className="text-lapis">&lt;/&gt;</span> Khyber</a>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 py-2 md:flex md:w-auto md:flex-row md:gap-6 md:py-0`}>
          {ids.map(id => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}
                className={`block py-1 capitalize ${active === id ? 'text-snow underline decoration-saffron decoration-2 underline-offset-8' : 'text-mist hover:text-snow'}`}>{id}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-main hidden text-sm lg:inline-flex">Hire me</a>
      </nav>
    </header>
  )
}
