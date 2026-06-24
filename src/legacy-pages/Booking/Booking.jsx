import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../../services/api'
import { openWhatsApp, bookingConfirmMsg } from '../../utils/whatsapp'
import PageHero from '../../components/ui/PageHero'
import PageWrapper from '../../components/ui/PageWrapper'

export default function Booking() {
  const [params] = useSearchParams()
  const [services, setServices] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    service: params.get('service') || '', name: '', email: '', phone: '', patientAge: '',
    patientGender: '', preferredDate: '', preferredTime: '', careLocation: 'home', address: '', notes: '',
  })

  useEffect(() => {
    api.get('/services?isActive=true&limit=100').then((res) => setServices(res.data.data || []))
  }, [])

  const selected = services.find((item) => item._id === form.service)
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event) => {
    event.preventDefault()
    if (!selected) return
    setSubmitting(true)
    const payload = {
      name: form.name, email: form.email, phone: form.phone, address: form.address,
      package: selected._id, packageTitle: selected.title, serviceTitle: selected.title,
      preferredDate: form.preferredDate, preferredTime: form.preferredTime,
      patientAge: Number(form.patientAge || 0), patientGender: form.patientGender,
      careLocation: form.careLocation, notes: form.notes, totalAmount: selected.price || 0,
    }
    try {
      await api.post('/bookings', payload)
      openWhatsApp(bookingConfirmMsg(selected, { ...form, date: form.preferredDate }))
      setSent(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageWrapper>
      <PageHero title="Request Healthcare Service" subtitle="BookMyCareMate Booking" breadcrumb="Book Care" bg="https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600&auto=format&fit=crop" />
      <section className="py-14 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          {sent ? <div className="bg-white rounded-3xl shadow-sm p-10 text-center"><div className="text-5xl">✓</div><h2 className="text-2xl font-bold mt-4">Care request received</h2><p className="text-gray-500 mt-2">The BookMyCareMate team will contact you to verify the patient requirement and confirm availability.</p><button onClick={() => setSent(false)} className="mt-6 bg-primary text-white px-6 py-3 rounded-full font-bold">Request Another Service</button></div> :
          <form onSubmit={submit} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 space-y-5">
            <div><h2 className="text-2xl font-bold">Patient and service details</h2><p className="text-sm text-gray-500 mt-1">Please provide enough information for our care coordinator to call you back.</p></div>
            <div><label className="text-sm font-semibold">Select Medical Service *</label><select required value={form.service} onChange={(e) => set('service', e.target.value)} className="input mt-1.5"><option value="">Choose a service</option>{services.map((service) => <option key={service._id} value={service._id}>{service.title} — {service.duration}</option>)}</select></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="text-sm font-semibold">Contact Name *</label><input required className="input mt-1.5" value={form.name} onChange={(e) => set('name', e.target.value)} /></div><div><label className="text-sm font-semibold">Phone *</label><input required className="input mt-1.5" value={form.phone} onChange={(e) => set('phone', e.target.value)} /></div></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="text-sm font-semibold">Email *</label><input required type="email" className="input mt-1.5" value={form.email} onChange={(e) => set('email', e.target.value)} /></div><div><label className="text-sm font-semibold">Patient Age</label><input min="0" max="120" type="number" className="input mt-1.5" value={form.patientAge} onChange={(e) => set('patientAge', e.target.value)} /></div></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="text-sm font-semibold">Patient Gender</label><select className="input mt-1.5" value={form.patientGender} onChange={(e) => set('patientGender', e.target.value)}><option value="">Prefer not to say</option><option>Female</option><option>Male</option><option>Other</option></select></div><div><label className="text-sm font-semibold">Care Location</label><select className="input mt-1.5" value={form.careLocation} onChange={(e) => set('careLocation', e.target.value)}><option value="home">At Home</option><option value="clinic">Clinic</option><option value="online">Online</option><option value="hospital">Hospital Support</option></select></div></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="text-sm font-semibold">Preferred Date</label><input type="date" className="input mt-1.5" value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} /></div><div><label className="text-sm font-semibold">Preferred Time</label><input type="time" className="input mt-1.5" value={form.preferredTime} onChange={(e) => set('preferredTime', e.target.value)} /></div></div>
            <div><label className="text-sm font-semibold">Service Address</label><textarea rows="2" className="input mt-1.5" value={form.address} onChange={(e) => set('address', e.target.value)} /></div>
            <div><label className="text-sm font-semibold">Patient Condition / Special Requirement</label><textarea rows="4" className="input mt-1.5" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Describe mobility needs, diagnosis, required procedure, shift timing, or other important details." /></div>
            {selected && <div className="bg-primary/5 border border-primary/10 p-4 rounded-xl text-sm"><strong>{selected.title}</strong> — starting from ₹{Number(selected.price || 0).toLocaleString('en-IN')}. Final price is confirmed after assessment.</div>}
            <button disabled={submitting} className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-dark disabled:opacity-60">{submitting ? 'Submitting...' : 'Submit Care Request'}</button>
          </form>}
        </div>
      </section>
    </PageWrapper>
  )
}
