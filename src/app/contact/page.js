import { getSettings } from '@/lib/site'
import ContactInquiryForm from '@/components/next/ContactInquiryForm'

export const metadata = {
  title: 'Contact BookMyCareMate',
  description: 'Contact BookMyCareMate for home nursing, elder care, baby care, mother care, doctor visits, lab tests, and physiotherapy in Indore.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage() {
  const settings = await getSettings()
  const phones = [settings.phone, settings.phone2, settings.phone3].filter(Boolean)
  const contactCards = [
    ['Call us', phones.join(' / '), `tel:${settings.phone}`],
    ['Email us', settings.email, `mailto:${settings.email}`],
    ['Service area', settings.address, '#'],
  ]

  return (
    <main className="bg-[#f5faf9] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal className="text-center">
          <p className="section-kicker">Contact {settings.businessName}</p>
          <h1 className="section-title mt-4">{settings.contactPageTitle}</h1>
          <p className="section-copy mt-4">{settings.contactPageDescription}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {contactCards.map(([title, value, href]) => (
            <a data-reveal key={title} href={href} className="min-w-0 rounded-3xl bg-white p-6 text-center shadow-lg sm:p-8">
              <h2 className="font-bold">{title}</h2>
              <p className="mt-3 break-words text-primary">{value}</p>
            </a>
          ))}
        </div>
        <div className="mt-10">
          <ContactInquiryForm settings={settings} />
        </div>
      </div>
    </main>
  )
}
