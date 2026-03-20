const mongoose = require('mongoose')

const EmployeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    department: { type: String, required: true, trim: true, minlength: 2 },
    role: { type: String, required: true, trim: true, minlength: 1 },
    // Represented as attendance percentage for simplicity.
    attendance: { type: Number, required: true, min: 0, max: 100 },
    salary: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Employee', EmployeeSchema)

