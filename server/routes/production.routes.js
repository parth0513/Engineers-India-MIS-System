const express = require('express')
const { authenticateJWT, authorizeRoles } = require('../middleware/auth.middleware')
const {
  addProductionRecord,
  getProductionData
} = require('../controllers/production.controller')

const router = express.Router()

// POST /api/production
router.post('/', authenticateJWT, authorizeRoles(['admin', 'manager']), addProductionRecord)

// GET /api/production?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/', authenticateJWT, authorizeRoles(['admin', 'manager']), getProductionData)

module.exports = router

