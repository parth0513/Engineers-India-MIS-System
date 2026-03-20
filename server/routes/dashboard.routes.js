const express = require('express')
const { authenticateJWT, authorizeRoles } = require('../middleware/auth.middleware')
const { getDashboardSummary } = require('../controllers/dashboard.controller')

const router = express.Router()

// GET /api/dashboard
router.get('/', authenticateJWT, authorizeRoles(['admin', 'manager']), getDashboardSummary)

module.exports = router

