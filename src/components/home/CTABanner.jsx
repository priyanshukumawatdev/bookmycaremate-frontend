import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import MedicalIcon from '../ui/MedicalIcon'

export default function CTABanner() {
  const root = useRef(null)
  const settings = useSelector((state) => state.settings.data)
  useGSAP(() => {
    gsap.from('.cta-panel', { scrollTrigger: { trigger: root.current, start: 'top 82%' }, y: 70, opacity: 0, scale: .96, duration: .9, ease: 'power3.out' })
    gsap.from('.cta-content > *', { scrollTrigger: { trigger: root.current, start: 'top 82%' }, x: -35, opacity: 0, stagger: .1, duration: .7, delay: .15 })
    gsap.to('.cta-icon', { rotate: 8, scale: 1.06, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }, { scope: root })
  return (
    <section ref={root} className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="cta-panel relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-500 via-primary to-[#0c5663] px-6 py-12 text-white shadow-[0_30px_90px_rgba(13,148,136,.25)] sm:px-10 lg:px-16 lg:py-16">
        <div className="absolute -right-12 -top-16 h-72 w-72 rounded-full border-[45px] border-white/10" />
        <div className="absolute bottom-0 left-[45%] h-48 w-48 translate-y-1/2 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="cta-content max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-teal-100">Need care today?</p><h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Your family deserves support that feels personal.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-white/80">Tell our coordinator what the patient needs. We’ll help you choose the right service and confirm availability.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/booking" className="rounded-full bg-white px-7 py-4 text-center text-sm font-bold text-primary transition hover:-translate-y-1">Request Care Now</Link>{settings.phone && <a href={`tel:${settings.phone}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-7 py-4 text-sm font-bold transition hover:bg-white/10"><MedicalIcon name="phone" className="h-4 w-4" /> Call {settings.phone}</a>}</div></div>
          <div className="cta-icon flex h-32 w-32 shrink-0 items-center justify-center rounded-[2rem] border border-white/25 bg-white/15 text-white backdrop-blur"><MedicalIcon name="home" className="h-16 w-16" /></div>
        </div>
      </div>
    </section>
  )
}
