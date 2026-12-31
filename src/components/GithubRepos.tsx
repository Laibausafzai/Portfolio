import { useEffect, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import Tilt from './Tilt'
interface Repo { name: string; description: string | null; html_url: string; homepage: string | null; language: string | null }

export default function GithubRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    fetch('/api/github').then(r => (r.ok ? r.json() : Promise.reject())).then(setRepos).catch(() => setFailed(true))
  }, [])
  if (failed) return <p className="mt-10 text-mist">GitHub repositories could not be loaded right now.</p>
  if (!repos.length) return null
  return (
    <div className="mt-12">
      <h3 className="mb-5 text-xl font-bold">Latest on GitHub</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map(r => (
          <Tilt key={r.name} className="rounded-xl border border-line bg-panel p-5">
            <h4 className="font-bold break-words text-lapis">{r.name}</h4>
            <p className="my-2 text-base text-mist">{r.description ?? r.language ?? 'Repository'}</p>
            <div className="flex gap-4 text-base">
              <a className="inline-flex items-center gap-1" href={r.html_url} target="_blank" rel="noreferrer"><Github size={16} />Code</a>
              {r.homepage?.startsWith('http') && <a className="inline-flex items-center gap-1" href={r.homepage} target="_blank" rel="noreferrer"><ExternalLink size={16} />Live</a>}
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  )
}
