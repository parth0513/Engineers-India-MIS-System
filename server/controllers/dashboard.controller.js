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

  // "Active orders" for dashboard widgets.
  // Adjust this list to change which order statuses are treated as active.
  const activeStatuses = ['pending', 'processing', 'shipped']
  const activeOrdersCount = await Sales.countDocuments({
    orderStatus: { $in: activeStatuses }
  })

  const activeOrders = await Sales.find({
    orderStatus: { $in: activeStatuses }
  })
    .sort({ createdAt: -1 })
    .limit(10)
    .select('orderId clientName product quantity totalAmount orderStatus createdAt')

  return res.json({
    success: true,
    data: {
      totalInventoryCount,
      totalProductionToday,
      totalSalesRevenue,
      activeOrdersCount,
      activeOrders,
      productionTodayRange: { start, end }
    }
  })
})

module.exports = { getDashboardSummary }

