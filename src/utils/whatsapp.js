import { formatINR } from './currency'

const number = () => {
  try {
    const settings = JSON.parse(localStorage.getItem('site_settings') || '{}')
    return settings.whatsapp || '919892494688'
  } catch {
    return '919892494688'
  }
}

export function openWhatsApp(message) {
  window.open(`https://wa.me/${number()}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

export function packageInquiryMsg(service) {
  return `Hello BookMyCareMate!\n\nI am interested in:\n\n*Service:* ${service.title}\n*Duration:* ${service.duration}\n*Starting Price:* ${formatINR(service.price)}\n\nPlease share availability and details.`
}

export function destinationQuotationMsg(category) {
  return `Hello BookMyCareMate! I need information about ${category.name || category.title || 'your medical services'}. Please contact me.`
}

export function bookingConfirmMsg(service, form) {
  return `Hello BookMyCareMate!\n\n*New Care Request*\n\n*Service:* ${service.title}\n*Patient/Contact:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Preferred Date:* ${form.date || 'Flexible'}\n*Notes:* ${form.notes || 'None'}\n\nPlease confirm availability.`
}

export function contactInquiryMsg(form) {
  return `Hello BookMyCareMate!\n\n*Website Inquiry*\n*Name:* ${form.name}\n*Phone:* ${form.phone || ''}\n*Email:* ${form.email || ''}\n*Subject:* ${form.subject || 'Healthcare inquiry'}\n*Message:* ${form.message || ''}`
}
