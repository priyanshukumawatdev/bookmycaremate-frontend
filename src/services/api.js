import axios from 'axios'

const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5012/api'

const api = axios.create({
  baseURL: BACKEND_URL,
  timeout: 15000,
})

export default api
