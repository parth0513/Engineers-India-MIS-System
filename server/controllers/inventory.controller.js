const mongoose = require('mongoose')
const Inventory = require('../models/Inventory')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

// POST /api/inventory
const addItem = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    itemName: req.body.itemName ? String(req.body.itemName).trim() : undefined,
    unit: req.body.unit ? String(req.body.unit).trim() : undefined,
    status: req.body.status ? String(req.body.status).toLowerCase() : undefined
  }

  const created = await Inventory.create(payload)
  return res.status(201).json({ success: true, data: created })
})

// GET /api/inventory
const getAllItems = asyncHandler(async (req, res) => {
  const items = await Inventory.find().sort({ itemName: 1 })
  return res.json({ success: true, data: items })
})

// PATCH /api/inventory/:id/quantity
const updateQuantity = asyncHandler(async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) throw new ApiError('Invalid inventory id', 400)

  const update = {
    quantity: req.body.quantity,
    status: req.body.status ? String(req.body.status).toLowerCase() : undefined,
    lastUpdated: new Date()
  }

  // Remove undefined fields to avoid overwriting with `undefined`.
  Object.keys(update).forEach((k) => update[k] === undefined && delete update[k])

  const updated = await Inventory.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true
  })

  if (!updated) throw new ApiError('Inventory item not found', 404)
  return res.json({ success: true, data: updated })
})

// DELETE /api/inventory/:id
const deleteItem = asyncHandler(async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) throw new ApiError('Invalid inventory id', 400)

  const deleted = await Inventory.findByIdAndDelete(id)
  if (!deleted) throw new ApiError('Inventory item not found', 404)
  return res.json({ success: true, data: deleted })
})

module.exports = { addItem, getAllItems, updateQuantity, deleteItem }

