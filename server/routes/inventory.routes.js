const express = require('express')
const {
  addItem,
  getAllItems,
  updateQuantity,
  deleteItem
} = require('../controllers/inventory.controller')

const router = express.Router()

// POST /api/inventory -> add item
router.post('/', addItem)

// GET /api/inventory -> get all items
router.get('/', getAllItems)

// PATCH /api/inventory/:id/quantity -> update quantity
router.patch('/:id/quantity', updateQuantity)

// DELETE /api/inventory/:id -> delete item
router.delete('/:id', deleteItem)

module.exports = router

