import { site } from '@/lib/site'
export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/login']},sitemap:`${site.url}/sitemap.xml`,host:site.url}}
