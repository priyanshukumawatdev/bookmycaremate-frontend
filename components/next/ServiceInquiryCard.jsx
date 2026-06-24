'use client'

import { useMemo } from 'react'

function WhatsAppIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.84 9.84 0 0 0-8.47 14.84L2 22l5.3-1.52A9.96 9.96 0 1 0 12.04 2Zm0 17.95a8.03 8.03 0 0 1-4.1-1.12l-.3-.18-3.14.9.92-3.06-.2-.31a7.93 7.93 0 1 1 6.82 3.77Zm4.4-5.94c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19a7.25 7.25 0 0 1-1.34-1.66c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
}

export default function ServiceInquiryCard({ service, settings }) {
  const whatsapp = String(settings.whatsapp || '').replace(/\D/g, '')
  const message = useMemo(() => [
    `Hello ${settings.businessName || 'BookMyCareMate'}!`,
    '',
    'I want to inquire about this healthcare service:',
    '',
    `*Service:* ${service.title}`,
    `*Category:* ${service.type?.replace(/-/g, ' ') || 'Healthcare service'}`,
    `*Duration:* ${service.duration || 'Flexible'}`,
    `*Service Mode:* ${service.serviceMode || 'Home care'}`,
    `*Starting Price:* ₹${Number(service.price || 0).toLocaleString('en-IN')}`,
    `*Per Day Price:* ${service.perDayPrice ? `₹${Number(service.perDayPrice).toLocaleString('en-IN')}` : 'Ask for details'}`,
    `*Monthly Price:* ${service.monthlyPrice ? `₹${Number(service.monthlyPrice).toLocaleString('en-IN')}` : 'Ask for details'}`,
    `*Availability:* ${service.available24x7 ? '24/7 available' : service.visitType || 'Subject to availability'}`,
    '',
    `*Service Details:* ${service.description || ''}`,
    '',
    `*Page:* ${typeof window !== 'undefined' ? window.location.href : ''}`,
    '',
    'Please contact me and confirm availability.',
  ].join('\n'), [service, settings.businessName])

  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`

  return <><div className="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4">
    <p className="text-xs font-bold uppercase tracking-wider text-green-700">WhatsApp service inquiry</p>
    <div className="mt-3 rounded-xl bg-white p-3 text-xs leading-5 text-slate-600 shadow-sm">
      <p className="font-bold text-slate-900">{service.title}</p>
      <p>{service.duration} · ₹{Number(service.price || 0).toLocaleString('en-IN')}</p>
      <p className="mt-1 capitalize">{service.type?.replace(/-/g, ' ')}</p>
    </div>
    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-center text-sm font-bold text-white shadow-[0_10px_24px_rgba(37,211,102,.24)] transition hover:bg-[#1ebe5d]">
      <WhatsAppIcon />
      {settings.whatsappInquiryText || 'Ask about this service on WhatsApp'}
    </a>
    <p className="mt-2 text-[11px] leading-4 text-green-800/70">The message includes this service’s name, category, duration, price, availability, description, and page link.</p>
  </div>
    <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Inquire about ${service.title} on WhatsApp`} className="fixed bottom-4 right-4 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_35px_rgba(37,211,102,.38)] transition hover:-translate-y-1 hover:bg-[#1ebe5d] sm:bottom-6 sm:right-6">
      <WhatsAppIcon />
    </a>
  </>
}
