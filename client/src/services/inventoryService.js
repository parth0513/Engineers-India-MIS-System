import api from './api'

export async function addItem(payload) {
  const res = await api.post('/inventory', payload)
  return res.data.data
}

export async function getAllItems() {
  const res = await api.get('/inventory')
  return res.data.data
}

export async function updateQuantity(id, payload) {
  const res = await api.patch(`/inventory/${id}/quantity`, payload)
  return res.data.data
}

export async function deleteItem(id) {
  const res = await api.delete(`/inventory/${id}`)
  return res.data.data
}

