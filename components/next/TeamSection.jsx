import Link from 'next/link'
import { assetUrl } from '@/lib/site'

function TeamCard({ member, duplicate = false }) {
  const profileUrl = `/team/${member.slug || member._id}`

  return (
    <article className="group w-[245px] shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-[#f5faf9] shadow-[0_12px_35px_rgba(15,23,42,.06)] transition hover:-translate-y-1.5 sm:w-[265px]">
      <Link href={profileUrl} tabIndex={duplicate ? -1 : undefined} className="block h-48 overflow-hidden bg-teal-50 sm:h-52">
        <img
          src={assetUrl(member.image)}
          alt={duplicate ? '' : `${member.name}, ${member.role}`}
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="p-4">
        <p className="line-clamp-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-primary">
          {member.position || 'Care Team'}
        </p>
        <Link href={profileUrl} tabIndex={duplicate ? -1 : undefined}>
          <h3 className="mt-1.5 text-lg font-bold text-slate-900 transition hover:text-primary">{member.name}</h3>
        </Link>
        <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-slate-600">{member.role}</p>
        {member.shortBio && <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500">{member.shortBio}</p>}
        <div className="mt-4 flex items-center justify-between gap-2">
          <Link href={profileUrl} tabIndex={duplicate ? -1 : undefined} className="text-xs font-bold text-primary">View profile →</Link>
          {member.experience && <span className="text-[11px] font-semibold text-slate-400">{member.experience}</span>}
        </div>
      </div>
    </article>
  )
}

export default function TeamSection({ settings, members = [] }) {
  if (!members.length) return null

  return <section className="overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal className="mx-auto max-w-3xl text-center">
        <p className="section-kicker">{settings.teamKicker || 'People behind your care'}</p>
        <h2 className="section-title mt-4">{settings.teamTitle || 'My Expert Team'}</h2>
        <p className="section-copy mx-auto mt-5 max-w-2xl">{settings.teamDescription}</p>
      </div>
    </div>

    <div className="team-slider mt-9 sm:mt-11">
      <div className="team-slider-track">
        <div className="flex shrink-0 gap-5 pr-5">
          {members.map((member) => <TeamCard key={member._id} member={member} />)}
        </div>
        <div aria-hidden="true" className="flex shrink-0 gap-5 pr-5">
          {members.map((member) => <TeamCard key={`duplicate-${member._id}`} member={member} duplicate />)}
        </div>
      </div>
    </div>
  </section>
}
