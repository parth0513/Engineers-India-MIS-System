import api from './api'

export async function addProductionRecord(payload) {
  const res = await api.post('/production', payload)
  return res.data.data
}

export async function getProduction({ from, to } = {}) {
  const params = {}
  if (from) params.from = from
  if (to) params.to = to
  const res = await api.get('/production', { params })
  return res.data.data
}

