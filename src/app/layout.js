import './globals.css'
import Header from '@/components/next/Header'
import Footer from '@/components/next/Footer'
import MotionLayer from '@/components/next/MotionLayer'
import { getServices, getSettings, site } from '@/lib/site'
import { getWebsiteTheme, themeStyle } from '@/lib/themes'

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'BookMyCareMate | Home Healthcare Services in Indore', template: '%s | BookMyCareMate' },
  description: site.description,
  keywords: ['home healthcare services in Indore', 'home nursing care Indore', 'caregiver services Indore', 'mother care at home Indore', 'baby care attendant Indore', 'elder care services Indore', 'doctor home visit Indore', 'lab test at home Indore', 'physiotherapy at home Indore'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_IN', url: site.url, siteName: site.name, title: 'BookMyCareMate Home Healthcare Services', description: site.description, images: ['/images/logo/careforever-brand-logo.png'] },
  twitter: { card: 'summary_large_image', title: 'BookMyCareMate Home Healthcare', description: site.description },
}

export default async function RootLayout({ children }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()])
  const theme = getWebsiteTheme(settings.activeTheme)
  const cityName = settings.currentWorkingCity || 'Indore'
  const schema = {
    '@context': 'https://schema.org', '@type': 'HomeHealthCareService', name: settings.businessName || site.name, url: site.url,
    telephone: settings.phone || site.phone, email: settings.email || site.email,
    address: { '@type': 'PostalAddress', streetAddress: '199, Goyal Vihar', addressLocality: cityName, addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
    areaServed: { '@type': 'City', name: cityName }, description: site.description,
  }
  return <html lang="en" data-theme={theme.id} data-theme-mode={theme.dark ? 'dark' : 'soft'} style={themeStyle(theme)}><body><MotionLayer /><Header settings={settings} services={services} />{children}<Footer settings={settings} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></body></html>
}
