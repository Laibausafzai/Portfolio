import type { CSSProperties, PointerEvent } from 'react'
import { profile } from '../data/portfolio'

const layers = [
  { name: 'Node.js', code: "app.get('/api/projects')", color: '#ff8a65' },
  { name: 'TypeScript', code: 'interface Project { title: string }', color: '#8aa6ff' },
  { name: 'React', code: '<ProjectCard {...project} />', color: '#5eead4' },
]

export default function Hero() {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    e.currentTarget.style.setProperty('--spin', `${(e.clientX / window.innerWidth - 0.5) * 30}deg`)
  }
  return (
    <section id="home" onPointerMove={move} className="floor relative overflow-hidden">
      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-8 px-5 pt-24 pb-12 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xl text-lapis">{profile.title}</p>
          <h1 className="depth text-4xl font-bold leading-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-6 max-w-xl text-xl text-mist">I build responsive web interfaces layer by layer, from clean structure to typed components and server basics.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-main">View projects</a>
            <a href="#contact" className="btn btn-ghost">Contact me</a>
          </div>
        </div>
        <div className="scene" aria-hidden="true">
          <div className="stack">
            {layers.map((l, i) => (
              <div key={l.name} className="layer" style={{ '--i': i, '--c': l.color } as CSSProperties}>
                <strong>{l.name}</strong><code>{l.code}</code>
                <span /><span />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
