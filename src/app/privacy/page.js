import ManagedContent from '@/components/next/ManagedContent'
import { getSettings } from '@/lib/site'
export const metadata={title:'Privacy Policy',alternates:{canonical:'/privacy'}}
export default async function Privacy(){const s=await getSettings();return <main className="py-20"><article className="mx-auto max-w-3xl px-4"><h1 className="section-title">Privacy Policy</h1><div className="mt-8"><ManagedContent content={s.privacyContent}/></div></article></main>}
