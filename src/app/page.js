import Link from 'next/link'
import HeroMotion from '@/components/next/HeroMotion'
import TeamSection from '@/components/next/TeamSection'
import PartnersSection from '@/components/next/PartnersSection'
import ServicePlanPrices from '@/components/next/ServicePlanPrices'
import { assetUrl, getBlogs, getPartners, getServices, getSettings, getTeam } from '@/lib/site'

export const revalidate = 60

function CityAvailabilitySection({ settings }) {
  const currentCity = settings.currentWorkingCity || 'Indore'
  const nextCity = settings.nextComingCity || 'Bhopal'

  return <section className="bg-white py-14 sm:py-20 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <p className="section-kicker">{settings.serviceAreaKicker || 'Service availability'}</p>
          <h2 className="section-title mt-4">{settings.serviceAreaTitle || `Home healthcare services currently available in ${currentCity}.`}</h2>
          <p className="section-copy mt-5 max-w-2xl">{settings.serviceAreaDescription || `BookMyCareMate is actively coordinating nursing care, caregiver support, mother and baby care, elder care, physiotherapy, doctor consultation, and lab test at home services in ${currentCity}.`}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-[1.5rem] border border-teal-100 bg-teal-50/70 p-6 shadow-[0_18px_55px_rgba(13,148,136,.08)]">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-primary">Now working in city</p>
            <h3 className="mt-4 text-3xl font-bold text-slate-900">{currentCity}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{settings.currentWorkingCityDescription || `Doorstep healthcare and care coordination are available in ${currentCity}.`}</p>
            <Link href="/booking" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-bold text-white">Book care in {currentCity}</Link>
          </article>
          <article className="rounded-[1.5rem] border border-slate-100 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,.06)]">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-slate-400">Next city coming</p>
            <h3 className="mt-4 text-3xl font-bold text-slate-900">{nextCity}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{settings.nextComingCityDescription || `${nextCity} is coming soon as the verified care network expands.`}</p>
            <Link href="/contact" className="mt-6 inline-flex rounded-full border border-primary/20 px-5 py-3 text-sm font-bold text-primary">Request availability</Link>
          </article>
        </div>
      </div>
    </div>
  </section>
}

