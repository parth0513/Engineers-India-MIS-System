const mongoose = require('mongoose')

const InventorySchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true, trim: true, unique: true, minlength: 2 },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true, minlength: 1 },
    status: { type: String, required: true, enum: ['low', 'normal'], default: 'normal' },
    lastUpdated: { type: Date, required: true, default: Date.now }
  },
  { timestamps: true }
)

// Keep `lastUpdated` in sync with document updates that touch inventory.
InventorySchema.pre('save', function (next) {
  if (this.isModified('quantity') || this.isModified('status')) {
    this.lastUpdated = new Date()
  }
  next()
})

module.exports = mongoose.model('Inventory', InventorySchema)

