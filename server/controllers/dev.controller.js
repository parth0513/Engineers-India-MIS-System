const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')
const User = require('../models/User')
const Inventory = require('../models/Inventory')
const Production = require('../models/Production')
const Sales = require('../models/Sales')
const Employee = require('../models/Employee')
const { toISODateOnly, getDayRange } = require('../utils/dateUtils')

const SEEDED = {
  inventory: [
    { itemName: 'Gear Shaft', quantity: 1200, unit: 'pcs', status: 'normal' },
    { itemName: 'Bolts', quantity: 80, unit: 'pcs', status: 'low' },
    { itemName: 'Lubricant Oil', quantity: 250, unit: 'liters', status: 'normal' }
  ],
  production: [
    {
      machineId: 'M-001',
      productName: 'Gear Shaft',
      outputQuantity: 220,
      status: 'completed'
    },
    {
      machineId: 'M-002',
      productName: 'Bolts',
      outputQuantity: 600,
      status: 'completed'
    }
  ],
  sales: [
    {
      orderId: 'ORD-1001',
      clientName: 'ABC Pvt Ltd',
      product: 'Gear Shaft',
      quantity: 10,
      totalAmount: 250000,
      orderStatus: 'delivered'
    },
    {
      orderId: 'ORD-1002',
      clientName: 'XYZ Industries',
      product: 'Bolts',
      quantity: 500,
      totalAmount: 150000,
      orderStatus: 'processing'
    },
    {
      orderId: 'ORD-1003',
      clientName: 'MechPro Engineers',
      product: 'Lubricant Oil',
      quantity: 200,
      totalAmount: 80000,
      orderStatus: 'pending'
    }
  ],
  employees: [
    {
      name: 'Ravi Kumar',
      department: 'Production',
      role: 'manager',
      attendance: 92,
      salary: 80000
    },
    {
      name: 'Neha Sharma',
      department: 'Inventory',
      role: 'employee',
      attendance: 88,
      salary: 55000
    }
  ],
  users: [
    {
      name: 'Admin User',
      email: 'admin@engineersindia.com',
      password: 'Admin12345',
      role: 'admin'
    }
  ]
}

// POST /api/dev/seed
const seedSampleData = asyncHandler(async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    throw new ApiError('Seed endpoint is disabled in production', 403)
  }

  const reset =
    req.body?.reset ??
    (typeof req.query.reset === 'string' ? req.query.reset.toLowerCase() === 'true' : true)

  const now = new Date()
  const today = toISODateOnly(now)
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (reset) {
    await Promise.all([
      User.deleteMany({}),
      Inventory.deleteMany({}),
      Production.deleteMany({}),
      Sales.deleteMany({}),
      Employee.deleteMany({})
    ])
  }

  // Use `create` to ensure password hashing middleware runs.
  const createdUsers = await Promise.all(SEEDED.users.map((u) => User.create(u)))

  const createdInventory = await Inventory.insertMany(
    SEEDED.inventory.map((x) => ({
      ...x,
      lastUpdated: new Date()
    }))
  )

  const { start: startToday } = getDayRange(today)
  const productionWithDates = SEEDED.production.map((x, idx) => ({
    ...x,
    date: idx === 0 ? startToday : yesterday
  }))

  const createdProduction = await Production.insertMany(productionWithDates)
  const createdSales = await Sales.insertMany(SEEDED.sales)
  const createdEmployees = await Employee.insertMany(SEEDDED.employees)

  return res.status(201).json({
    success: true,
    data: {
      reset,
      created: {
        users: createdUsers.length,
        inventory: createdInventory.length,
        production: createdProduction.length,
        sales: createdSales.length,
        employees: createdEmployees.length
      },
      ids: {
        users: createdUsers.map((u) => ({ id: u._id, email: u.email, role: u.role })),
        inventory: createdInventory.map((i) => ({
          id: i._id,
          itemName: i.itemName,
          status: i.status
        })),
        production: createdProduction.map((p) => ({
          id: p._id,
          machineId: p.machineId,
          productName: p.productName,
          status: p.status
        })),
        sales: createdSales.map((s) => ({
          id: s._id,
          orderId: s.orderId,
          orderStatus: s.orderStatus
        })),
        employees: createdEmployees.map((e) => ({
          id: e._id,
          name: e.name,
          department: e.department,
          role: e.role
        }))
      }
    }
  })
})

module.exports = { seedSampleData }

