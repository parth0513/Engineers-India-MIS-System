const express = require('express')
const cors = require('cors')

const healthRoutes = require('./routes/health.routes')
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

// 404 + error handling
app.use(notFound)
app.use(errorHandler)

module.exports = app

