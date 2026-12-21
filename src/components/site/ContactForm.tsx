'use client'

import { useEffect, useState } from 'react'
import { Button } from '@components/ui/button'
import { Input } from '@components/ui/input'
import { FACTS } from '@config/facts'
import styles from './Contact.module.scss'

const YOU_ARE = ['Solo doctor', 'Clinic', 'Hospital or group', 'Patient', 'Partner or other']
const SYSTEMS = ['Allopathy', 'Ayurveda', 'Both', 'Other']

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    mobile: '',
    youAre: '',
    system: '',
    message: '',
  })

  // /contact?type=trial comes from every "Start free trial" button.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get('type')
    if (type === 'trial') {
      setForm(f => ({ ...f, message: f.message || 'I would like to start the 14-day free trial.' }))
    }
  }, [])

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const mobile = form.mobile ? `+91 ${form.mobile}` : ''

    if (FACTS.contactFormEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(FACTS.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, mobile }),
        })
        setStatus(res.ok ? 'sent' : 'error')
      } catch {
        setStatus('error')
      }
      return
    }

    // No form endpoint yet: open the visitor's email app with the message ready.
    const body = [
      `Name: ${form.name}`,
      `Clinic or organisation: ${form.organisation}`,
      `Email: ${form.email}`,
      mobile && `Mobile (WhatsApp): ${mobile}`,
      `You are: ${form.youAre}`,
      form.system && `System of medicine: ${form.system}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean).join('\n')
    const subject = `Saple: ${form.youAre} — ${form.organisation}`
    window.location.href = `mailto:${FACTS.email ?? ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }

  if (status === 'sent') {
    return (
      <div className={styles.done} role="status">
        <h2>Thank you.</h2>
        <p>We have your message and will reply within one working day.</p>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="cf-name">Your name</label>
        <Input id="cf-name" name="name" required autoComplete="name" value={form.name} onChange={set} />
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-org">Clinic or organisation</label>
        <Input id="cf-org" name="organisation" required placeholder="Sunrise Family Clinic, Mysuru" autoComplete="organization" value={form.organisation} onChange={set} />
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-email">Email</label>
        <Input id="cf-email" type="email" name="email" required autoComplete="email" value={form.email} onChange={set} />
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-mobile">Mobile (WhatsApp) <span className={styles.optional}>optional</span></label>
        <div className={styles.phone}>
          <span className={styles.prefix}>+91</span>
          <Input id="cf-mobile" type="tel" name="mobile" inputMode="numeric" autoComplete="tel-national" value={form.mobile} onChange={set} />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-you">You are</label>
        <select id="cf-you" name="youAre" required className={styles.select} value={form.youAre} onChange={set}>
          <option value="" disabled>Choose one</option>
          {YOU_ARE.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-system">System of medicine <span className={styles.optional}>optional</span></label>
        <select id="cf-system" name="system" className={styles.select} value={form.system} onChange={set}>
          <option value="">Choose one</option>
          {SYSTEMS.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-message">What would you like to see? <span className={styles.optional}>optional</span></label>
        <textarea id="cf-message" name="message" rows={4} className={styles.textarea} value={form.message} onChange={set} />
      </div>

      <Button type="submit" size="lg" disabled={status === 'sending'} className="rounded-full bg-[#3719CA] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#4A2EE0]">
        {status === 'sending' ? 'Sending…' : 'Send'}
      </Button>

      <p className={styles.small}>We use these details only to reply to you.</p>

      {status === 'mailto' && (
        <p className={styles.notice} role="status">
          Your email app should open with your message ready to send.
          {FACTS.email && <> If it doesn&apos;t, write to us at <a href={`mailto:${FACTS.email}`}>{FACTS.email}</a>.</>}
        </p>
      )}
      {status === 'error' && (
        <p className={styles.notice} role="alert">
          Something went wrong and your message was not sent.
          {FACTS.email && <> Please write to us at <a href={`mailto:${FACTS.email}`}>{FACTS.email}</a>.</>}
        </p>
      )}
    </form>
  )
}
