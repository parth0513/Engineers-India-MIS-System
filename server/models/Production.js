const mongoose = require('mongoose')

const ProductionSchema = new mongoose.Schema(
  {
    machineId: { type: String, required: true, trim: true, minlength: 2 },
    productName: { type: String, required: true, trim: true, minlength: 2 },
    outputQuantity: { type: Number, required: true, min: 0 },
    date: { type: Date, required: true },
    status: { type: String, required: true, enum: ['planned', 'in_progress', 'completed'], default: 'planned' }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Production', ProductionSchema)

