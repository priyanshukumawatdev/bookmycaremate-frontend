import { notFound } from 'next/navigation'
import Link from 'next/link'
import ManagedContent from '@/components/next/ManagedContent'
import { assetUrl, getSettings, getTeamMember } from '@/lib/site'

export async function generateMetadata({ params }) {
  const { id } = await params
  const member = await getTeamMember(id)
  return member ? { title: `${member.name} | ${member.role}`, description: member.shortBio } : { title: 'Team Member Not Found' }
}

export default async function TeamProfile({ params }) {
  const { id } = await params
  const [member, settings] = await Promise.all([getTeamMember(id), getSettings()])
  if (!member || member.isActive === false) notFound()

  const whatsapp = String(settings.whatsapp || '').replace(/\D/g, '')
  const message = encodeURIComponent(`Hello ${settings.businessName}! I viewed ${member.name}'s profile and would like help choosing the right healthcare service.`)
  const social = ['facebook', 'instagram', 'linkedin', 'twitter'].filter((network) => member[network])

  return <main>
    <section className="bg-[#0c2f3c] py-14 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[280px_1fr] lg:px-8">
        <img src={assetUrl(member.image)} alt={member.name} className="h-[340px] w-full rounded-3xl object-cover object-top shadow-2xl md:h-[360px]" />
        <div>
          <p className="section-kicker !text-teal-300">{member.position || 'BookMyCareMate Team'}</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-6xl">{member.name}</h1>
          <p className="mt-3 text-xl font-semibold text-teal-200">{member.role}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">{member.shortBio}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`https://wa.me/${whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white">Inquire on WhatsApp</a>
            <Link href="/contact" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold">Contact care team</Link>
          </div>
        </div>
      </div>
    </section>
    <section className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <article className="min-w-0">
          <h2 className="section-title">Profile introduction</h2>
          <div className="mt-7"><ManagedContent content={member.biography || member.shortBio} /></div>
        </article>
        <aside className="h-fit rounded-3xl bg-[#f5faf9] p-6 shadow-lg">
          {member.experience && <div><p className="text-xs font-bold uppercase tracking-wider text-primary">Experience</p><p className="mt-2 font-bold text-slate-900">{member.experience}</p></div>}
          {(member.qualifications || []).length > 0 && <div className="mt-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">Qualifications</p><ul className="mt-3 space-y-2">{member.qualifications.map((item) => <li key={item} className="text-sm text-slate-600">✓ {item}</li>)}</ul></div>}
          {(member.specialties || []).length > 0 && <div className="mt-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">Specialties</p><div className="mt-3 flex flex-wrap gap-2">{member.specialties.map((item) => <span key={item} className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-primary">{item}</span>)}</div></div>}
          {social.length > 0 && <div className="mt-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">Connect</p><div className="mt-3 flex flex-wrap gap-2">{social.map((network) => <a key={network} href={member[network]} target="_blank" rel="noreferrer" className="rounded-full border border-primary/20 px-3 py-2 text-xs font-bold capitalize text-primary">{network}</a>)}</div></div>}
        </aside>
      </div>
    </section>
  </main>
}
