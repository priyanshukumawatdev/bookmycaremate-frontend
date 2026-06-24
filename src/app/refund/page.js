import ManagedContent from '@/components/next/ManagedContent'
import { getSettings } from '@/lib/site'

export const metadata = { title: 'Refund and Cancellation Policy', alternates: { canonical: '/refund' } }

export default async function RefundPage() {
  const settings = await getSettings()
  return <main className="py-20"><article className="mx-auto max-w-3xl px-4"><h1 className="section-title">Refund and Cancellation Policy</h1><div className="mt-8"><ManagedContent content={settings.refundContent} /></div></article></main>
}
