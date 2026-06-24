import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

const DEFAULT = {
  businessName: 'BookMyCareMate',
  tagline: 'Trusted healthcare at your doorstep.',
  phone: '+91 98924 94688',
  phone2: '',
  phone3: '',
  whatsapp: '919892494688',
  email: 'care@careforever.in',
  address: 'Mumbai, Maharashtra, India',
  logoUrl: '/images/logo/careforever-brand-logo.png',
  gstNumber: '',
  businessRegistration: 'Professional Home Healthcare Services',
  googleReviews: '',
  happyTravelers: '1000+',
  securePaymentBadge: 'Verified Care Team',
  customerPhotos: [],
  customerTestimonials: [
    { name: 'Priya S.', location: 'Mumbai', text: 'The nursing attendant was professional, patient, and genuinely caring with our family.', img: '', rating: 5 },
  ],
  facebook: '', instagram: '', linkedin: '', twitter: '', youtube: '',
  heroTitle: 'Compassionate Care, Right At Home',
  heroSubtitle: 'Care that stays with you',
  heroDescription: 'Professional nurses, caregivers, doctors, mother and baby care, physiotherapy, and diagnostic support coordinated with compassion at your doorstep.',
  heroBg: '/uploads/careforever-hero-home-care.png',
  aboutTitle: 'About BookMyCareMate',
  aboutSubtitle: 'Reliable medical and home-care support for every family',
  aboutDescription: 'BookMyCareMate connects families with trained nurses, caregivers, doctors, mother and baby care specialists, physiotherapists, and diagnostic lab services.',
  aboutImage: '/uploads/careforever-care-team.png',
  teamMembers: [],
  stats: [
    { value: '24/7', label: 'Care Support' },
    { value: '1000+', label: 'Families Supported' },
    { value: '100+', label: 'Care Professionals' },
    { value: '7+', label: 'Medical Services' },
  ],
  faqs: [],
  termsContent: '',
  privacyContent: '',
  refundContent: '',
  paymentDetails: '',
  copyrightText: 'Copyright 2026 BookMyCareMate. All Rights Reserved.',
  footerTagline: 'Compassionate care for every stage of life.',
}

const normalize = (data) => {
  if (!data) return data
  return {
    ...data,
    businessName: /trinetra/i.test(data.businessName || '') ? 'BookMyCareMate' : data.businessName,
    tagline: /explore more|travel/i.test(data.tagline || '') ? DEFAULT.tagline : data.tagline,
  }
}

const cached = () => {
  try { return normalize(JSON.parse(localStorage.getItem('site_settings') || 'null')) } catch { return null }
}

export const fetchSettings = createAsyncThunk('settings/fetch', async () => {
  try {
    const res = await api.get(`/settings?_t=${Date.now()}`)
    const data = normalize({ ...DEFAULT, ...(res.data.data || {}) })
    localStorage.setItem('site_settings', JSON.stringify(data))
    return data
  } catch {
    return cached() || DEFAULT
  }
})

const settingsSlice = createSlice({
  name: 'settings',
  initialState: { data: cached() || DEFAULT, loaded: false },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.fulfilled, (state, action) => {
      state.data = action.payload
      state.loaded = true
    })
  },
})

export default settingsSlice.reducer