export default async function HomePage() {
  const [settings, allServices, articles, team, partners] = await Promise.all([getSettings(), getServices(), getBlogs(), getTeam(), getPartners()])
  const featured = allServices.filter((service) => service.isFeature !== false)
  const categories = [...new Map(allServices.map((service) => [service.type, service])).values()].slice(0, 6)
  const faqSchema = { '@context':'https://schema.org','@type':'FAQPage',mainEntity:(settings.faqs || []).slice(0, 8).map((faq) => ({ '@type':'Question',name:faq.question,acceptedAnswer:{'@type':'Answer',text:faq.answer} })) }

  return <main>
    <HeroMotion settings={settings} image={assetUrl(settings.heroBg)} services={featured} />

    <section className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center"><p className="section-kicker">{settings.servicesKicker}</p><h2 className="section-title mt-4">{settings.servicesTitle}</h2><p className="section-copy mx-auto mt-5 max-w-2xl">{settings.servicesDescription}</p></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((service,index)=><Link data-reveal key={service.type} href={`/services?category=${service.type}`} className="group rounded-[1.75rem] border border-slate-100 bg-white p-7 shadow-[0_18px_55px_rgba(15,23,42,.06)] transition hover:-translate-y-2 hover:border-teal-100 hover:shadow-[0_24px_70px_rgba(13,148,136,.14)]"><span className="text-5xl font-black text-teal-50">0{index+1}</span><h3 className="mt-3 text-xl font-bold capitalize">{service.type?.replace(/-/g,' ')}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{service.description}</p><span className="mt-6 inline-block text-sm font-bold text-primary">View care options →</span></Link>)}</div>
      </div>
    </section>

    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="grid overflow-hidden rounded-[2rem] bg-primary text-white shadow-[0_25px_70px_rgb(var(--color-primary)/.22)] md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div className="p-8 lg:p-10"><p className="text-xs font-bold uppercase tracking-[.2em] text-white/70">Flexible care plans</p><h2 className="mt-3 text-3xl font-bold">Choose per-day or monthly service.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/80">Book short-term support for a day or choose continuous monthly care for recovery, nursing, newborn support, and elder care.</p></div>
          <div className="border-t border-white/15 p-8 md:border-l md:border-t-0"><p className="text-sm font-bold text-white/70">Per-Day Care</p><p className="mt-2 text-2xl font-bold">Flexible short-term support</p><p className="mt-3 text-sm text-white/70">Ideal for temporary assistance, recovery days, or trial care.</p></div>
          <div className="border-t border-white/15 p-8 md:border-l md:border-t-0"><p className="text-sm font-bold text-white/70">Monthly Care</p><p className="mt-2 text-2xl font-bold">Consistent long-term support</p><p className="mt-3 text-sm text-white/70">Better continuity for ongoing patient and family requirements.</p></div>
        </div>
      </div>
    </section>

    <section className="overflow-hidden bg-[#0c2f3c] py-14 text-white sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div data-reveal className="relative"><div className="overflow-hidden rounded-[2.25rem]"><img data-parallax="8" src={assetUrl(settings.aboutImage)} alt="BookMyCareMate home healthcare professionals" className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]" /></div></div>
        <div data-reveal><p className="section-kicker !text-teal-300">{settings.whyKicker}</p><h2 className="mt-4 text-3xl font-bold sm:text-5xl">{settings.whyTitle}</h2><p className="mt-6 text-base leading-8 text-white/70">{settings.whyDescription}</p><div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">{(settings.stats||[]).map(stat=><div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><b className="text-2xl text-teal-300">{stat.value}</b><p className="mt-1 text-[11px] text-white/55">{stat.label}</p></div>)}</div></div>
      </div>
    </section>

    <section className="bg-[#f5faf9] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal><p className="section-kicker">{settings.featuredKicker}</p><h2 className="section-title mt-4">{settings.featuredTitle}</h2></div>
        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.slice(0,6).map(service=><Link data-reveal href={`/services/${service._id}`} key={service._id} className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(15,23,42,.07)] transition hover:-translate-y-2"><div className="relative h-60 overflow-hidden"><img src={assetUrl(service.image)} alt={`${service.title} by BookMyCareMate`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />{service.pricingType==='both'&&<span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">Daily + Monthly Plans</span>}</div><div className="p-6"><p className="text-xs font-bold uppercase text-primary">{service.type?.replace(/-/g,' ')}</p><h3 className="mt-2 text-xl font-bold">{service.title}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">{service.description}</p><div className="mt-5"><ServicePlanPrices service={service} compact /></div><p className="mt-4 text-xs font-semibold text-slate-500">{service.duration}</p></div></Link>)}</div>
      </div>
    </section>

    <CityAvailabilitySection settings={settings} />

    <TeamSection settings={settings} members={team} />
    <PartnersSection partners={partners} />

    <section className="bg-[#f5faf9] py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="section-kicker">{settings.businessName} health library</p><h2 className="section-title mt-4">{settings.blogsPageTitle || 'Home healthcare articles'}</h2></div>
          <Link href="/blogs" className="text-sm font-bold text-primary">View all articles →</Link>
        </div>
        {articles.length > 0 ? <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.slice(0, 3).map(article => <Link data-reveal href={`/blogs/${article.slug || article._id}`} key={article._id} className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_60px_rgba(15,23,42,.07)] transition hover:-translate-y-2"><div className="relative h-56 overflow-hidden"><img src={assetUrl(article.image)} alt={article.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />{article.isTrending&&<span className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1.5 text-[10px] font-bold uppercase text-white">Trending</span>}</div><article className="p-6"><div className="flex items-center justify-between text-xs font-bold text-primary"><span>{article.category || 'Health & Wellness'}</span><span>{article.readTime || '5 min read'}</span></div><h3 className="mt-3 text-xl font-bold">{article.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">{article.excerpt}</p><span className="mt-5 inline-block text-sm font-bold text-primary">Read article →</span></article></Link>)}</div> : <div className="mt-11 rounded-[2rem] border border-dashed border-primary/25 bg-white p-10 text-center"><h3 className="text-xl font-bold text-slate-900">Health articles are coming soon</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">BookMyCareMate medical guidance and home-care articles published from the admin panel will appear here automatically.</p><Link href="/blogs" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">Visit Health Articles</Link></div>}
      </div>
    </section>

    <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8"><div data-reveal className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-teal-500 via-primary to-[#0c5663] px-5 py-10 text-white shadow-[0_30px_90px_rgba(13,148,136,.25)] sm:rounded-[2.5rem] sm:px-7 sm:py-14 lg:px-16"><p className="text-xs font-bold uppercase tracking-[.2em] text-teal-100">{settings.ctaKicker}</p><h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">{settings.ctaTitle}</h2><p className="mt-5 max-w-2xl text-white/80">{settings.ctaDescription}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link href="/booking" className="rounded-full bg-white px-7 py-4 text-center text-sm font-bold text-primary">{settings.ctaButtonText}</Link><a href={`tel:${settings.phone}`} className="rounded-full border border-white/35 px-7 py-4 text-center text-sm font-bold">Call {settings.phone}</a></div></div></section>

    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,'\\u003c')}} />
  </main>
}
