import { Code2, ExternalLink, Github, Layers, Smartphone, Trophy } from 'lucide-react'
import GithubRepos from './GithubRepos'
import Tilt from './Tilt'
import Section from './Section'
import { experience, projects, skills } from '../data/portfolio'

const facts = [
  { value: `${skills.length}`, label: 'Core technologies', Icon: Code2 },
  { value: 'React', label: 'With TypeScript', Icon: Layers },
  { value: 'Responsive', label: 'Mobile to desktop', Icon: Smartphone },
  { value: 'Open', label: 'To internships', Icon: Trophy },
]

export function About() {
  return (
    <Section id="about" title="I’m passionate about creating digital solutions">
      <div className="grid gap-10 md:grid-cols-2">
        <p className="text-mist">I’m a developer who enjoys turning ideas into websites people can use. I focus on clean code and layouts that work on every screen, and my goal is to grow into a strong full-stack developer.</p>
        <ul className="grid grid-cols-2 gap-6">
          {facts.map(({ value, label, Icon }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="rounded-xl bg-saffron/20 p-3 text-lapis"><Icon size={22} /></span>
              <span><strong className="block font-display text-lg">{value}</strong><span className="text-sm text-mist">{label}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technologies I work with">
      <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(([name, use]) => (
          <li key={name}>
            <h3 className="font-semibold">{name}</h3>
            <p className="text-sm text-mist">{use}</p>
            <div className="mt-2 h-1 rounded bg-gradient-to-r from-[#4f6bff] to-[#9b5cff]" />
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
      <GithubRepos />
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
