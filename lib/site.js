export const site = {
  name: 'BookMyCareMate',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://careforever.in',
  api: process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5012/api',
  phone: '+91 93430 88141',
  whatsapp: '919343088141',
  email: 'care@careforever.in',
  address: '199, Goyal Vihar, Indore, Madhya Pradesh, India',
  description: 'BookMyCareMate provides trusted home healthcare services in Indore including nursing care, mother and baby care, elder care, caregiver support, doctor consultation, physiotherapy, and lab tests at home.',
}

export const serviceFallback = [
  { _id: 'mother-care', title: 'Postnatal Mother Care at Home', type: 'mother-care', duration: '12-hour or 24-hour care', price: 1800, pricingType: 'both', perDayPrice: 1800, monthlyPrice: 45000, description: 'Compassionate postnatal recovery, hygiene, nutrition, mobility, and everyday support for new mothers.', image: '/uploads/service-mother-care.png', isFeature: true },
  { _id: 'baby-care', title: 'Newborn Baby Care Attendant', type: 'baby-care', duration: '12-hour or 24-hour care', price: 1600, pricingType: 'both', perDayPrice: 1600, monthlyPrice: 40000, description: 'Safe newborn routines, feeding support, hygiene, and attentive infant care at home.', image: '/uploads/service-baby-care.png', isFeature: true },
  { _id: 'nursing-care', title: 'Home Nursing Care', type: 'nursing-care', duration: 'Per visit or 12-hour shift', price: 1200, pricingType: 'both', perDayPrice: 1200, monthlyPrice: 32000, description: 'Qualified nursing for vital monitoring, medication support, wound care, and recovery.', image: '/uploads/service-nursing-care.png', isFeature: true },
  { _id: 'doctor-consultation', title: 'Doctor Consultation at Home', type: 'doctor-consultation', duration: '30–45 minute consultation', price: 999, description: 'Convenient home and online medical consultations for non-emergency concerns and follow-ups.', image: '/uploads/service-doctor-consultation.png', isFeature: true },
  { _id: 'lab-test', title: 'Diagnostic Lab Tests at Home', type: 'lab-test', duration: '15–30 minute collection', price: 499, description: 'Hygienic home sample collection with convenient digital report coordination.', image: '/uploads/service-lab-test.png', isFeature: true },
  { _id: 'elder-care', title: 'Elder Care and Companionship', type: 'elder-care', duration: '8, 12, or 24-hour care', price: 1400, pricingType: 'both', perDayPrice: 1400, monthlyPrice: 35000, description: 'Respectful companionship, mobility assistance, and daily support for senior family members.', image: '/uploads/service-elder-care.png', isFeature: true },
  { _id: 'physiotherapy', title: 'Physiotherapy at Home', type: 'physiotherapy', duration: '45–60 minute session', price: 899, description: 'Personalized rehabilitation for mobility, strength, pain management, and recovery.', image: '/uploads/service-physiotherapy.png', isFeature: true },
]

