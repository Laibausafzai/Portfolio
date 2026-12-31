// Edit this file to update the site. Leave a link as '' to hide its button.
export const profile = {
  name: 'Khyber Yousafzai',
  title: 'Developer',
  photo: '',     // e.g. '/photo.png' (put the file in /public)
  cv: '',        // e.g. '/cv.pdf'
  email: '',     // e.g. 'you@example.com'
  github: '',    // full profile URL
  linkedin: '',  // full profile URL
}

export const skills = [
  ['HTML', 'Semantic, accessible page structure'],
  ['CSS', 'Responsive layouts with Flexbox and Grid'],
  ['JavaScript', 'Interactivity, the DOM and async requests'],
  ['React', 'Reusable components and state'],
  ['TypeScript', 'Typed props and safer refactoring'],
  ['Node.js', 'Tooling and server-side basics'],
  ['Git and GitHub', 'Version control and collaboration'],
] as const

export interface Project {
  title: string; description: string; tags: string[]
  live: string; github: string; image?: string; colors: [string, string]
}
// Project ideas to replace with your own work. Put images in /public and set image: '/name.png'
export const projects: Project[] = [
  { title: 'Personal portfolio', description: 'This website: a responsive single page with a validated contact form and data-driven content.', tags: ['React', 'TypeScript', 'Tailwind CSS'], live: '#home', github: '', colors: ['#3b4f9a', '#161e33'] },
  { title: 'Task planner (concept)', description: 'A planned app for adding, filtering and saving daily tasks in the browser.', tags: ['React', 'TypeScript'], live: '', github: '', colors: ['#8a5a2b', '#161e33'] },
  { title: 'Notes API (concept)', description: 'A planned REST service for creating and searching notes, with input validation.', tags: ['Node.js', 'JavaScript'], live: '', github: '', colors: ['#27675f', '#161e33'] },
]

export interface Experience { period: string; role: string; place: string; detail: string }
// Newest first. Add internships or jobs here:
// { period: '2027', role: 'Frontend intern', place: 'Company name', detail: 'What you did.' },
export const experience: Experience[] = [
  { period: 'Now', role: 'Building portfolio projects', place: 'Independent learning', detail: 'Practising React and TypeScript by building complete, deployable interfaces.' },
  { period: 'Next', role: 'Seeking an internship', place: 'Open to opportunities', detail: 'Looking to learn from a team through code review and real product work.' },
  { period: 'Foundation', role: 'Web fundamentals', place: 'Self-directed study', detail: 'Studying HTML, CSS, JavaScript and Git.' },
]
