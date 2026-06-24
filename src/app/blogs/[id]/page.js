import Link from 'next/link'
import { notFound } from 'next/navigation'
import ManagedContent from '@/components/next/ManagedContent'
import BlogViewTracker from '@/components/next/BlogViewTracker'
import BlogWhatsAppButton from '@/components/next/BlogWhatsAppButton'
import { assetUrl, getBlog, getRelatedBlogs, getSettings } from '@/lib/site'

export async function generateMetadata({ params }) {
  const { id } = await params
  const blog = await getBlog(id)
  return blog
    ? { title: blog.title, description: blog.excerpt, alternates: { canonical: `/blogs/${id}` } }
    : { title: 'Article Not Found' }
}

export default async function BlogDetail({ params }) {
  const { id } = await params
  const [blog, settings] = await Promise.all([getBlog(id), getSettings()])
  if (!blog) notFound()
  const related = await getRelatedBlogs(blog.slug || blog._id, 5)

  return <main>
    <BlogViewTracker blogId={blog.slug || blog._id} />
    <section className="relative bg-[#0c2f3c] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-4xl px-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-teal-300">
          {blog.isTrending && <span className="rounded-full bg-orange-500 px-3 py-1 text-white">Trending</span>}
          <span>{blog.category || 'Health & Wellness'}</span>
          <span>{blog.author || 'BookMyCareMate Medical Team'}</span>
          <span>{blog.views || 0} views</span>
          <span>{blog.readTime || '5 min read'}</span>
        </div>
        <h1 className="mt-5 text-3xl font-bold sm:text-5xl lg:text-6xl">{blog.title}</h1>
        <p className="mt-5 text-base leading-7 text-white/70 sm:text-lg sm:leading-8">{blog.excerpt}</p>
      </div>
    </section>

    <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
      <div className="min-w-0">
        <img src={assetUrl(blog.image)} alt={blog.title} className="mb-8 h-[250px] w-full rounded-3xl object-cover sm:h-[360px] lg:mb-10 lg:h-[420px]" />
        {(blog.tags || []).length > 0 && <div className="mb-8 flex flex-wrap gap-2">
          {blog.tags.map((tag) => <span key={tag} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-primary">{tag}</span>)}
        </div>}
        <ManagedContent content={blog.content} />
      </div>
      <aside className="h-fit min-w-0 rounded-3xl bg-[#f5faf9] p-5 shadow-lg sm:p-6 lg:sticky lg:top-28">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-primary">Need related care?</p>
        <h2 className="mt-3 text-2xl font-bold">Talk to BookMyCareMate</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">Ask our coordinator about healthcare services related to this article.</p>
        <div className="mt-6"><BlogWhatsAppButton article={blog} settings={settings} full /></div>
        <a href={`tel:${settings.phone}`} className="mt-3 block rounded-full border border-primary/20 py-3 text-center text-xs font-bold text-primary">Call {settings.phone}</a>
      </aside>
    </article>

    {related.length > 0 && <section className="bg-[#f5faf9] py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="section-kicker">Continue reading</p><h2 className="section-title mt-3">Related medical articles</h2></div>
          <Link href="/blogs" className="text-sm font-bold text-primary">View all articles →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {related.map((post) => <Link key={post._id} href={`/blogs/${post.slug || post._id}`} className="group overflow-hidden rounded-3xl bg-white shadow-[0_16px_50px_rgba(15,23,42,.07)] transition hover:-translate-y-2">
            <div className="relative h-40 overflow-hidden">
              <img src={assetUrl(post.image)} alt={post.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              {post.isTrending && <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase text-white">Trending</span>}
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-primary">{post.category || 'Health & Wellness'}</p>
              <h3 className="mt-2 line-clamp-3 font-bold leading-6 text-slate-900 group-hover:text-primary">{post.title}</h3>
              <p className="mt-3 text-xs text-slate-500">{post.readTime || '5 min read'}</p>
            </div>
          </Link>)}
        </div>
      </div>
    </section>}
  </main>
}
