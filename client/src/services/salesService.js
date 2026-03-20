import api from './api'

export async function createOrder(payload) {
  const res = await api.post('/sales', payload)
  return res.data.data
}

export async function getAllOrders({ from, to } = {}) {
  const params = {}
  if (from) params.from = from
  if (to) params.to = to
  const res = await api.get('/sales', { params })
  return res.data.data
}

export async function updateOrderStatus(id, orderStatus) {
  const res = await api.patch(`/sales/${id}/status`, { orderStatus })
  return res.data.data
}

