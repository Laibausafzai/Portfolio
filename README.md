# Khyber Yousafzai portfolio
React, TypeScript, Vite, Tailwind CSS. Needs Node 18+.

    npm install
    npm run dev       # local server
    npm run build     # type check and build to dist/
    npm run preview

## Personalise
Edit `src/data/portfolio.ts`: email, social links, projects, experience.

## Contact form
Set `VITE_CONTACT_ENDPOINT` (e.g. a Formspree URL) in `.env.local` and in Vercel's environment variables, then redeploy.
Without it, the form opens the visitor's email app if `profile.email` is set; otherwise it says the message was not sent.

## Deploy
    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin <your-repo-url>
    git push -u origin main

In Vercel, import the repository. Preset: Vite; build: `npm run build`; output: `dist`.
The site is one page with anchor links, so no SPA rewrites are needed.
