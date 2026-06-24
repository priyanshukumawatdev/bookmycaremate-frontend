'use client'

function WhatsAppIcon() {
  return <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.84 9.84 0 0 0-8.47 14.84L2 22l5.3-1.52A9.96 9.96 0 1 0 12.04 2Zm0 17.95a8.03 8.03 0 0 1-4.1-1.12l-.3-.18-3.14.9.92-3.06-.2-.31a7.93 7.93 0 1 1 6.82 3.77Zm4.4-5.94c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19a7.25 7.25 0 0 1-1.34-1.66c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" /></svg>
}

export default function BlogWhatsAppButton({ article, settings, full = false }) {
  const whatsapp = String(settings.whatsapp || '').replace(/\D/g, '')
  const path = `/blogs/${article.slug || article._id}`
  const message = [
    `Hello ${settings.businessName || 'BookMyCareMate'}!`,
    '',
    'I read this healthcare article and need more guidance:',
    `*Article:* ${article.title}`,
    `*Topic:* ${(article.tags || []).join(', ') || 'Home healthcare'}`,
    `*Article Link:* ${typeof window !== 'undefined' ? `${window.location.origin}${path}` : path}`,
    '',
    'Please contact me about the related service.',
  ].join('\n')

  return <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className={`${full ? 'w-full justify-center py-3' : 'px-4 py-2'} inline-flex items-center gap-2 rounded-full bg-green-500 text-xs font-bold text-white transition hover:bg-green-600`}>
    <WhatsAppIcon /> Ask on WhatsApp
  </a>
}
