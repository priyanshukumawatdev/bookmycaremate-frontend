import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { imageUrl } from '../../utils/image'
import MedicalIcon from '../ui/MedicalIcon'
import api from '../../services/api'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Mother & Baby', to: '/services?category=mother-care' },
  { label: 'Nursing', to: '/services?category=nursing-care' },
  { label: 'Lab Tests', to: '/services?category=lab-test' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const root = useRef(null)
  const serviceCloseTimer = useRef(null)
  const [open, setOpen] = useState(false)
  const [serviceOpen, setServiceOpen] = useState(false)
  const [services, setServices] = useState([])
  const settings = useSelector((state) => state.settings.data)
  const logo = settings.logoUrl || '/images/logo/careforever-brand-logo.png'

  useEffect(() => {
    api.get('/services?isActive=true&limit=100')
      .then((response) => setServices(response.data.data || []))
      .catch(() => setServices([]))
    return () => clearTimeout(serviceCloseTimer.current)
  }, [])

  const showServices = () => {
    clearTimeout(serviceCloseTimer.current)
    setServiceOpen(true)
  }
  const hideServices = () => {
    clearTimeout(serviceCloseTimer.current)
    serviceCloseTimer.current = setTimeout(() => setServiceOpen(false), 180)
  }

  useGSAP(() => {
    gsap.from('.nav-shell', { y: -80, opacity: 0, duration: .8, ease: 'power3.out' })
    gsap.from('.desktop-link', { y: -15, opacity: 0, stagger: .06, duration: .45, delay: .35 })
  }, { scope: root })

  return (
    <header ref={root} className="sticky top-0 z-50">
      <div className="hidden bg-[#0c2f3c] text-white md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-[11px]">
          <p className="flex items-center gap-2 text-white/70"><MedicalIcon name="clock" className="h-3.5 w-3.5 text-teal-300" /> Care coordination available every day</p>
          <div className="flex items-center gap-5"><a href={`mailto:${settings.email}`} className="text-white/70 hover:text-white">{settings.email}</a><a href={`tel:${settings.phone}`} className="font-bold text-teal-300">{settings.phone}</a></div>
        </div>
      </div>
      <div className="nav-shell border-b border-slate-100 bg-white/95 shadow-[0_8px_35px_rgba(15,23,42,.05)] backdrop-blur-xl">
        <div className="mx-auto flex h-[108px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex h-[92px] w-[270px] shrink-0 items-center overflow-hidden sm:w-[330px]">
            <img src={imageUrl(logo)} alt={settings.businessName || 'BookMyCareMate'} className="h-full w-full origin-center scale-[1.42] object-contain" />
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {links.slice(0, 1).map((link) => <NavLink key={link.label} to={link.to} className={({ isActive }) => `desktop-link relative py-7 text-[13px] font-bold transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>{link.label}</NavLink>)}
            <div className="relative flex h-[108px] items-center" onMouseEnter={showServices} onMouseLeave={hideServices} onFocus={showServices} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) hideServices() }}>
              <NavLink to="/services" className="desktop-link text-[13px] font-bold text-slate-600 hover:text-primary">Services</NavLink>
              <button type="button" onClick={() => setServiceOpen((current) => !current)} aria-expanded={serviceOpen} className="ml-1 h-7 w-7 rounded-full text-slate-500 hover:bg-teal-50 hover:text-primary"><span className={`inline-block transition ${serviceOpen ? 'rotate-180' : ''}`}>⌄</span></button>
              <div className={`absolute left-1/2 top-[92px] z-[80] w-[680px] -translate-x-1/2 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl transition duration-150 ${serviceOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}>
                <div className="mb-3 flex items-center justify-between border-b pb-3"><b className="text-sm text-primary">BookMyCareMate Services</b><Link to="/services" className="text-xs font-bold text-primary">View all →</Link></div>
                <div className="grid grid-cols-2 gap-2">{services.map((service) => <Link key={service._id} to={`/services/${service._id}`} onClick={() => setServiceOpen(false)} className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-teal-50"><img src={imageUrl(service.image)} alt="" className="h-11 w-11 rounded-xl object-cover" /><div className="min-w-0"><p className="truncate text-sm font-bold">{service.title}</p><p className="truncate text-[11px] capitalize text-slate-500">{service.type?.replace(/-/g, ' ')}</p></div></Link>)}</div>
              </div>
            </div>
            {links.slice(1).map((link) => <NavLink key={link.label} to={link.to} className={({ isActive }) => `desktop-link relative py-7 text-[13px] font-bold transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}>{link.label}</NavLink>)}
          </nav>
          <Link to="/booking" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(13,148,136,.22)] transition hover:-translate-y-0.5 hover:bg-primary-dark md:inline-flex"><MedicalIcon name="phone" className="h-4 w-4" /> Book Care</Link>
          <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-700 lg:hidden" aria-label="Toggle menu">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <><path d="m6 6 12 12M18 6 6 18" /></> : <><path d="M4 7h16M4 12h16M4 17h16" /></>}</svg>
          </button>
        </div>
        {open && <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-xl lg:hidden">{links.slice(0,1).map((link) => <NavLink key={link.label} to={link.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-700">{link.label}</NavLink>)}<p className="px-4 pb-2 pt-3 text-xs font-extrabold uppercase tracking-wide text-primary">Services</p>{services.map((service) => <Link key={service._id} to={`/services/${service._id}`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-2 hover:bg-teal-50"><img src={imageUrl(service.image)} alt="" className="h-9 w-9 rounded-lg object-cover" /><span className="text-sm font-bold text-slate-700">{service.title}</span></Link>)}{links.slice(1).map((link) => <NavLink key={link.label} to={link.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-700">{link.label}</NavLink>)}<Link to="/booking" onClick={() => setOpen(false)} className="mt-3 block rounded-xl bg-primary px-5 py-3 text-center text-sm font-bold text-white">Book Care Now</Link></div>}
      </div>
    </header>
  )
}
