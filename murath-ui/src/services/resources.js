import api, { readCookie } from '@/api/client'

/**
 * Placeholder Django resource paths. Trailing slashes match a typical DRF router.
 *
 * GET  /api/services/         published services
 * GET  /api/services/:id/     one service
 * POST /api/inquiries/        contact inquiry
 * GET  /api/csrf/             sets the csrftoken cookie before a write
 *
 * Inquiry JSON body:
 * { name, email, phone?, service?, message }
 * service slugs: systems | consultations | supplies | graphics
 */
export const resources = {
  services: '/api/services/',
  serviceDetail: (id) => `/api/services/${id}/`,
  inquiries: '/api/inquiries/',
  csrf: '/api/csrf/',
}

export function listServices() {
  return api.get(resources.services)
}

export function getService(id) {
  return api.get(resources.serviceDetail(id))
}

export async function ensureCsrf() {
  try {
    if (!readCookie('csrftoken')) {
      await api.get(resources.csrf)
    }
  } catch (error) {
    if (!error.response) {
      throw error
    }
  }
}

export async function createInquiry(payload) {
  await ensureCsrf()
  return api.post(resources.inquiries, payload)
}
