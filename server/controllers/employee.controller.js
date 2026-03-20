const mongoose = require('mongoose')
const Employee = require('../models/Employee')
const ApiError = require('../utils/ApiError')
const asyncHandler = require('../utils/asyncHandler')

// POST /api/employees
const addEmployee = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    attendance: req.body.attendance,
    salary: req.body.salary
  }

  const created = await Employee.create(payload)
  return res.status(201).json({ success: true, data: created })
})

// GET /api/employees
const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find().sort({ name: 1 }).limit(1000)
  return res.json({ success: true, data: employees })
})

// PATCH /api/employees/:id/attendance
const updateAttendance = asyncHandler(async (req, res) => {
  const { id } = req.params
  if (!mongoose.isValidObjectId(id)) throw new ApiError('Invalid employee id', 400)

  if (req.body.attendance === undefined) {
    throw new ApiError('Missing `attendance` in request body', 400)
  }

  const updated = await Employee.findByIdAndUpdate(
    id,
    { attendance: req.body.attendance },
    { new: true, runValidators: true }
  )

  if (!updated) throw new ApiError('Employee not found', 404)
  return res.json({ success: true, data: updated })
})

module.exports = { addEmployee, getEmployees, updateAttendance }

