function notFound(req, res) {
  res.status(404).json({
    message: `Not found: ${req.originalUrl}`
  })
}

function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error(err)

  if (err && err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => ({
      path: e.path,
      message: e.message
    }))

    return res.status(400).json({
      success: false,
      message: err.message || 'Validation failed',
      details
    })
  }

  if (err && err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid value for ${err.path}`
    })
  }

  if (err && err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate key error',
      details: err.keyValue
    })
  }

  const status = err.statusCode || err.status || 500

  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    details: err.details
  })
}

module.exports = { notFound, errorHandler }

