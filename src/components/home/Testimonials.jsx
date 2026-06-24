import { useRef } from 'react'
import { useSelector } from 'react-redux'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { imageUrl } from '../../utils/image'

const fallback = [
  { name: 'Priya S.', location: 'Mumbai', rating: 5, text: 'The nurse was professional, calm, and attentive. BookMyCareMate made arranging home support much easier for our family.', img: '' },
  { name: 'Rahul M.', location: 'Thane', rating: 5, text: 'We received clear guidance and a caring attendant for my father. The follow-up from the team was reassuring.', img: '' },
  { name: 'Neha K.', location: 'Navi Mumbai', rating: 5, text: 'The newborn care attendant was gentle, punctual, and helped us feel confident during those first difficult weeks.', img: '' },
]

export default function Testimonials() {
  const root = useRef(null)
  const settings = useSelector((state) => state.settings.data)
  const items = settings.customerTestimonials?.length ? settings.customerTestimonials : fallback

  useGSAP(() => {
    gsap.from('.testimonial-head > *', { scrollTrigger: { trigger: '.testimonial-head', start: 'top 85%' }, y: 30, opacity: 0, stagger: .1, duration: .7 })
    gsap.from('.testimonial-card', { scrollTrigger: { trigger: '.testimonial-grid', start: 'top 80%' }, y: 65, opacity: 0, rotate: -1.5, stagger: .12, duration: .85, ease: 'power3.out' })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden bg-[#0c2f3c] py-20 text-white lg:py-28">
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="testimonial-head max-w-2xl"><p className="section-kicker !text-teal-300">What families say</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Trust grows through every caring moment.</h2></div>
        <div className="testimonial-grid mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 6).map((item, index) => <article key={`${item.name}-${index}`} className="testimonial-card rounded-[1.75rem] border border-white/10 bg-white/[.07] p-7 backdrop-blur"><div className="text-lg tracking-[.15em] text-amber-300">{'★'.repeat(item.rating || 5)}</div><p className="mt-5 text-base leading-7 text-white/80">“{item.text}”</p><div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">{item.img ? <img src={imageUrl(item.img)} alt={item.name} className="h-12 w-12 rounded-full object-cover" /> : <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-300 font-black text-[#0c2f3c]">{item.name?.[0]}</span>}<div><p className="font-bold">{item.name}</p><p className="text-xs text-white/45">{item.location}</p></div></div></article>)}
        </div>
      </div>
    </section>
  )
}
