const express = require('express')
const { seedSampleData } = require('../controllers/dev.controller')

const router = express.Router()

// POST /api/dev/seed
router.post('/seed', seedSampleData)

module.exports = router

