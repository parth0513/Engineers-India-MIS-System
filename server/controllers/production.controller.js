const Production = require('../models/Production')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const { toISODateOnly, getDayRange } = require('../utils/dateUtils')

function parseDateOnly(value) {
  if (!value) return null
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return null
  return toISODateOnly(d)
}

// POST /api/production
const addProductionRecord = asyncHandler(async (req, res) => {
  const {
    machineId,
    productName,
    outputQuantity,
    status
  } = req.body

  const date =
    req.body.date !== undefined && req.body.date !== null
      ? new Date(req.body.date)
      : new Date()

  if (Number.isNaN(date.getTime())) {
    throw new ApiError('Invalid `date` value (expected ISO date)', 400)
  }

  const payload = {
    machineId,
    productName,
    outputQuantity,
    date,
    status: status ? String(status).toLowerCase() : undefined
  }

  const created = await Production.create(payload)
  return res.status(201).json({ success: true, data: created })
})

// GET /api/production?from=YYYY-MM-DD&to=YYYY-MM-DD
const getProductionData = asyncHandler(async (req, res) => {
  const from = parseDateOnly(req.query.from)
  const to = parseDateOnly(req.query.to)

  if (req.query.from && !from) throw new ApiError('Invalid `from` date (expected YYYY-MM-DD)', 400)
  if (req.query.to && !to) throw new ApiError('Invalid `to` date (expected YYYY-MM-DD)', 400)

  let dateFilter = {}
  if (from && to) {
    const end = new Date(to)
    end.setDate(end.getDate() + 1)
    dateFilter = { $gte: from, $lt: end }
  } else if (from) {
    const { start, end } = getDayRange(from)
    dateFilter = { $gte: start, $lt: end }
  } else if (to) {
    const { start, end } = getDayRange(to)
    dateFilter = { $gte: start, $lt: end }
  }

  const filter = Object.keys(dateFilter).length ? { date: dateFilter } : {}

  const items = await Production.find(filter).sort({ date: -1 }).limit(500)
  return res.json({ success: true, data: items })
})

module.exports = { addProductionRecord, getProductionData }

