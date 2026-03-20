const express = require('express')
const {
  addProductionRecord,
  getProductionData
} = require('../controllers/production.controller')

const router = express.Router()

// POST /api/production
router.post('/', addProductionRecord)

// GET /api/production?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/', getProductionData)

module.exports = router

