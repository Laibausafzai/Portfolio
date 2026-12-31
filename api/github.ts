import type { Req, Res } from './_types.js'
interface Repo { name: string; description: string | null; html_url: string; homepage: string | null; language: string | null; fork: boolean }

export default async function handler(_req: Req, res: Res) {
  const user = process.env.GITHUB_USERNAME
  if (!user) return res.status(200).json([])
  try {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=30`, { headers: { 'User-Agent': 'portfolio' } })
    if (!r.ok) throw new Error(`GitHub ${r.status}`)
    const repos = (await r.json()) as Repo[]
    res.setHeader('Cache-Control', 's-maxage=3600')
    return res.status(200).json(repos.filter(x => !x.fork).slice(0, 6))
  } catch (e) {
    console.error(e)
    return res.status(502).json({ error: 'Could not load repositories.' })
  }
}
