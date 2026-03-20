const express = require('express')
const {
  addEmployee,
  getEmployees,
  updateAttendance
} = require('../controllers/employee.controller')

const router = express.Router()

// POST /api/employees
router.post('/', addEmployee)

// GET /api/employees
router.get('/', getEmployees)

// PATCH /api/employees/:id/attendance
router.patch('/:id/attendance', updateAttendance)

module.exports = router

