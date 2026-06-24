import BookingForm from '@/components/next/BookingForm'
import { getServices, getSettings } from '@/lib/site'

export const metadata = {
  title: 'Book Home Healthcare Service',
  description: 'Request a BookMyCareMate nurse, caregiver, doctor consultation, lab test, mother and baby care, elder care, or physiotherapy service at home.',
  alternates: { canonical: '/booking' },
}

export default async function BookingPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()])

  return (
    <main className="bg-[#f5faf9] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div data-reveal className="mb-10 text-center">
          <p className="section-kicker">Book {settings.businessName}</p>
          <h1 className="section-title mt-4">{settings.bookingPageTitle}</h1>
          <p className="section-copy mt-4">{settings.bookingPageDescription}</p>
        </div>
        <BookingForm services={services} />
      </div>
    </main>
  )
}
