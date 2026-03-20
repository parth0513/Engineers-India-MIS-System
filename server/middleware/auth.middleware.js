const jwt = require('jsonwebtoken')
const ApiError = require('../utils/ApiError')

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError('Missing authorization token', 401))
  }

  const token = authHeader.split(' ')[1]
  if (!token) return next(new ApiError('Missing authorization token', 401))

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = {
      id: decoded.sub,
      role: decoded.role
    }
    return next()
  } catch (err) {
    return next(new ApiError('Invalid or expired token', 401))
  }
}

function authorizeRoles(allowedRoles) {
  return function (req, res, next) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError('Forbidden', 403))
    }
    return next()
  }
}

module.exports = { authenticateJWT, authorizeRoles }

