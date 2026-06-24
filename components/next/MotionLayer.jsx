'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function MotionLayer() {
  const pathname = usePathname()
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const progress = document.querySelector('#reading-progress')
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      gsap.set(progress, { scaleX: max ? scrollY / max : 0 })
    }
    const onMove = (event) => {
      const x = event.clientX / innerWidth - .5
      const y = event.clientY / innerHeight - .5
      gsap.to('[data-pointer-depth="1"]', { x: x * 14, y: y * 10, duration: .7, ease: 'power2.out' })
      gsap.to('[data-pointer-depth="2"]', { x: x * 28, y: y * 20, duration: .9, ease: 'power2.out' })
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    onScroll()
    const reveals = gsap.utils.toArray('[data-reveal]')
    reveals.forEach((element) => gsap.from(element, {
      y: Number(element.dataset.revealY || 60), opacity: 0, duration: .85, ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'top 86%', once: true },
    }))
    const parallax = gsap.utils.toArray('[data-parallax]')
    parallax.forEach((element) => gsap.to(element, {
      yPercent: Number(element.dataset.parallax || 8), ease: 'none',
      scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 },
    }))
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [pathname])
  return <><div id="reading-progress" className="fixed left-0 top-0 z-[100] h-1 w-full origin-left scale-x-0 bg-primary" /><div data-pointer-depth="2" className="pointer-events-none fixed -left-20 top-1/3 z-[-1] h-64 w-64 rounded-full bg-teal-100/40 blur-3xl" /></>
}
