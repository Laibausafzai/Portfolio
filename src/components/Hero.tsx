import { Download } from 'lucide-react'
import { profile } from '../data/portfolio'

const tech = [['H5', '#e44d26'], ['CSS', '#2965f1'], ['JS', '#d9b90c'], ['TS', '#3178c6'], ['Re', '#1795b8'], ['No', '#3c873a'], ['Git', '#f05032']]

export default function Hero() {
  return (
    <section id="home" className="bg-[radial-gradient(circle_at_80%_30%,#1b1650,transparent_55%)]">
      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-2">
        <div>
          <p className="tag">I’m a web developer</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-6xl">Hi, I’m <span className="text-lapis">{profile.name.split(' ')[0]}</span></h1>
          <p className="font-display mt-2 text-2xl font-semibold sm:text-4xl">I build things for the web.</p>
          <p className="mt-5 max-w-lg text-mist">I create responsive, user-friendly web experiences with modern technologies, and I’m always learning more.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-main">View my work</a>
            {profile.cv
              ? <a href={profile.cv} download className="btn btn-ghost">Download CV <Download size={16} /></a>
              : <span className="btn border border-line text-mist hover:translate-y-0 !cursor-default">CV coming soon</span>}
          </div>
          <p className="mt-10 text-xs uppercase text-mist">Technologies I work with</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {tech.map(([t, color]) => <li key={t} className="grid size-10 place-items-center rounded-lg text-sm font-bold text-white" style={{ background: color }}>{t}</li>)}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-md pb-24">
          <div className="mx-auto aspect-square w-4/5 overflow-hidden rounded-full bg-gradient-to-br from-[#9b5cff] to-[#20175c]">
            {profile.photo
              ? <img src={profile.photo} alt={profile.name} className="size-full object-cover" />
              : <div className="grid size-full place-items-center font-display text-7xl font-bold" aria-hidden="true">KY</div>}
          </div>
          <pre className="absolute right-0 bottom-0 overflow-x-auto rounded-xl border border-line bg-panel/95 p-4 text-xs leading-6 text-mist shadow-2xl">
{`const developer = {
  name: "Khyber",
  skills: ["React", "TypeScript"],
  passion: "Building for the web"
};`}
          </pre>
        </div>
      </div>
    </section>
  )
}
