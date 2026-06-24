'use client'

import { useEffect } from 'react'
import { site } from '@/lib/site'

export default function BlogViewTracker({ blogId }) {
  useEffect(() => {
    if (!blogId) return
    const key = `careforever-blog-view-${blogId}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    fetch(`${site.api}/blogs/${blogId}/view`, { method: 'POST', keepalive: true }).catch(() => {})
  }, [blogId])

  return null
}
