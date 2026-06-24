import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../services/api'
import { imageUrl, handleImageError } from '../../utils/image'
import { openWhatsApp } from '../../utils/whatsapp'
import PageHero from '../../components/ui/PageHero'
import PageWrapper from '../../components/ui/PageWrapper'

export default function ServiceDetail() {
  const { id } = useParams()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/services/${id}`).then((res) => setService(res.data.data)).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center text-primary">Loading service...</div>
  if (!service) return <div className="min-h-screen flex items-center justify-center">Service not found.</div>

  const inquiry = `Hello BookMyCareMate! I need details for ${service.title}. Preferred service: ${service.duration}. Please contact me.`

  return (
    <PageWrapper>
      <PageHero title={service.title} subtitle="Professional Healthcare Service" breadcrumb="Service Details" bg={imageUrl(service.image)} />
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm overflow-hidden">
            <img src={imageUrl(service.image)} onError={handleImageError} alt={service.title} className="w-full h-72 object-cover" />
            <div className="p-6 sm:p-8">
              <p className="text-primary font-bold capitalize">{service.type?.replace(/-/g, ' ')}</p>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">{service.title}</h1>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line mt-5">{service.description}</p>
              {(service.inclusions || []).length > 0 && <div className="mt-8"><h2 className="text-xl font-bold">What is included</h2><ul className="mt-3 grid sm:grid-cols-2 gap-3">{service.inclusions.map((item) => <li key={item} className="flex gap-2 text-sm text-gray-600"><span className="text-green-500">✓</span>{item}</li>)}</ul></div>}
              {(service.exclusions || []).length > 0 && <div className="mt-8"><h2 className="text-xl font-bold">Important notes</h2><ul className="mt-3 space-y-2">{service.exclusions.map((item) => <li key={item} className="flex gap-2 text-sm text-gray-600"><span className="text-amber-500">•</span>{item}</li>)}</ul></div>}
            </div>
          </div>
          <aside className="bg-white rounded-3xl shadow-sm p-6 h-fit lg:sticky lg:top-28">
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-3xl font-bold text-primary">₹{Number(service.price || 0).toLocaleString('en-IN')}</p>
            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <p><strong>Duration:</strong> {service.duration}</p>
              <p><strong>Mode:</strong> {service.serviceMode || 'Home care'}</p>
              <p><strong>Availability:</strong> {service.available24x7 ? '24/7' : service.visitType || 'Flexible'}</p>
            </div>
            <Link to={`/booking?service=${service._id}`} className="mt-6 block text-center bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary-dark">Request This Service</Link>
            <button onClick={() => openWhatsApp(inquiry)} className="mt-3 w-full bg-green-500 text-white font-semibold py-3 rounded-xl hover:bg-green-600">Ask on WhatsApp</button>
            <p className="text-xs text-gray-400 mt-4">Final availability and pricing are confirmed after understanding the patient’s care requirement.</p>
          </aside>
        </div>
      </section>
    </PageWrapper>
  )
}
