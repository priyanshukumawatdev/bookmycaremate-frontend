import { getSettings } from '@/lib/site'

export const metadata = {
  title: 'Home Healthcare FAQ',
  description: 'Answers about booking home nurses, caregivers, mother and baby care, elder care, lab tests, doctor visits, and physiotherapy.',
  alternates: { canonical: '/faq' },
}

export default async function FAQPage() {
  const settings = await getSettings()

  return (
    <main className="py-20">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="section-title text-center">{settings.faqPageTitle}</h1>
        <div className="mt-10 space-y-4">
          {(settings.faqs || []).map(({ question, answer, category }) => (
            <details data-reveal key={question} className="rounded-2xl border bg-white p-5">
              <summary className="cursor-pointer font-bold">
                {question}
                <span className="ml-2 text-xs font-normal text-primary">{category}</span>
              </summary>
              <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </main>
  )
}
