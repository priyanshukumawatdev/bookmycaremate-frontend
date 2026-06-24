import { notFound } from 'next/navigation'
import Link from 'next/link'
import ServiceInquiryCard from '@/components/next/ServiceInquiryCard'
import ServicePlanPrices from '@/components/next/ServicePlanPrices'
import { assetUrl, getService, getSettings, site } from '@/lib/site'

export async function generateMetadata({ params }) {
  const { id } = await params
  const service = await getService(id)
  if (!service) return { title:'Service Not Found' }
  return { title:service.title, description:service.description, alternates:{canonical:`/services/${id}`}, openGraph:{title:service.title,description:service.description,images:[assetUrl(service.image)]} }
}

export default async function ServicePage({ params }) {
  const { id } = await params
  const [service, settings] = await Promise.all([getService(id), getSettings()])
  if (!service) notFound()
  const schema={'@context':'https://schema.org','@type':'Service',name:service.title,description:service.description,provider:{'@type':'HomeHealthCareService',name:settings.businessName || 'BookMyCareMate',url:site.url},areaServed:'Indore, Madhya Pradesh',offers:{'@type':'Offer',price:service.price,priceCurrency:'INR',availability:'https://schema.org/InStock'}}
  return <main>
    <section className="relative min-h-[380px] overflow-hidden bg-[#0c2f3c] sm:min-h-[440px] lg:min-h-[480px]"><img src={assetUrl(service.image)} alt={service.title} className="absolute inset-0 h-full w-full object-cover opacity-45" /><div className="absolute inset-0 bg-gradient-to-r from-[#0c2f3c] via-[#0c2f3c]/85 to-transparent" /><div className="relative mx-auto max-w-7xl px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24"><p className="section-kicker !text-teal-300">{service.type?.replace(/-/g,' ')}</p><h1 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl lg:text-6xl">{service.title}</h1><p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">{service.description}</p></div></section>
    <section className="py-12 sm:py-16"><div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
      <article data-reveal className="min-w-0"><h2 className="text-2xl font-bold sm:text-3xl">{settings.serviceDetailHeading}</h2><p className="mt-5 leading-8 text-slate-600">{service.description}</p><h3 className="mt-9 text-xl font-bold sm:mt-10">What this service can include</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{(service.inclusions||['Patient-focused assessment and support','Clear coordination with family','Qualified professional assignment','Schedule based on availability']).map(item=><li key={item} className="rounded-xl bg-teal-50 p-4 text-sm text-slate-700">✓ {item}</li>)}</ul>{(service.exclusions || []).length > 0 && <><h3 className="mt-9 text-xl font-bold sm:mt-10">Important notes</h3><ul className="mt-4 space-y-2">{service.exclusions.map(item=><li key={item} className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-slate-700">• {item}</li>)}</ul></>}</article>
      <aside className="h-fit min-w-0 rounded-3xl bg-[#f5faf9] p-4 shadow-lg sm:p-6 lg:sticky lg:top-28"><img src={assetUrl(service.image)} alt={`${service.title} inquiry`} className="h-44 w-full rounded-2xl object-cover sm:h-48 lg:h-40" /><div className="mt-5"><ServicePlanPrices service={service} /></div>{service.pricingType==='both'&&<p className="mt-3 rounded-xl bg-green-50 p-3 text-xs font-bold text-green-700">Flexible per-day and monthly care plans available.</p>}<div className="mt-4 space-y-2 text-sm text-slate-600"><p><b>Duration:</b> {service.duration}</p><p><b>Mode:</b> <span className="capitalize">{service.serviceMode || 'Home care'}</span></p><p><b>Availability:</b> {service.available24x7 ? '24/7' : service.visitType || 'Flexible'}</p></div><Link href={`/booking?service=${service._id}`} className="mt-6 block rounded-xl bg-primary py-3 text-center font-bold text-white">Request This Service</Link><ServiceInquiryCard service={service} settings={settings} /></aside>
    </div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
  </main>
}
