const API_BASE = '/api'

function getToken() {
  return localStorage.getItem('access')
}

export async function api(endpoint, options = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(url, { ...options, headers })
  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const err = new Error(data.detail || data.message || 'Erreur API')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

// Auth
export const authApi = {
  register: (body) => api('/auth/register/', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => api('/auth/login/', { method: 'POST', body: JSON.stringify(body) }),
  logout: (refresh) => api('/auth/logout/', { method: 'POST', body: JSON.stringify({ refresh }) }),
  refresh: (refresh) => api('/auth/token/refresh/', { method: 'POST', body: JSON.stringify({ refresh }) }),
  me: () => api('/auth/me/'),
}

// Offres
export const offresApi = {
  list: (params) => api('/offres/' + (params ? '?' + new URLSearchParams(params) : '')),
  listActives: () => api('/offres/actives/'),
  get: (id) => api(`/offres/${id}/`),
  create: (body) => api('/offres/', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => api(`/offres/${id}/`, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (id) => api(`/offres/${id}/`, { method: 'DELETE' }),
}

// Candidatures
export const candidaturesApi = {
  list: (params) => api('/candidatures/' + (params ? '?' + new URLSearchParams(params) : '')),
  listMine: () => api('/mes-candidatures/'),
  create: (body) => api('/postuler/', { method: 'POST', body: JSON.stringify(body) }),
  updateStatut: (id, statut) => api(`/candidatures/${id}/`, { method: 'PATCH', body: JSON.stringify({ statut }) }),
}

// Candidats (RH)
export const candidatsApi = {
  list: () => api('/candidats/'),
}
