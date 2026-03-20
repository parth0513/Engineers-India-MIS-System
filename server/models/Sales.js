const mongoose = require('mongoose')

const SalesSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, trim: true, unique: true, minlength: 2 },
    clientName: { type: String, required: true, trim: true, minlength: 2 },
    product: { type: String, required: true, trim: true, minlength: 2 },
    quantity: { type: Number, required: true, min: 1 },
    totalAmount: { type: Number, required: true, min: 0 },
    orderStatus: {
      type: String,
      required: true,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Sales', SalesSchema)

