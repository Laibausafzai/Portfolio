import { ExternalLink, Github } from 'lucide-react'
import Tilt from './Tilt'
import Section from './Section'
import { experience, projects, skills } from '../data/portfolio'

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-8 text-mist md:grid-cols-2">
        <p className="text-2xl leading-relaxed text-snow">I’m a developer who enjoys turning an idea into something people can open, use and understand.</p>
        <div className="space-y-4">
          <p>My journey starts with the foundations of the web and continues into component-based development, typed code and server-side JavaScript.</p>
          <p>I care about readable code, layouts that work on any screen, and interfaces that are easy to use.</p>
          <p>My goal is to join a team where I can contribute, learn from experienced developers and grow into a well-rounded full-stack developer.</p>
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <p className="mb-6 text-mist">Hover or tap a card to turn it over.</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(([name, use]) => (
          <li key={name}>
            <button type="button" className="flip" onClick={e => e.currentTarget.classList.toggle('on')}>
              <span className="flip-inner">
                <span className="face font-display text-xl font-bold">{name}</span>
                <span className="face back">{use}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map(p => (
          <Tilt key={p.title} className="rounded-2xl">
          <article className="flex h-full flex-col rounded-2xl border border-line bg-panel [transform-style:preserve-3d]">
            {p.image
              ? <img src={p.image} alt={`${p.title} preview`} className="pop aspect-video rounded-t-2xl object-cover" />
              : <div aria-hidden="true" className="aspect-video rounded-t-2xl px-6 pt-6 [transform-style:preserve-3d]" style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}>
                  <div className="pop h-full space-y-3 rounded-t-lg bg-ink/80 p-4">
                    <div className="h-3 w-1/2 rounded bg-snow/70" /><div className="h-2 w-4/5 rounded bg-mist/30" /><div className="h-2 w-3/5 rounded bg-mist/30" /><div className="h-6 w-20 rounded-full bg-saffron/80" />
                  </div>
                </div>}
            <div className="pop flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-2 flex-1 text-mist">{p.description}</p>
              <p className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="rounded-md bg-ink px-2 py-1 text-sm text-lapis">{t}</span>)}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-base">
                {p.live && <a className="btn btn-main" href={p.live} {...(p.live.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><ExternalLink size={16} />Live demo</a>}
                {p.github && <a className="btn btn-ghost" href={p.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>}
                {!p.live && !p.github && <span className="text-mist">Links coming soon</span>}
              </div>
            </div>
          </article>
          </Tilt>
        ))}
      </div>
    </Section>
  )
}

export function Timeline() {
  return (
    <Section id="experience" title="Experience and learning">
      <ol className="ml-2 border-l border-line">
        {experience.map(e => (
          <li key={e.role} className="relative pb-6 pl-8 last:pb-0">
            <span className="absolute top-2 -left-[7px] size-3 rounded-full bg-saffron" />
            <Tilt className="max-w-2xl rounded-xl border border-line bg-panel p-6">
            <p className="text-base text-saffron">{e.period}</p>
            <h3 className="text-xl font-bold">{e.role}</h3>
            <p className="text-lapis">{e.place}</p>
            <p className="text-mist">{e.detail}</p>
            </Tilt>
          </li>
        ))}
      </ol>
    </Section>
  )
}
