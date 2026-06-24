'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import WaIcon from '@/components/ui/WaIcon'
import { assetUrl } from '@/lib/site'

export default function HeroMotion({ settings, image, services }) {
  const root = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-kicker', { y: 18, opacity: 0, duration: .55 })
        .from('.hero-heading', { y: 55, opacity: 0, duration: .85 }, '-=.2')
        .from('.hero-copy', { y: 25, opacity: 0, duration: .55 }, '-=.4')
        .from('.hero-trust', { y: 15, opacity: 0, stagger: .08, duration: .4 }, '-=.2')
        .from('.hero-doctor', { x: 70, opacity: 0, scale: .97, duration: .95 }, '-=.9')
        .from('.hero-float', { y: 25, opacity: 0, stagger: .12, duration: .55 }, '-=.4')
      gsap.to('.hero-doctor', { scale: 1.025, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hero-float-a', { y: -9, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hero-float-b', { y: 9, duration: 2.9, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    }, root)
    return () => context.revert()
  }, [])

  return <section ref={root} className="hero-shell relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={image} alt="" className="hero-doctor h-full w-full object-cover object-[68%_center]" />
      <div className="hero-mobile-overlay absolute inset-0" />
    </div>
    <div className="absolute -left-28 top-28 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
    <div className="relative mx-auto flex min-h-[610px] max-w-7xl items-center px-4 py-14 sm:min-h-[660px] sm:px-6 sm:py-20 lg:min-h-[720px] lg:px-8">
      <div className="relative z-10 max-w-[620px]">
        <p className="hero-kicker inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.18em] text-primary shadow-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-primary" />{settings.heroSubtitle}
        </p>
        <h1 className="hero-heading mt-6 text-[2.3rem] font-bold leading-[1.06] tracking-[-.045em] text-slate-900 min-[390px]:text-[2.55rem] sm:mt-7 sm:text-6xl lg:text-[4.35rem]">{settings.heroTitle}</h1>
        <div className="hero-cta mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/booking" className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-center text-sm font-bold text-white shadow-[0_16px_38px_rgb(var(--color-primary)/.25)] transition hover:-translate-y-1 hover:bg-primary-dark">Book an appointment</Link>
          <a href={`https://wa.me/${String(settings.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-center text-sm font-bold text-white shadow-[0_16px_38px_rgba(37,211,102,.28)] transition hover:-translate-y-1 hover:bg-[#1ebe5d]">
            <WaIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>
        </div>
        <p className="hero-copy mt-6 max-w-[540px] text-base leading-8 text-slate-600 sm:text-lg">{settings.heroDescription}</p>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-bold text-slate-600">
          {['Verified professionals', '24/7 coordination', 'Care at home'].map((item) => (
            <span key={item} className="hero-trust flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/10 text-[10px] text-primary">OK</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="hero-float hero-float-a absolute right-[35%] top-[22%] hidden rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xl backdrop-blur-xl lg:block">
        <p className="text-xs font-bold text-slate-900">Professional home care</p>
        <p className="mt-1 text-[10px] text-slate-500">Matched to your family's needs</p>
      </div>
      <div className="hero-float hero-float-b absolute bottom-[18%] right-6 hidden rounded-2xl border border-white/70 bg-white/85 p-4 shadow-xl backdrop-blur-xl md:block lg:right-12">
        <p className="text-xs font-bold text-slate-900">Fast care coordination</p>
        <p className="mt-1 text-[10px] text-slate-500">Call, WhatsApp, or book online</p>
      </div>
    </div>

    <div className="relative mx-auto -mt-8 max-w-7xl px-4 pb-10 sm:px-6 lg:-mt-10 lg:px-8">
      <div className="hero-service-strip rounded-[1.75rem] border border-white/70 bg-white/90 p-3 shadow-[0_24px_70px_rgba(15,65,72,.14)] backdrop-blur-xl">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, index) => (
            <Link key={service._id} href={`/services/${service._id}`} className="group grid min-h-[136px] grid-cols-[76px_1fr] gap-4 rounded-[1.25rem] border border-slate-100 bg-white p-3 transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_18px_45px_rgba(13,148,136,.14)]">
              <div className="relative overflow-hidden rounded-2xl bg-teal-50">
                <img src={assetUrl(service.image)} alt="" className="h-full min-h-[112px] w-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-black text-primary shadow-sm">0{index + 1}</span>
              </div>
              <span className="flex min-w-0 flex-col justify-between py-1">
                <span>
                  <span className="block truncate text-[10px] font-extrabold uppercase tracking-[.14em] text-primary/70">{service.type?.replace(/-/g, ' ') || 'Care service'}</span>
                  <strong className="mt-2 block text-[15px] font-bold leading-snug text-slate-900">{service.title}</strong>
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary">
                  View service
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 transition group-hover:translate-x-1 group-hover:bg-primary group-hover:text-white">-&gt;</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/92 p-3 shadow-[0_26px_80px_rgba(15,65,72,.16)] backdrop-blur-xl">
        <div className="relative overflow-hidden rounded-[1.35rem] bg-[#083d42] text-white">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#25D366] via-teal-300 to-cyan-300" />
          <div className="grid gap-0 lg:grid-cols-[.82fr_1.18fr]">
            <div className="relative border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.18em] text-teal-100 ring-1 ring-white/10">Our care safety process</p>
              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-4xl">Verified staff. Trained care. Safer support at home.</h2>
              <p className="mt-4 text-sm leading-7 text-white/76">Before any staff reaches a family, we review identity, background, training, communication, and behavior. This is how BookMyCareMate keeps home-care assignment more dependable and transparent.</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {[
                  ['Security first', 'Background review'],
                  ['Care ready', 'Training check'],
                  ['Family fit', 'Behavior screening'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[.07] p-4">
                    <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-teal-200">{label}</p>
                    <p className="mt-1 text-sm font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative p-4 sm:p-5 lg:p-6">
              <div className="absolute bottom-8 left-[34px] top-8 hidden w-px bg-gradient-to-b from-[#25D366] via-teal-200/70 to-cyan-200/20 sm:block lg:left-10" />
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['01', 'Identity & background check', 'Documents, address details, previous work record, and references are reviewed before staff onboarding.', 'bg-[#25D366]', 'text-[#25D366]'],
                  ['02', 'Training review', 'Care routines, hygiene, patient handling, emergency awareness, and service discipline are checked.', 'bg-cyan-300', 'text-cyan-300'],
                  ['03', 'Behavior screening', 'Communication, family sensitivity, punctuality, and patient-facing behavior are evaluated.', 'bg-amber-300', 'text-amber-300'],
                  ['04', 'Verified assignment', 'Only suitable staff are matched to the patient need, shift type, location, and family preference.', 'bg-sky-300', 'text-sky-300'],
                ].map(([step, title, copy, dotClass, textClass]) => (
                  <article key={step} className="group relative rounded-2xl border border-white/10 bg-white/[.075] p-5 transition hover:-translate-y-1 hover:bg-white/[.11] hover:shadow-[0_18px_45px_rgba(0,0,0,.16)]">
                    <div className="flex items-start gap-4">
                      <span className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${dotClass} text-sm font-black text-[#073b3f] shadow-[0_10px_24px_rgba(0,0,0,.2)]`}>{step}</span>
                      <div>
                        <p className={`text-[11px] font-extrabold uppercase tracking-[.16em] ${textClass}`}>Step {step}</p>
                        <h3 className="mt-2 text-base font-bold leading-snug text-white">{title}</h3>
                      </div>
                    </div>
                    <p className="mt-4 text-xs leading-6 text-white/68">{copy}</p>
                  </article>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-teal-200/20 bg-teal-300/10 px-5 py-4">
                <p className="text-sm font-bold text-teal-100">Different from ordinary staffing: every assignment is checked for safety, skill fit, and patient need before confirmation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
}
