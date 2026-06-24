import { assetUrl } from '@/lib/site'

function PartnerLogo({ partner, duplicate = false }) {
  const content = (
    <div className="flex h-28 w-[190px] shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(15,23,42,.09)] sm:h-32 sm:w-[220px] sm:p-6">
      <img
        src={assetUrl(partner.logo)}
        alt={duplicate ? '' : `${partner.name} logo`}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  )

  if (!partner.website) return content

  return (
    <a
      href={partner.website}
      target="_blank"
      rel="noreferrer"
      tabIndex={duplicate ? -1 : undefined}
      aria-label={duplicate ? undefined : `Visit ${partner.name}`}
    >
      {content}
    </a>
  )
}

export default function PartnersSection({ partners = [] }) {
  if (!partners.length) return null

  const repetitions = Math.max(1, Math.ceil(8 / partners.length))
  const sliderPartners = Array.from({ length: repetitions }, () => partners).flat()

  return (
    <section className="overflow-hidden bg-[#f5faf9] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="section-kicker">Working together for better care</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Our Trusted Partners</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Healthcare and service partners who support our commitment to dependable family care.
        </p>
      </div>

      <div className="partner-slider mt-8 sm:mt-10">
        <div className="partner-slider-track">
          <div className="flex shrink-0 gap-5 pr-5">
            {sliderPartners.map((partner, index) => <PartnerLogo key={`${partner._id}-${index}`} partner={partner} />)}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-5 pr-5">
            {sliderPartners.map((partner, index) => <PartnerLogo key={`duplicate-${partner._id}-${index}`} partner={partner} duplicate />)}
          </div>
        </div>
      </div>
    </section>
  )
}
