const Inventory = require('../models/Inventory')
const Production = require('../models/Production')
const Sales = require('../models/Sales')
const asyncHandler = require('../utils/asyncHandler')
const { getDayRange } = require('../utils/dateUtils')

// GET /api/dashboard
const getDashboardSummary = asyncHandler(async (req, res) => {
  const totalInventoryCount = await Inventory.countDocuments()

  const { start, end } = getDayRange(new Date())
  const productionAgg = await Production.aggregate([
    { $match: { date: { $gte: start, $lt: end } } },
    { $group: { _id: null, total: { $sum: '$outputQuantity' } } }
  ])
  const totalProductionToday = productionAgg?.[0]?.total || 0

  const salesAgg = await Sales.aggregate([
    { $group: { _id: null, total: { $sum: '$totalAmount' } } }
  ])
  const totalSalesRevenue = salesAgg?.[0]?.total || 0

  return res.json({
    success: true,
    data: {
      totalInventoryCount,
      totalProductionToday,
      totalSalesRevenue,
      productionTodayRange: { start, end }
    }
  })
})

module.exports = { getDashboardSummary }

