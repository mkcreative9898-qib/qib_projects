import { defineStore } from 'pinia'
import { company } from '@/content/site'
import { createInquiry } from '@/services/resources'

function describeApiError(error) {
  const reach = `Please call ${company.phone} or email ${company.email}.`

  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return `The Murath server did not respond in time, so this inquiry was not sent. ${reach}`
    }
    return `The Murath server is not reachable, so this inquiry was not sent. ${reach}`
  }

  const { status, data } = error.response

  if (status === 403) {
    return `The server refused this inquiry. A Django CSRF check may have failed. ${reach}`
  }

  if (data && typeof data === 'object') {
    if (typeof data.detail === 'string') {
      return data.detail
    }
    const parts = Object.entries(data)
      .map(([key, value]) => {
        if (Array.isArray(value)) return `${key}: ${value.join(' ')}`
        if (typeof value === 'string') return `${key}: ${value}`
        return ''
      })
      .filter(Boolean)
    if (parts.length) return parts.join(' ')
  }

  return `The server returned an error (${status}). Your inquiry was not saved. ${reach}`
}

export const useInquiryStore = defineStore('inquiry', {
  state: () => ({
    status: 'idle',
    error: '',
  }),
  actions: {
    async submit(payload) {
      this.status = 'sending'
      this.error = ''
      try {
        await createInquiry(payload)
        this.status = 'sent'
        return true
      } catch (error) {
        this.status = 'error'
        this.error = describeApiError(error)
        return false
      }
    },
    reset() {
      this.status = 'idle'
      this.error = ''
    },
  },
})
