import ManagedContent from '@/components/next/ManagedContent'
import { getSettings } from '@/lib/site'

export const metadata = { title: 'Payment Details', alternates: { canonical: '/payment' } }

export default async function PaymentPage() {
  const settings = await getSettings()
  return <main className="py-20"><article className="mx-auto max-w-3xl px-4"><h1 className="section-title">Payment Details</h1><div className="mt-8">{settings.paymentDetails?.trim() ? <ManagedContent content={settings.paymentDetails} /> : <p className="rounded-2xl bg-teal-50 p-6 leading-7 text-slate-600">Contact BookMyCareMate to receive verified payment instructions for your confirmed healthcare service. Do not send payment to an unverified account or number.</p>}</div></article></main>
}
