import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import MedicalIcon from '../ui/MedicalIcon'

const steps = [
  ['phone', 'Tell us what you need', 'Share the patient condition, preferred date, location, and type of support.'],
  ['shield', 'We match the right professional', 'Our coordinator checks service suitability and team availability.'],
  ['home', 'Care begins at home', 'Receive dependable support with clear follow-up from BookMyCareMate.'],
]

export default function CareProcess() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.process-title > *', { scrollTrigger: { trigger: '.process-title', start: 'top 84%' }, y: 35, opacity: 0, stagger: .12, duration: .7 })
    gsap.from('.process-step', { scrollTrigger: { trigger: '.process-list', start: 'top 80%' }, y: 60, opacity: 0, stagger: .18, duration: .8, ease: 'back.out(1.15)' })
    gsap.from('.process-line', { scrollTrigger: { trigger: '.process-list', start: 'top 80%' }, scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'power3.out' })
  }, { scope: root })
  return (
    <section ref={root} className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="process-title mx-auto max-w-2xl text-center"><p className="section-kicker">Simple care coordination</p><h2 className="section-title mt-4">From your first call to care at home.</h2></div>
        <div className="process-list relative mt-14 grid gap-6 lg:grid-cols-3">
          <div className="process-line absolute left-[16%] right-[16%] top-12 hidden h-px bg-gradient-to-r from-transparent via-teal-300 to-transparent lg:block" />
          {steps.map(([icon,title,text], index) => <div key={title} className="process-step relative rounded-[1.75rem] border border-slate-100 bg-white p-7 text-center shadow-[0_16px_50px_rgba(15,23,42,.05)]"><span className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-8 border-[#f5faf9] bg-primary text-white shadow-lg"><MedicalIcon name={icon} className="h-9 w-9" /><b className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#0c2f3c] text-xs">{index + 1}</b></span><h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>)}
        </div>
      </div>
    </section>
  )
}
