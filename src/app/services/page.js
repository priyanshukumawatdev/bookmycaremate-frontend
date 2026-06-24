import Link from 'next/link'
import ServicePlanPrices from '@/components/next/ServicePlanPrices'
import { assetUrl, getServices, getSettings, site } from '@/lib/site'

export const metadata = {
  title: 'Home Healthcare Services in Indore',
  description: 'Explore BookMyCareMate home nursing, mother care, baby care, elder care, doctor home visits, lab tests, and physiotherapy services in Indore.',
  alternates: { canonical: '/services' },
}

export default async function ServicesPage({ searchParams }) {
  const query = await searchParams
  const category = query?.category
  const [all, settings] = await Promise.all([getServices(), getSettings()])
  const services = category ? all.filter((item) => item.type === category) : all

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${site.url}/services/${service._id}`,
      name: service.title,
    })),
  }

  return (
    <main>
      <section className="bg-[#0c2f3c] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="section-kicker !text-teal-300">{settings.servicesKicker}</p>
          <h1 className="mt-4 text-3xl font-bold sm:text-5xl lg:text-6xl">{settings.servicesPageTitle}</h1>
          <p className="mt-5 max-w-2xl text-white/70">{settings.servicesPageDescription}</p>
        </div>
      </section>

      <section className="bg-[#f5faf9] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {services.map((service) => (
            <Link
              data-reveal
              href={`/services/${service._id}`}
              key={service._id}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-lg transition hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden sm:h-56">
                <img
                  src={assetUrl(service.image)}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase text-primary">{service.type?.replace(/-/g, ' ')}</p>
                <h2 className="mt-2 text-xl font-bold">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">{service.description}</p>
                <div className="mt-5"><ServicePlanPrices service={service} compact /></div>
                <p className="mt-3 text-xs text-slate-500">{service.duration}</p>
              </div>
            </Link>
          ))}
          {services.length === 0 && <div className="col-span-full rounded-3xl border border-dashed border-primary/25 bg-white p-12 text-center"><h2 className="text-2xl font-bold">No medical services published yet</h2><p className="mt-3 text-slate-500">Active services added from the BookMyCareMate admin panel will appear here automatically.</p></div>}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, '\\u003c') }}
      />
    </main>
  )
}
