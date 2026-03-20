import api from './api'

export async function fetchHealth() {
  const res = await api.get('/health')
  return res.data
}

