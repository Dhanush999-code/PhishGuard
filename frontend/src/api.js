import axios from 'axios'

// In development, Vite proxies /api to the local FastAPI server.
export default axios.create({ baseURL: import.meta.env.VITE_API_URL || '' })
