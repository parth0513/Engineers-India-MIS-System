const express = require('express')
const { authenticateJWT, authorizeRoles } = require('../middleware/auth.middleware')
const {
  addItem,
  getAllItems,
  updateQuantity,
  deleteItem
} = require('../controllers/inventory.controller')

const router = express.Router()

// POST /api/inventory -> add item
router.post('/', authenticateJWT, authorizeRoles(['admin', 'manager']), addItem)

// GET /api/inventory -> get all items
router.get('/', authenticateJWT, authorizeRoles(['admin', 'manager']), getAllItems)

// PATCH /api/inventory/:id/quantity -> update quantity
router.patch(
  '/:id/quantity',
  authenticateJWT,
  authorizeRoles(['admin', 'manager']),
  updateQuantity
)

// DELETE /api/inventory/:id -> delete item
router.delete('/:id', authenticateJWT, authorizeRoles(['admin']), deleteItem)

module.exports = router

