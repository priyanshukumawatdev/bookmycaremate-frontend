'use client'

import { useState } from 'react'
import { site } from '@/lib/site'

function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.84 9.84 0 0 0-8.47 14.84L2 22l5.3-1.52A9.96 9.96 0 1 0 12.04 2Zm0 17.95a8.03 8.03 0 0 1-4.1-1.12l-.3-.18-3.14.9.92-3.06-.2-.31a7.93 7.93 0 1 1 6.82 3.77Zm4.4-5.94c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19a7.25 7.25 0 0 1-1.34-1.66c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
  </svg>
}

export default function ContactInquiryForm({ settings }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)
  const whatsapp = String(settings.whatsapp || site.whatsapp).replace(/\D/g, '')

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event) => {
    event.preventDefault()
    setSending(true)
    try {
      await fetch(`${site.api}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          subject: form.service || 'Website healthcare inquiry',
          message: form.message,
        }),
      })
    } finally {
      const text = [
        `Hello ${settings.businessName || 'BookMyCareMate'}!`,
        '',
        'I need help with a healthcare service.',
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Service: ${form.service || 'Please guide me'}`,
        `Requirement: ${form.message || 'Please contact me with details.'}`,
      ].join('\n')
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
      setSending(false)
    }
  }

  return <form onSubmit={submit} className="grid min-w-0 gap-4 rounded-3xl bg-white p-5 shadow-xl sm:p-8">
    <h2 className="text-2xl font-bold">Send a care inquiry</h2>
    <p className="text-sm leading-6 text-slate-500">Submit your details and continue directly on WhatsApp for a faster response.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <input required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" className="min-w-0 rounded-xl border border-slate-200 p-3" />
      <input required value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="Phone number" className="min-w-0 rounded-xl border border-slate-200 p-3" />
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="Email address" className="min-w-0 rounded-xl border border-slate-200 p-3" />
      <input value={form.service} onChange={(event) => update('service', event.target.value)} placeholder="Required service" className="min-w-0 rounded-xl border border-slate-200 p-3" />
    </div>
    <textarea required rows="4" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Patient condition, preferred date, and care requirement" className="rounded-xl border border-slate-200 p-3" />
    <button disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 py-4 font-bold text-white transition hover:bg-green-600 disabled:opacity-60">
      <WhatsAppIcon />
      {sending ? 'Preparing inquiry...' : 'Send inquiry on WhatsApp'}
    </button>
  </form>
}
