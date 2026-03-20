const express = require('express')
const cors = require('cors')

const healthRoutes = require('./routes/health.routes')
const authRoutes = require('./routes/auth.routes')
const inventoryRoutes = require('./routes/inventory.routes')
const productionRoutes = require('./routes/production.routes')
const salesRoutes = require('./routes/sales.routes')
const employeeRoutes = require('./routes/employee.routes')
const dashboardRoutes = require('./routes/dashboard.routes')
const devRoutes = require('./routes/dev.routes')
const { notFound, errorHandler } = require('./middleware/errorHandler')

const app = express()

app.use(
  cors({
    origin: true,
    credentials: true
  })
)
app.use(express.json())

// API routes
app.use('/api', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/inventory', inventoryRoutes)
app.use('/api/production', productionRoutes)
app.use('/api/sales', salesRoutes)
app.use('/api/employees', employeeRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/dev', devRoutes)

// 404 + error handling
app.use(notFound)
app.use(errorHandler)

module.exports = app

