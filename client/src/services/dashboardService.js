import api from './api'

export async function getDashboard() {
  const res = await api.get('/dashboard')
  // Backend returns: { success: true, data: {...} }
  return res.data.data
}

