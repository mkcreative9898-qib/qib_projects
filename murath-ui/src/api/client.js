import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

/**
 * Axios client for the Django API.
 * Sends cookies (session and csrftoken) and the X-CSRFToken header Django expects.
 * withXSRFToken is required when the Vite origin and the API origin differ by port.
 */
const api = axios.create({
  baseURL,
  withCredentials: true,
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
  withXSRFToken: true,
  timeout: 20000,
  headers: {
    Accept: 'application/json',
  },
})

export function readCookie(name) {
  const prefix = `${name}=`
  const match = document.cookie.split('; ').find((row) => row.startsWith(prefix))
  return match ? decodeURIComponent(match.slice(prefix.length)) : ''
}

let readAuthToken = () => ''

/** Pinia registers this so the token stays in the store, not in this module. */
export function bindAuthToken(reader) {
  readAuthToken = typeof reader === 'function' ? reader : () => ''
}

api.interceptors.request.use((config) => {
  const method = (config.method || 'get').toLowerCase()
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const csrf = readCookie('csrftoken')
    if (csrf) {
      config.headers['X-CSRFToken'] = csrf
    }
  }
  if (!config.skipAuth) {
    const authToken = readAuthToken()
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`
    }
  }
  return config
})

export default api
