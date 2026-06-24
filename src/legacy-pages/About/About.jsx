import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { imageUrl } from '../../utils/image'
import PageHero from '../../components/ui/PageHero'
import PageWrapper from '../../components/ui/PageWrapper'

const values = [
  ['🩺', 'Qualified Professionals', 'Care is coordinated with trained nurses, attendants, doctors, therapists, and diagnostic partners.'],
  ['🏠', 'Care At Home', 'We help families arrange dependable support in the comfort and familiarity of home.'],
  ['🤝', 'Respect and Dignity', 'Every patient deserves privacy, patience, clear communication, and compassionate treatment.'],
  ['📞', 'Responsive Support', 'Our team helps understand the requirement, coordinate availability, and follow up on service quality.'],
]

export default function About() {
  const settings = useSelector((state) => state.settings.data)
  return (
    <PageWrapper>
      <PageHero title={settings.aboutTitle || 'About BookMyCareMate'} subtitle="Healthcare With Heart" breadcrumb="About" bg="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&auto=format&fit=crop" />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden h-96 shadow-xl"><img src={imageUrl(settings.aboutImage)} alt="BookMyCareMate medical care" className="w-full h-full object-cover" /></div>
          <div><p className="text-primary font-bold uppercase tracking-widest text-xs">{settings.aboutSubtitle}</p><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Medical support for every stage of family life</h2><p className="text-gray-600 leading-relaxed mt-5 whitespace-pre-line">{settings.aboutDescription}</p><div className="grid grid-cols-2 gap-4 mt-8">{(settings.stats || []).slice(0,4).map((stat) => <div key={stat.label} className="bg-gray-50 rounded-2xl p-4"><p className="text-2xl font-bold text-primary">{stat.value}</p><p className="text-xs text-gray-500">{stat.label}</p></div>)}</div></div>
        </div>
      </section>
      <section className="py-16 bg-gray-50"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center"><h2 className="text-3xl font-bold">How BookMyCareMate works</h2><p className="text-gray-500 mt-2">Simple coordination, clear communication, and human-centered care.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">{values.map(([icon,title,text]) => <div key={title} className="bg-white rounded-2xl p-6 shadow-sm"><div className="text-3xl">{icon}</div><h3 className="font-bold text-lg mt-4">{title}</h3><p className="text-sm text-gray-500 leading-relaxed mt-2">{text}</p></div>)}</div></div></section>
      <section className="py-14 bg-primary text-white text-center"><h2 className="text-3xl font-bold">Need help choosing a service?</h2><p className="mt-2 text-white/80">Tell us the patient’s needs and we’ll guide you.</p><Link to="/booking" className="inline-block mt-6 bg-white text-primary font-bold px-8 py-3 rounded-full">Request Care</Link></section>
    </PageWrapper>
  )
}
