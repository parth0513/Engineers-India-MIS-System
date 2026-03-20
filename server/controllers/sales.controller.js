const mongoose = require('mongoose')
const Sales = require('../models/Sales')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

// POST /api/sales
const createOrder = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    orderStatus: req.body.orderStatus
      ? String(req.body.orderStatus).toLowerCase()
      : undefined
  }

  const created = await Sales.create(payload)
  return res.status(201).json({ success: true, data: created })
})

// GET /api/sales
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Sales.find().sort({ createdAt: -1 }).limit(1000)
  return res.json({ success: true, data: orders })
})

// PATCH /api/sales/:id/status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) throw new ApiError('Invalid sales order id', 400)

  if (!req.body.orderStatus) {
    throw new ApiError('Missing `orderStatus` in request body', 400)
  }

  const updated = await Sales.findByIdAndUpdate(
    id,
    { orderStatus: String(req.body.orderStatus).toLowerCase() },
    { new: true, runValidators: true }
  )

  if (!updated) throw new ApiError('Sales order not found', 404)
  return res.json({ success: true, data: updated })
})

module.exports = { createOrder, getAllOrders, updateOrderStatus }

