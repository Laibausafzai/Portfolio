import nodemailer from 'nodemailer'
import { MongoClient } from 'mongodb'
import type { Req, Res } from './_types.js'

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  const b = (req.body ?? {}) as Record<string, unknown>
  const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const name = text(b.name, 80).replace(/[\r\n]/g, ' '), email = text(b.email, 120), message = text(b.message, 3000)
  if (text(b.company, 100)) return res.status(400).json({ error: 'Message rejected.' }) // spam trap
  if (name.length < 2 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || message.length < 10)
    return res.status(400).json({ error: 'Check your name, email and message.' })

  const { SMTP_USER, SMTP_PASS, MONGODB_URI } = process.env
  const jobs: Promise<unknown>[] = []
  if (SMTP_USER && SMTP_PASS)
    jobs.push(nodemailer.createTransport({ service: 'gmail', auth: { user: SMTP_USER, pass: SMTP_PASS } })
      .sendMail({ from: SMTP_USER, to: SMTP_USER, replyTo: email, subject: `Portfolio: ${name}`, text: `${message}\n\nFrom: ${name} <${email}>` }))
  if (MONGODB_URI)
    jobs.push((async () => {
      const db = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
      try { await db.db('portfolio').collection('messages').insertOne({ name, email, message, createdAt: new Date() }) }
      finally { await db.close() }
    })())
  if (!jobs.length) return res.status(503).json({ error: 'The contact form is not configured yet.' })

  const results = await Promise.allSettled(jobs)
  results.forEach(r => r.status === 'rejected' && console.error(r.reason))
  if (results.every(r => r.status === 'rejected')) return res.status(502).json({ error: 'Your message was not sent. Try again later.' })
  return res.status(200).json({ ok: true })
}
