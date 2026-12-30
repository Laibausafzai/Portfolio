import type { ReactNode } from 'react'
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl border-t border-line px-5 py-20 md:py-28">
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">{title}</h2>
      {children}
    </section>
  )
}
