'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { assetUrl } from '@/lib/site'

export default function ServiceMenu({ services = [] }) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef(null)

  const show = () => {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hide = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(false), 180)
  }

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  return <div
    className="relative flex h-[108px] items-center"
    onMouseEnter={show}
    onMouseLeave={hide}
    onFocus={show}
    onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) hide()
    }}
  >
    <Link href="/services" className="text-[13px] font-bold text-slate-600 transition hover:text-primary">Services</Link>
    <button
      type="button"
      onClick={() => setOpen((current) => !current)}
      aria-label="Show medical services"
      aria-expanded={open}
      aria-controls="services-navigation-menu"
      className="ml-1 flex h-7 w-7 items-center justify-center rounded-full text-slate-500 transition hover:bg-teal-50 hover:text-primary"
    >
      <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} fill="currentColor">
        <path fillRule="evenodd" d="M5.2 7.4a.75.75 0 0 1 1.06 0L10 11.14l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L5.2 8.46a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
      </svg>
    </button>

    <div
      id="services-navigation-menu"
      className={`absolute left-1/2 top-[92px] z-[80] w-[680px] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,.2)] transition-all duration-150 ${
        open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
      }`}
    >
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-primary">BookMyCareMate Services</p>
          <p className="mt-1 text-xs text-slate-500">Select a service to read details and inquire</p>
        </div>
        <Link href="/services" onClick={() => setOpen(false)} className="text-xs font-bold text-primary">View all →</Link>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {services.map((service) => <Link
          key={service._id}
          href={`/services/${service._id}`}
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition hover:border-teal-100 hover:bg-teal-50 focus:border-primary focus:outline-none"
        >
          <img src={assetUrl(service.image)} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-teal-50 object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-800">{service.title}</p>
            <p className="mt-0.5 truncate text-[11px] capitalize text-slate-500">{service.type?.replace(/-/g, ' ')}</p>
          </div>
        </Link>)}
      </div>
      {services.length === 0 && <p className="py-6 text-center text-sm text-slate-500">No active services available.</p>}
    </div>
  </div>
}
