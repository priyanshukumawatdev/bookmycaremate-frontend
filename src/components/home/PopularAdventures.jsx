import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import api from '../../services/api'
import { imageUrl, handleImageError } from '../../utils/image'

export default function PopularAdventures() {
  const root = useRef(null)
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/services?isFeature=true&isActive=true&limit=6').then((res) => setServices(res.data.data || [])).finally(() => setLoading(false))
  }, [])

  useGSAP(() => {
    gsap.from('.featured-head > *', { scrollTrigger: { trigger: '.featured-head', start: 'top 84%' }, y: 35, opacity: 0, stagger: .12, duration: .7 })
    gsap.from('.featured-card', { scrollTrigger: { trigger: '.featured-grid', start: 'top 78%' }, y: 85, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out' })
  }, { scope: root, dependencies: [services.length] })

  return (
    <section ref={root} className="bg-[#f5faf9] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="featured-head flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker">Most requested services</p><h2 className="section-title mt-4">Care plans built around real family needs.</h2></div>
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary">Explore all services <span>→</span></Link>
        </div>
        <div className="featured-grid mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? [1,2,3].map((i) => <div key={i} className="h-[430px] animate-pulse rounded-[2rem] bg-white" />) :
            services.map((service) => (
              <Link to={`/services/${service._id}`} key={service._id} className="featured-card group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(15,23,42,.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_26px_70px_rgba(13,148,136,.14)]">
                <div className="relative h-60 overflow-hidden">
                  <img src={imageUrl(service.image)} onError={handleImageError} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur">{service.type?.replace(/-/g, ' ')}</span>
                  {service.available24x7 && <span className="absolute bottom-5 left-5 rounded-full bg-teal-500 px-3 py-1.5 text-[10px] font-bold text-white">24/7 available</span>}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4"><h3 className="text-xl font-bold text-slate-900">{service.title}</h3><span className="shrink-0 text-lg font-black text-primary">₹{Number(service.price || 0).toLocaleString('en-IN')}</span></div>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">{service.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-semibold text-slate-500">{service.duration}</span><span className="text-sm font-bold text-primary">View details →</span></div>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </section>
  )
}
