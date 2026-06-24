import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import api from '../../services/api'
import { imageUrl, handleImageError } from '../../utils/image'
import PageHero from '../../components/ui/PageHero'
import PageWrapper from '../../components/ui/PageWrapper'

const categories = [
  ['all', 'All Services'],
  ['mother-care', 'Mother Care'],
  ['baby-care', 'Baby Care'],
  ['nursing-care', 'Nursing Staff'],
  ['doctor-consultation', 'Doctor'],
  ['lab-test', 'Lab Tests'],
  ['elder-care', 'Elder Care'],
  ['physiotherapy', 'Physiotherapy'],
]

export default function Services() {
  const root = useRef(null)
  const [params, setParams] = useSearchParams()
  const active = params.get('category') || 'all'
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get(`/services?isActive=true&limit=100${active !== 'all' ? `&type=${active}` : ''}`)
      .then((res) => setServices(res.data.data || []))
      .finally(() => setLoading(false))
  }, [active])

  const title = useMemo(() => categories.find(([value]) => value === active)?.[1] || 'Medical Services', [active])

  useGSAP(() => {
    gsap.from('.service-filter', { y: 24, opacity: 0, stagger: .05, duration: .5, ease: 'power2.out' })
    if (!loading) gsap.from('.service-result', { y: 65, opacity: 0, stagger: .08, duration: .75, ease: 'power3.out' })
  }, { scope: root, dependencies: [active, loading, services.length] })

  return (
    <PageWrapper>
      <div ref={root}>
        <PageHero title={title} subtitle="BookMyCareMate healthcare" breadcrumb="Services" bg="/uploads/careforever-care-team.png" />
        <section className="bg-[#f5faf9] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap gap-2">
              {categories.map(([value, label]) => (
                <button key={value} onClick={() => setParams(value === 'all' ? {} : { category: value })}
                  className={`service-filter rounded-full px-5 py-2.5 text-sm font-bold transition ${active === value ? 'bg-primary text-white shadow-[0_10px_25px_rgba(13,148,136,.2)]' : 'border border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary'}`}>
                  {label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {loading ? [1,2,3,4,5,6].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-[1.75rem] bg-white" />) :
                services.length === 0 ? <p className="col-span-full py-16 text-center text-slate-500">No services added yet. Add them from the BookMyCareMate admin panel.</p> :
                services.map((service) => (
                  <Link key={service._id} to={`/services/${service._id}`} className="service-result group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_55px_rgba(15,23,42,.07)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(13,148,136,.14)]">
                    <div className="h-56 overflow-hidden"><img src={imageUrl(service.image)} onError={handleImageError} alt={service.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wide text-primary">{service.type?.replace(/-/g, ' ')}</p>
                      <h2 className="mt-2 text-xl font-bold text-slate-900">{service.title}</h2>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">{service.description}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs font-semibold text-slate-500">{service.duration}</span>
                        <span className="font-bold text-primary">From ₹{Number(service.price || 0).toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
