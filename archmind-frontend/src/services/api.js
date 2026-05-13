import axios from 'axios'

// ─── Axios instance ────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

// Attach Bearer token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  login:   (data) => api.post('/auth/login', data),
  logout:  ()     => api.post('/auth/logout'),
  me:      ()     => api.get('/auth/me'),
  register:(data) => api.post('/auth/register', data),
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export const dashboardAPI = {
  getStats:    () => api.get('/dashboard/stats'),
  getActivity: () => api.get('/dashboard/activity'),
}

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projectsAPI = {
  list:   ()           => api.get('/projects'),
  show:   (id)         => api.get(`/projects/${id}`),
  create: (data)       => api.post('/projects', data),
  update: (id, data)   => api.put(`/projects/${id}`, data),
  delete: (id)         => api.delete(`/projects/${id}`),
  members:(id)         => api.get(`/projects/${id}/members`),
  addMember:(id, data) => api.post(`/projects/${id}/members`, data),
}

// ─── Analyses ─────────────────────────────────────────────────────────────────
export const analysesAPI = {
  list:   (projectId)  => api.get(`/projects/${projectId}/analyses`),
  run:    (projectId, data) => api.post(`/projects/${projectId}/analyses`, data),
  show:   (id)         => api.get(`/analyses/${id}`),
  history:()           => api.get('/analyses/history'),
}

// ─── Rules ────────────────────────────────────────────────────────────────────
export const rulesAPI = {
  list:   (projectId)  => api.get(`/projects/${projectId}/rules`),
  create: (projectId, data) => api.post(`/projects/${projectId}/rules`, data),
  update: (id, data)   => api.put(`/rules/${id}`, data),
  delete: (id)         => api.delete(`/rules/${id}`),
}

// ─── Users / Developers ───────────────────────────────────────────────────────
export const usersAPI = {
  list:   () => api.get('/users'),
  invite: (data) => api.post('/users/invite', data),
}

export default api
