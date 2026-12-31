# Khyber Yousafzai portfolio
React, TypeScript, Vite, Tailwind CSS. Needs Node 18+.

    npm install
    npm run dev       # local server
    npm run build     # type check and build to dist/
    npm run preview

## Personalise
Edit `src/data/portfolio.ts`: email, social links, projects, experience.

## Backend
`api/contact.ts` emails and/or stores messages; `api/github.ts` lists your repositories.
Copy `.env.example` to `.env.local`, fill it in, and add the same variables in Vercel, then redeploy.

## Deploy
    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

In Vercel, import the repository. Preset: Vite; build: `npm run build`; output: `dist`.
The site is one page with anchor links, so no SPA rewrites are needed.
