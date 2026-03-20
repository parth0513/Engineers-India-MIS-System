const express = require('express')
const { authenticateJWT, authorizeRoles } = require('../middleware/auth.middleware')
const {
  createOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/sales.controller')

const router = express.Router()

// POST /api/sales
router.post('/', authenticateJWT, authorizeRoles(['admin', 'manager']), createOrder)

// GET /api/sales
router.get('/', authenticateJWT, authorizeRoles(['admin', 'manager']), getAllOrders)

// PATCH /api/sales/:id/status
router.patch('/:id/status', authenticateJWT, authorizeRoles(['admin', 'manager']), updateOrderStatus)

module.exports = router