export function assetUrl(path) {
  if (!path) return '/images/hero-home-care.png'
  if (path.startsWith('/images/')) return path
  if (/^https?:\/\//.test(path)) return path
  return `${site.api.replace(/\/api\/?$/, '')}${path}`
}

export async function getSettings() {
  try {
    const response = await fetch(`${site.api}/settings`, { next: { revalidate: 60 } })
    if (!response.ok) throw new Error('Settings unavailable')
    return response.json().then((body) => body.data)
  } catch {
    return {
      businessName: site.name, tagline: 'Professional healthcare. Personal compassion.',
      phone: site.phone, whatsapp: site.whatsapp, email: site.email, address: site.address,
      heroTitle: 'Home Healthcare Services in Indore, Right At Your Doorstep', heroSubtitle: 'Trusted care at home',
      heroDescription: 'Book trained nurses, caregivers, mother and baby care, elder care, physiotherapy, doctor consultation, and lab test support at home in Indore with compassionate coordination.',
      heroBg: '/images/careforever-soft-doctor-hero.png', logoUrl: '/uploads/careforever-brand-logo.png',
      aboutImage: '/uploads/careforever-care-team.png',
      teamKicker: 'People behind your care',
      teamTitle: 'My Expert Team',
      teamDescription: 'Compassionate coordinators and healthcare professionals committed to safe, respectful support for every family.',
      teamMembers: [],
      servicesKicker: 'Home healthcare services',
      servicesTitle: 'Trusted home healthcare services for every family need in Indore.',
      servicesDescription: 'Choose nursing care, caregiver support, postnatal mother care, newborn baby care, elder care, physiotherapy, doctor visits, and lab tests at home. BookMyCareMate coordinates qualified professionals, convenient schedules, and clear follow-up.',
      whyKicker: 'Why BookMyCareMate',
      whyTitle: 'Professional care, delivered with genuine compassion.',
      whyDescription: 'We help families arrange dependable care at home—from nursing and elder support to postnatal care, diagnostics, consultations, and rehabilitation.',
      featuredKicker: 'Most requested care',
      featuredTitle: 'Services built around real family needs.',
      ctaKicker: 'Need care today?',
      ctaTitle: 'Your family deserves healthcare that feels personal.',
      ctaDescription: 'Tell us what the patient needs and our coordinator will guide you toward the right service.',
      ctaButtonText: 'Request Care Now',
      footerDescription: 'Professional healthcare and compassionate support in the comfort of home.',
      serviceDetailHeading: 'Professional care tailored to the patient',
      whatsappInquiryText: 'Ask about this service on WhatsApp',
      servicesPageTitle: 'Home healthcare services',
      servicesPageDescription: 'Professional medical and personal care coordinated for the comfort, safety, and dignity of your family.',
      bookingPageTitle: 'Request healthcare at home',
      bookingPageDescription: 'Tell us what the patient needs. A coordinator will review your request and confirm availability.',
      contactPageTitle: 'Talk to a care coordinator',
      contactPageDescription: 'Share the patient requirement and preferred schedule. We will help you choose the right service.',
      blogsPageTitle: 'Home healthcare articles',
      faqPageTitle: 'Frequently asked questions',
      termsContent: '## BookMyCareMate Service Terms\nCare requests are confirmed after patient needs, location, schedule, and professional availability are reviewed.\n\n## Medical Responsibility\nWebsite information is general and is not emergency medical advice. For an emergency, contact local emergency services or visit the nearest hospital.\n\n## Pricing and Cancellation\nFinal pricing and cancellation eligibility depend on the selected service, duration, staff allocation, consumables, and notice period.',
      privacyContent: '## Information We Collect\nWe collect contact details, service address, appointment preferences, and care requirements shared through forms, calls, or WhatsApp.\n\n## How We Use Information\nWe use information to coordinate services, contact families, assign professionals, process requests, and meet legal obligations.',
      refundContent: '## Cancellation and Refunds\nRefund eligibility depends on the selected healthcare service, advance payment, staff allocation, consumables, and notice provided.\n\n## Service Quality Concerns\nContact BookMyCareMate promptly so the case can be reviewed for replacement, rescheduling, credit, or an eligible refund.',
      paymentDetails: '',
      stats: [{ value: '24/7', label: 'Care Coordination' }, { value: '1000+', label: 'Families Supported' }, { value: '100+', label: 'Care Professionals' }, { value: '7+', label: 'Healthcare Services' }],
      serviceAreaKicker: 'Service availability',
      serviceAreaTitle: 'Home healthcare services currently available in Indore.',
      serviceAreaDescription: 'BookMyCareMate is actively coordinating trained nurses, caregivers, mother and baby care, elder care, physiotherapy, doctor consultation, and lab test support across Indore.',
      currentWorkingCity: 'Indore',
      currentWorkingCityDescription: 'Now working in Indore with doorstep care coordination for families, patients, senior citizens, newborn babies, and postnatal mothers.',
      nextComingCity: 'Bhopal',
      nextComingCityDescription: 'Next city coming soon as our verified care network expands across Madhya Pradesh.',
    }
  }
}

export async function getServices(featured = false) {
  try {
    const response = await fetch(`${site.api}/services?isActive=true&limit=100${featured ? '&isFeature=true' : ''}`, { next: { revalidate: 60 } })
    if (!response.ok) throw new Error('Services unavailable')
    const body = await response.json()
    return body.data || []
  } catch {
    return []
  }
}

export async function getService(id) {
  try {
    const response = await fetch(`${site.api}/services/${id}`, { next: { revalidate: 60 } })
    if (response.ok) return (await response.json()).data
  } catch {}
  return null
}

export async function getBlogs() {
  try {
    const response = await fetch(`${site.api}/blogs?status=published&limit=100`, { cache: 'no-store' })
    if (!response.ok) throw new Error('Blogs unavailable')
    return (await response.json()).data || []
  } catch {
    return []
  }
}

export async function getBlog(id) {
  try {
    const response = await fetch(`${site.api}/blogs/${id}`, { cache: 'no-store' })
    if (response.ok) return (await response.json()).data
  } catch {}
  return null
}

export async function getRelatedBlogs(id, limit = 5) {
  try {
    const response = await fetch(`${site.api}/blogs/${id}/related?limit=${limit}`, { cache: 'no-store' })
    if (response.ok) return (await response.json()).data || []
  } catch {}
  return []
}

export async function getTeam() {
  try {
    const response = await fetch(`${site.api}/team?isActive=true&limit=100`, { cache: 'no-store' })
    if (response.ok) return (await response.json()).data || []
  } catch {}
  return []
}

export async function getTeamMember(id) {
  try {
    const response = await fetch(`${site.api}/team/${id}`, { cache: 'no-store' })
    if (response.ok) return (await response.json()).data
  } catch {}
  return null
}

export async function getPartners() {
  try {
    const response = await fetch(`${site.api}/partners?isActive=true`, { cache: 'no-store' })
    if (response.ok) return (await response.json()).data || []
  } catch {}
  return []
}
