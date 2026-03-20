const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const User = require('../models/User')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

function signToken(user) {
  return jwt.sign(
    {
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      subject: user._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  )
}

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const name = req.body?.name
  const email = req.body?.email
  const password = req.body?.password
  const requestedRole = req.body?.role

  if (!name || !email || !password) {
    throw new ApiError('Missing required fields: name, email, password', 400)
  }

  if (requestedRole && requestedRole !== 'employee') {
    // Public registration is restricted to employees only.
    throw new ApiError('Only employee role is allowed for public registration', 400)
  }

  const role = 'employee'

  const existing = await User.findOne({ email: String(email).toLowerCase().trim() })
  if (existing) throw new ApiError('Email already in use', 409)

  const created = await User.create({
    name: String(name).trim(),
    email: String(email).toLowerCase().trim(),
    password: String(password),
    role
  })

  return res.status(201).json({
    success: true,
    data: {
      id: created._id,
      name: created.name,
      email: created.email,
      role: created.role
    }
  })
})

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const email = req.body?.email
  const password = req.body?.password

  if (!email || !password) {
    throw new ApiError('Missing required fields: email, password', 400)
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password')
  if (!user) throw new ApiError('Invalid credentials', 401)

  // bcrypt compare against stored hash.
  const ok = await bcrypt.compare(String(password), user.password)
  if (!ok) throw new ApiError('Invalid credentials', 401)

  const token = signToken(user)

  return res.json({
    success: true,
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    }
  })
})

module.exports = { register, login }

