import Link from 'next/link'
import { assetUrl, getBlogs, getSettings } from '@/lib/site'
import BlogWhatsAppButton from '@/components/next/BlogWhatsAppButton'

export const metadata = {
  title: 'Home Healthcare Articles',
  description: 'Helpful BookMyCareMate articles about home nursing, newborn care, elder support, recovery, and physiotherapy.',
  alternates: { canonical: '/blogs' },
}

export default async function BlogsPage() {
  const [articles, settings] = await Promise.all([getBlogs(), getSettings()])

  return (
    <main className="bg-[#f5faf9] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="section-kicker">{settings.businessName} knowledge</p>
          <h1 className="section-title mt-4">{settings.blogsPageTitle}</h1>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              data-reveal
              key={article._id}
              className="overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              <Link href={`/blogs/${article.slug || article._id}`} className="relative block overflow-hidden">
                <img src={assetUrl(article.image)} alt={article.title} className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
                {article.isTrending && <span className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-white">Trending</span>}
              </Link>
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-primary">
                  <span>{article.category || 'Health & Wellness'}</span>
                  <span>{article.views || 0} views · {article.readTime || '5 min read'}</span>
                </div>
                <Link href={`/blogs/${article.slug || article._id}`}><h2 className="mt-3 text-2xl font-bold hover:text-primary">{article.title}</h2></Link>
                <p className="mt-4 line-clamp-3 leading-7 text-slate-600">{article.excerpt}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link href={`/blogs/${article.slug || article._id}`} className="font-bold text-primary">Read article →</Link>
                  <BlogWhatsAppButton article={article} settings={settings} />
                </div>
              </div>
            </article>
          ))}
        </div>
        {articles.length === 0 && (
          <p className="mt-12 text-center text-slate-500">
            No published articles yet. Add them from the admin panel.
          </p>
        )}
      </div>
    </main>
  )
}
