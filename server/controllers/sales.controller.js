const mongoose = require('mongoose')
const Sales = require('../models/Sales')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { toISODateOnly, getDayRange } = require('../utils/dateUtils')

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

function parseDateOnly(value) {
  if (!value) return null
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return null
  return toISODateOnly(d)
}

// GET /api/sales
const getAllOrders = asyncHandler(async (req, res) => {
  const from = parseDateOnly(req.query.from)
  const to = parseDateOnly(req.query.to)

  if (req.query.from && !from) throw new ApiError('Invalid `from` date (expected YYYY-MM-DD)', 400)
  if (req.query.to && !to) throw new ApiError('Invalid `to` date (expected YYYY-MM-DD)', 400)

  let filter = {}
  if (from && to) {
    const end = new Date(to)
    end.setDate(end.getDate() + 1)
    filter = { createdAt: { $gte: from, $lt: end } }
  } else if (from) {
    filter = { createdAt: { $gte: from } }
  } else if (to) {
    const { start, end } = getDayRange(to)
    filter = { createdAt: { $gte: start, $lt: end } }
  }

  const orders = await Sales.find(filter).sort({ createdAt: -1 }).limit(1000)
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

