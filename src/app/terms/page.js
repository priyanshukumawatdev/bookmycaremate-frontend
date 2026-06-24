import ManagedContent from '@/components/next/ManagedContent'
import { getSettings } from '@/lib/site'
export const metadata={title:'Terms and Conditions',alternates:{canonical:'/terms'}}
export default async function Terms(){const s=await getSettings();return <main className="py-20"><article className="mx-auto max-w-3xl px-4"><h1 className="section-title">Terms and Conditions</h1><div className="mt-8"><ManagedContent content={s.termsContent}/></div></article></main>}
