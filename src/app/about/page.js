import { assetUrl, getSettings, getTeam } from '@/lib/site'
import TeamSection from '@/components/next/TeamSection'

export const metadata = {
  title: 'About BookMyCareMate Home Healthcare',
  description: 'Learn how BookMyCareMate coordinates compassionate nursing, caregiving, diagnostics, consultation, and rehabilitation services for families in Indore.',
  alternates: { canonical: '/about' },
}

export default async function AboutPage() {
  const [settings, team] = await Promise.all([getSettings(), getTeam()])

  return <main>
    <section className="bg-[#0c2f3c] px-4 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="section-kicker !text-teal-300">{settings.aboutTitle}</p>
        <h1 className="mt-4 max-w-4xl text-3xl font-bold sm:text-6xl">{settings.aboutSubtitle}</h1>
      </div>
    </section>
    <section className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div data-reveal className="overflow-hidden rounded-[2rem]">
          <img data-parallax="8" src={assetUrl(settings.aboutImage)} alt={`${settings.businessName} medical team`} className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]" />
        </div>
        <article data-reveal>
          <h2 className="section-title">{settings.aboutTitle}</h2>
          <p className="mt-6 whitespace-pre-line leading-8 text-slate-600">{settings.aboutDescription}</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {(settings.stats || []).map((stat) => <div key={stat.label} className="rounded-2xl bg-teal-50 p-4 sm:p-5">
              <b className="text-xl text-primary sm:text-2xl">{stat.value}</b>
              <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
            </div>)}
          </div>
        </article>
      </div>
    </section>
    <TeamSection settings={settings} members={team} compact />
  </main>
}
