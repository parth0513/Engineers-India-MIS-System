const express = require('express')
const { authenticateJWT, authorizeRoles } = require('../middleware/auth.middleware')
const {
  addEmployee,
  getEmployees,
  updateAttendance
} = require('../controllers/employee.controller')

const router = express.Router()

// POST /api/employees
router.post('/', authenticateJWT, authorizeRoles(['admin']), addEmployee)

// GET /api/employees
router.get('/', authenticateJWT, authorizeRoles(['admin']), getEmployees)

// PATCH /api/employees/:id/attendance
router.patch('/:id/attendance', authenticateJWT, authorizeRoles(['admin']), updateAttendance)

module.exports = router

