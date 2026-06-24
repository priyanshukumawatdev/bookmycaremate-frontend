'use client'

import { useState } from 'react'
import Link from 'next/link'
import { assetUrl } from '@/lib/site'
import ServiceMenu from '@/components/next/ServiceMenu'

const links = [['Home','/'],['Mother & Baby','/services?category=mother-care'],['Nursing','/services?category=nursing-care'],['Blogs','/blogs'],['About','/about'],['Contact','/contact']]

export default function Header({ settings, services = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return <header className="theme-header sticky top-0 z-50 border-b border-slate-100 shadow-[0_8px_35px_rgba(15,23,42,.05)] backdrop-blur-xl">
    <div className="theme-footer hidden text-white md:block">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-[11px]">
        <span className="truncate pr-4 text-white/70">{settings.tagline}</span>
        <span className="flex shrink-0 gap-5"><a href={`mailto:${settings.email}`}>{settings.email}</a><a className="font-bold text-white" href={`tel:${settings.phone}`}>{settings.phone}</a></span>
      </div>
    </div>

    <div className="mx-auto flex h-[104px] max-w-7xl items-center justify-between px-3 sm:h-[112px] sm:px-5 lg:px-8">
      <Link href="/" className="flex h-[96px] w-[238px] shrink-0 items-center overflow-hidden min-[380px]:w-[265px] sm:h-[104px] sm:w-[325px] lg:w-[360px]">
        <img src={assetUrl(settings.logoUrl)} alt={`${settings.businessName || 'BookMyCareMate'} home healthcare`} className="h-full w-full origin-center scale-[1.68] object-contain min-[380px]:scale-[1.62] sm:scale-[1.56] lg:scale-[1.5]" />
      </Link>

      <nav className="hidden items-center gap-5 lg:flex">
        {links.slice(0,1).map(([label,href]) => <Link key={label} href={href} className="text-[13px] font-bold text-slate-600 transition hover:text-primary">{label}</Link>)}
        <ServiceMenu services={services} />
        {links.slice(1).map(([label,href]) => <Link key={label} href={href} className="text-[13px] font-bold text-slate-600 transition hover:text-primary">{label}</Link>)}
      </nav>

      <Link href="/booking" className="hidden rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(13,148,136,.22)] lg:block">Book Care</Link>
      <button type="button" onClick={() => setMobileOpen((current) => !current)} aria-expanded={mobileOpen} aria-label="Toggle navigation" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-primary lg:hidden">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {mobileOpen ? <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
        </svg>
      </button>
    </div>

    {mobileOpen && <div className="max-h-[calc(100vh-104px)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 shadow-xl lg:hidden">
      <Link href="/" onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-700">Home</Link>
      <div className="mt-1 rounded-2xl bg-teal-50/70 p-3">
        <div className="flex items-center justify-between px-1 pb-2">
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-primary">Medical Services</p>
          <Link href="/services" onClick={() => setMobileOpen(false)} className="text-xs font-bold text-primary">View all →</Link>
        </div>
        <div className="grid gap-1 sm:grid-cols-2">
          {services.map((service) => <Link key={service._id} href={`/services/${service._id}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm">
            <img src={assetUrl(service.image)} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
            <span className="min-w-0 truncate text-sm font-bold text-slate-700">{service.title}</span>
          </Link>)}
        </div>
      </div>
      {links.slice(1).map(([label,href]) => <Link key={label} href={href} onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-700">{label}</Link>)}
      <Link href="/booking" onClick={() => setMobileOpen(false)} className="mt-3 block rounded-xl bg-primary px-5 py-3.5 text-center text-sm font-bold text-white">Book Care Now</Link>
    </div>}
  </header>
}
