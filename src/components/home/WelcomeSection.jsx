import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { imageUrl } from '../../utils/image'
import MedicalIcon from '../ui/MedicalIcon'

export default function WelcomeSection() {
  const root = useRef(null)
  const settings = useSelector((state) => state.settings.data)

  useGSAP(() => {
    gsap.from('.about-photo', { scrollTrigger: { trigger: root.current, start: 'top 76%' }, x: -90, opacity: 0, scale: .94, duration: 1, ease: 'power3.out' })
    gsap.from('.about-content > *', { scrollTrigger: { trigger: root.current, start: 'top 76%' }, x: 70, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out' })
    gsap.from('.about-stat', { scrollTrigger: { trigger: '.about-stats', start: 'top 86%' }, y: 28, opacity: 0, stagger: .12, duration: .65 })
    gsap.to('.about-badge', { y: -10, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden bg-[#0c2f3c] py-20 text-white lg:py-28">
      <div className="absolute inset-0 opacity-[.08]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.02fr_.98fr] lg:px-8">
        <div className="about-photo relative">
          <div className="overflow-hidden rounded-[2.25rem] border border-white/10 shadow-2xl">
            <img src={imageUrl(settings.aboutImage || '/uploads/careforever-care-team.png')} alt="BookMyCareMate healthcare team" className="h-[500px] w-full object-cover" />
          </div>
          <div className="about-badge absolute -bottom-6 right-4 max-w-[220px] rounded-2xl border border-white/20 bg-white p-5 text-slate-900 shadow-2xl sm:right-8">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-primary"><MedicalIcon name="shield" /></span><div><p className="font-bold">Trusted care team</p><p className="text-xs text-slate-500">Professional. Human. Responsive.</p></div></div>
          </div>
        </div>
        <div className="about-content">
          <p className="section-kicker !text-teal-300">Why families choose BookMyCareMate</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{settings.aboutSubtitle || 'Professional care, delivered with genuine compassion.'}</h2>
          <p className="mt-6 text-base leading-8 text-white/70">{settings.aboutDescription}</p>
          <div className="mt-7 space-y-4">
            {[
              ['shield', 'Carefully coordinated professionals'],
              ['home', 'Personalized support in familiar surroundings'],
              ['phone', 'A care coordinator who stays in touch'],
            ].map(([icon, text]) => <div key={text} className="flex items-center gap-3 text-sm font-semibold text-white/90"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-teal-300"><MedicalIcon name={icon} className="h-4 w-4" /></span>{text}</div>)}
          </div>
          <div className="about-stats mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {(settings.stats || []).slice(0, 4).map((stat) => <div key={stat.label} className="about-stat rounded-2xl border border-white/10 bg-white/[.06] p-4"><p className="text-2xl font-bold text-teal-300">{stat.value}</p><p className="mt-1 text-[11px] leading-4 text-white/55">{stat.label}</p></div>)}
          </div>
          <Link to="/about" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0c2f3c] transition hover:-translate-y-1">Meet BookMyCareMate <span>→</span></Link>
        </div>
      </div>
    </section>
  )
}
