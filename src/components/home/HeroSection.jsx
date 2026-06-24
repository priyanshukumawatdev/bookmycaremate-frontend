import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import api from '../../services/api'
import { imageUrl } from '../../utils/image'
import MedicalIcon from '../ui/MedicalIcon'

export default function HeroSection() {
  const root = useRef(null)
  const settings = useSelector((state) => state.settings.data)
  const [services, setServices] = useState([])
  const background = settings.heroBg || '/uploads/careforever-hero-home-care.png'

  useEffect(() => {
    api.get('/services?isFeature=true&isActive=true&limit=4')
      .then((response) => setServices(response.data.data || []))
      .catch(() => setServices([]))
  }, [])

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-kicker', { y: 22, opacity: 0, duration: .65 })
      .from('.hero-heading', { y: 65, opacity: 0, duration: .9 }, '-=.3')
      .from('.hero-copy', { y: 28, opacity: 0, duration: .65 }, '-=.45')
      .from('.hero-action', { y: 22, opacity: 0, stagger: .1, duration: .55 }, '-=.35')
      .from('.hero-proof', { y: 25, opacity: 0, stagger: .08, duration: .5 }, '-=.25')
      .from('.hero-visual', { x: 90, opacity: 0, scale: .94, duration: 1 }, '-=.95')
      .from('.hero-float', { y: 35, opacity: 0, stagger: .12, duration: .65 }, '-=.45')
    gsap.to('.hero-photo', { scale: 1.055, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.hero-pulse', { scale: 1.22, opacity: 0, duration: 1.8, repeat: -1, ease: 'power1.out' })
    gsap.to('.hero-float-a', { y: -10, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.hero-float-b', { y: 9, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden bg-[#f3fbfa]">
      <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="absolute inset-0 opacity-[.35]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(13 148 136 / .14) 1px, transparent 0)', backgroundSize: '30px 30px', maskImage: 'linear-gradient(to right, black, transparent 75%)' }} />

      <div className="relative mx-auto grid min-h-[770px] max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[.94fr_1.06fr] lg:px-8 lg:py-20">
        <div className="relative z-10">
          <div className="hero-kicker inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.18em] text-primary shadow-sm">
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white">
              <span className="hero-pulse absolute inset-0 rounded-full bg-primary/40" />
              <MedicalIcon name="shield" className="relative h-4 w-4" />
            </span>
            {settings.heroSubtitle || 'Trusted care at home'}
          </div>
          <h1 className="hero-heading mt-7 text-[2.85rem] font-bold leading-[1.04] tracking-[-.05em] text-slate-900 sm:text-6xl lg:text-[4.5rem]">
            {settings.heroTitle || 'Healthcare that feels like family.'}
          </h1>
          <p className="hero-copy mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            {settings.heroDescription}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/booking" className="hero-action group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-[0_16px_38px_rgba(13,148,136,.25)] transition hover:-translate-y-1 hover:bg-primary-dark">
              Request Care <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a href={`tel:${settings.phone}`} className="hero-action inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-primary hover:text-primary">
              <MedicalIcon name="phone" className="h-4 w-4" /> Talk to a Coordinator
            </a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {[
              ['shield', 'Verified care team'],
              ['clock', '24/7 coordination'],
              ['home', 'Comfort at home'],
            ].map(([icon, text]) => <div key={text} className="hero-proof flex items-center gap-2 text-xs font-bold text-slate-600"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary shadow-sm"><MedicalIcon name={icon} className="h-4 w-4" /></span>{text}</div>)}
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[630px] lg:ml-auto">
          <div className="relative overflow-hidden rounded-[3rem] border-[10px] border-white bg-white shadow-[0_35px_100px_rgba(15,65,72,.2)]">
            <img src={imageUrl(background)} alt="Compassionate BookMyCareMate home healthcare" className="hero-photo h-[520px] w-full object-cover object-center sm:h-[620px]" />
            <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#0c2f3c]/75 to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white">
              <div><p className="text-[11px] font-bold uppercase tracking-[.18em] text-teal-200">Care at your doorstep</p><p className="mt-2 max-w-xs text-xl font-bold">Professional support in the comfort of home.</p></div>
              <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur sm:flex"><MedicalIcon name="home" className="h-7 w-7" /></span>
            </div>
          </div>

          <div className="hero-float hero-float-a absolute -left-5 top-12 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_18px_50px_rgba(15,23,42,.14)] backdrop-blur sm:-left-16">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-primary"><MedicalIcon name="nurse" className="h-6 w-6" /></span><div><p className="text-xs font-bold text-slate-900">Qualified professionals</p><p className="mt-1 text-[10px] text-slate-500">Matched to patient needs</p></div></div>
          </div>
          <div className="hero-float hero-float-b absolute -bottom-5 right-1 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_18px_50px_rgba(15,23,42,.14)] backdrop-blur sm:-right-8 sm:bottom-12">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><MedicalIcon name="clock" className="h-6 w-6" /></span><div><p className="text-xs font-bold text-slate-900">Fast care coordination</p><p className="mt-1 text-[10px] text-slate-500">Call, WhatsApp, or book online</p></div></div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-5 max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_18px_55px_rgba(15,23,42,.07)] sm:grid-cols-2 lg:grid-cols-4">
          {(services.length ? services : [
            { _id: 'mother', title: 'Mother & Baby Care', type: 'mother-care' },
            { _id: 'nursing', title: 'Home Nursing', type: 'nursing-care' },
            { _id: 'doctor', title: 'Doctor Visit', type: 'doctor-consultation' },
            { _id: 'lab', title: 'Home Lab Tests', type: 'lab-test' },
          ]).slice(0, 4).map((service, index) => (
            <Link key={service._id} to={service._id.length > 10 ? `/services/${service._id}` : `/services?category=${service.type}`} className="group flex items-center justify-between border-b border-slate-100 px-5 py-4 transition hover:bg-teal-50 sm:border-r lg:border-b-0">
              <div><p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">0{index + 1}</p><p className="mt-1 text-sm font-bold text-slate-800 group-hover:text-primary">{service.title}</p></div><span className="text-primary transition group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
