import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import MedicalIcon from '../ui/MedicalIcon'

const services = [
  ['mother', 'Mother Care', 'mother-care', 'Postnatal recovery, feeding support, nutrition and everyday assistance.'],
  ['baby', 'Baby Care', 'baby-care', 'Safe newborn routines and attentive infant care by trained attendants.'],
  ['nurse', 'Nursing Care', 'nursing-care', 'Skilled nursing for medication, wound care and recovery monitoring.'],
  ['doctor', 'Doctor Visit', 'doctor-consultation', 'Home and online consultations with qualified medical professionals.'],
  ['lab', 'Lab Tests', 'lab-test', 'Hygienic sample collection from home with convenient coordination.'],
  ['elder', 'Elder Care', 'elder-care', 'Respectful companionship, mobility help and daily senior assistance.'],
]

export default function TourDestinations() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.services-heading > *', { scrollTrigger: { trigger: '.services-heading', start: 'top 82%' }, y: 40, opacity: 0, stagger: .12, duration: .75, ease: 'power3.out' })
    gsap.from('.service-choice', { scrollTrigger: { trigger: '.service-grid', start: 'top 78%' }, y: 70, opacity: 0, rotateX: 8, stagger: .09, duration: .85, ease: 'power3.out' })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute left-0 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-teal-50 blur-2xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="services-heading mx-auto max-w-3xl text-center">
          <p className="section-kicker">Care for every stage of life</p>
          <h2 className="section-title mt-4">One trusted team. All the care your family needs.</h2>
          <p className="section-copy mx-auto mt-5 max-w-2xl">Choose a service and tell us what you need. Our coordinator helps match the right professional, schedule, and care plan.</p>
        </div>
        <div className="service-grid mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([icon, title, type, text], index) => (
            <Link key={type} to={`/services?category=${type}`} className="service-choice group relative overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,.06)] transition duration-500 hover:-translate-y-2 hover:border-teal-100 hover:shadow-[0_24px_70px_rgba(13,148,136,.14)]">
              <span className="absolute right-6 top-5 text-5xl font-black text-slate-50 transition group-hover:text-teal-50">0{index + 1}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-100 text-primary transition duration-500 group-hover:scale-110 group-hover:rotate-3"><MedicalIcon name={icon} className="h-7 w-7" /></span>
              <h3 className="relative mt-6 text-xl font-bold text-slate-900">{title}</h3>
              <p className="relative mt-3 text-sm leading-6 text-slate-500">{text}</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary">View care options <span className="transition group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
