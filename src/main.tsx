import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Projects, Skills, Timeline } from './components/Content'
import Contact from './components/Contact'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Navbar />
    <main><Hero /><About /><Skills /><Projects /><Timeline /><Contact /></main>
    <footer className="border-t border-line py-8 text-center text-base text-mist">© {new Date().getFullYear()} Khyber Yousafzai</footer>
  </StrictMode>,
)
