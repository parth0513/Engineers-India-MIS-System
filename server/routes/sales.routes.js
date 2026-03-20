const express = require('express')
const {
  createOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/sales.controller')

const router = express.Router()

// POST /api/sales
router.post('/', createOrder)

// GET /api/sales
router.get('/', getAllOrders)

// PATCH /api/sales/:id/status
router.patch('/:id/status', updateOrderStatus)

module.exports = router

