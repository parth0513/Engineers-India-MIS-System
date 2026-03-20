const Example = require('../models/Example')

async function getHealth(req, res, next) {
  try {
    const exampleCount = await Example.estimatedDocumentCount()
    res.json({
      status: 'ok',
      mongo: { connected: true },
      exampleCount
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { getHealth }

