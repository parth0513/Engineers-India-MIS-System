import api from './api'

export async function addEmployee(payload) {
  const res = await api.post('/employees', payload)
  return res.data.data
}

export async function getEmployees() {
  const res = await api.get('/employees')
  return res.data.data
}

export async function updateAttendance(id, attendance) {
  const res = await api.patch(`/employees/${id}/attendance`, { attendance })
  return res.data.data
}

