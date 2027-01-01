const API = '/api'

export function getToken() {
  return localStorage.getItem('token')
}
export function setSession(token, user) {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}
export function clearSession() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
export function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    return null
  }
}

export async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(API + path, { ...options, headers })

  if (res.status === 401) {
    clearSession()
    throw new Error('Unauthorized')
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`)
  return data
}

export const apiClient = {
  login: (username, password) => api('/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  me: () => api('/me'),
  stats: () => api('/stats'),
  school: () => api('/school'),
  admissions: {
    submit: (payload) => api('/admissions', { method: 'POST', body: JSON.stringify(payload) }),
    list: () => api('/admissions'),
    updateStatus: (id, status) => api(`/admissions/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
    remove: (id) => api(`/admissions/${id}`, { method: 'DELETE' }),
  },
  notices: {
    list: () => api('/notices'),
    create: (payload) => api('/notices', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => api(`/notices/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => api(`/notices/${id}`, { method: 'DELETE' }),
  },
  gallery: {
    list: () => api('/gallery'),
    create: (payload) => api('/gallery', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => api(`/gallery/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => api(`/gallery/${id}`, { method: 'DELETE' }),
  },
  users: {
    list: () => api('/users'),
    create: (payload) => api('/users', { method: 'POST', body: JSON.stringify(payload) }),
    remove: (id) => api(`/users/${id}`, { method: 'DELETE' }),
  },
  updateSchool: (payload) => api('/school', { method: 'PUT', body: JSON.stringify(payload) }),
  contactMessages: {
    list: () => api('/contact-messages'),
    remove: (id) => api(`/contact-messages/${id}`, { method: 'DELETE' }),
  },
  trash: {
    list: () => api('/trash'),
    restore: (payload) => api('/restore', { method: 'POST', body: JSON.stringify(payload) }),
    permanentDelete: (payload) => api('/permanent-delete', { method: 'DELETE', body: JSON.stringify(payload) }),
  },
  changePassword: (currentPassword, newPassword) => api('/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }),
  attendance: {
    list: () => api('/attendance'),
    submit: (payload) => api('/attendance', { method: 'POST', body: JSON.stringify(payload) }),
    updateStatus: (id, status) => api(`/attendance/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
    remove: (id) => api(`/attendance/${id}`, { method: 'DELETE' }),
  },
}