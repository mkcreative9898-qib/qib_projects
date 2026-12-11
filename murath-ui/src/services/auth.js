import api from '@/api/client'
import { ensureCsrf } from '@/services/resources'

/**
 * Staff auth. The password is sent once in the login body and is not stored.
 *
 * POST /api/auth/login/
 *   JSON { "username": string, "password": string }
 *   200 { "token": string, "user": { "id", "username", "name" } }
 *   401 when the staff user is missing, inactive, or the password does not match
 *
 * POST /api/auth/logout/
 *   Authorization: Bearer <token>
 *   200 or 204, no required body
 *
 * GET /api/auth/me/
 *   Authorization: Bearer <token>
 *   200 { "id", "username", "name" }
 *   401 when the token is missing or not valid
 *
 * `username` may be the staff username or an email. The JSON key is always "username".
 */
export const authPaths = {
  login: '/api/auth/login/',
  logout: '/api/auth/logout/',
  me: '/api/auth/me/',
}

export async function loginStaff(username, password) {
  await ensureCsrf()
  return api.post(authPaths.login, { username, password }, { skipAuth: true })
}

export async function logoutStaff() {
  await ensureCsrf()
  return api.post(authPaths.logout)
}

export function fetchStaff() {
  return api.get(authPaths.me)
}
