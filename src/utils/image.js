export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&auto=format&fit=crop'

export function imageUrl(url) {
  if (!url) return FALLBACK_IMAGE
  if (/^(https?:|data:|blob:)/i.test(url)) return url
  if (url.startsWith('/images/')) return url
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5012/api'
  const host = apiBase.replace(/\/api\/?$/, '')
  return url.startsWith('/') ? `${host}${url}` : `${host}/${url}`
}

export function handleImageError(e) {
  if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE
}
