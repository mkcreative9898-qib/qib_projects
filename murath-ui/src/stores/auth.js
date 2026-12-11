import { defineStore } from 'pinia'
import { fetchStaff, loginStaff, logoutStaff } from '@/services/auth'

function pickUser(value) {
  if (!value || typeof value !== 'object') return null
  const { id, username, name } = value
  if (id == null || typeof username !== 'string') return null
  return {
    id,
    username,
    name: typeof name === 'string' ? name : username,
  }
}

function redact(text, secret) {
  if (typeof text !== 'string') return ''
  if (!secret || secret.length < 4) return text
  const cleaned = text.split(secret).join('').trim()
  return cleaned || 'The server rejected this sign-in.'
}

function describeAuthError(error, action, secret = '') {
  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return `The Murath server did not respond in time, so you were not ${action}.`
    }
    return `The Murath server is not reachable, so you were not ${action}.`
  }

  const { status, data } = error.response

  if (status === 401) {
    if (typeof data?.detail === 'string') return redact(data.detail, secret)
    return action === 'signed in'
      ? 'Those staff credentials were not accepted.'
      : 'This staff session is no longer valid.'
  }

  if (status === 403) {
    return 'The server refused this request. A Django CSRF check may have failed.'
  }

  if (data && typeof data === 'object') {
    if (typeof data.detail === 'string') return redact(data.detail, secret)
    const parts = Object.entries(data)
      .filter(([key]) => key !== 'password' && key !== 'password_hash' && key !== 'token')
      .map(([key, value]) => {
        if (Array.isArray(value)) return `${key}: ${value.map((item) => redact(String(item), secret)).join(' ')}`
        if (typeof value === 'string') return `${key}: ${redact(value, secret)}`
        return ''
      })
      .filter(Boolean)
    if (parts.length) return parts.join(' ')
  }

  return `The server returned an error (${status}).`
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    user: null,
    status: 'idle',
    error: '',
  }),
  getters: {
    isSignedIn: (state) => Boolean(state.token && state.user),
  },
  actions: {
    async login(username, password) {
      this.status = 'sending'
      this.error = ''
      try {
        const { data } = await loginStaff(username, password)
        const user = pickUser(data?.user)
        if (!data || typeof data.token !== 'string' || !data.token || !user) {
          this.status = 'error'
          this.error = 'The server did not return a staff session.'
          return false
        }
        this.token = data.token
        this.user = user
        const confirmed = await this.refresh()
        if (!confirmed) return false
        this.status = 'idle'
        return true
      } catch (error) {
        this.token = ''
        this.user = null
        this.status = 'error'
        this.error = describeAuthError(error, 'signed in', password)
        return false
      }
    },
    async logout() {
      this.status = 'sending'
      this.error = ''
      try {
        await logoutStaff()
        this.token = ''
        this.user = null
        this.status = 'idle'
        return true
      } catch (error) {
        this.status = 'error'
        this.error = describeAuthError(error, 'signed out')
        if (error?.response?.status === 401) {
          this.token = ''
          this.user = null
        }
        return false
      }
    },
    async refresh() {
      if (!this.token) return true
      try {
        const { data } = await fetchStaff()
        const user = pickUser(data)
        if (user) this.user = user
        return true
      } catch (error) {
        if (error?.response?.status === 401) {
          this.token = ''
          this.user = null
          this.status = 'error'
          this.error = describeAuthError(error, 'signed in')
          return false
        }
        return true
      }
    },
  },
})
