import { getBlogs, getServices, site } from '@/lib/site'

export default async function sitemap() {
  const routes = ['', '/services', '/about', '/contact', '/booking', '/blogs', '/faq', '/privacy', '/terms', '/refund', '/payment']
  const [services, blogs] = await Promise.all([getServices(), getBlogs()])

  return [
    ...routes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : 0.8,
    })),
    ...services.map((service) => ({
      url: `${site.url}/services/${service._id}`,
      lastModified: service.updatedAt ? new Date(service.updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
    ...blogs.map((blog) => ({
      url: `${site.url}/blogs/${blog.slug || blog._id}`,
      lastModified: blog.updatedAt ? new Date(blog.updatedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.75,
    })),
  ]
}
