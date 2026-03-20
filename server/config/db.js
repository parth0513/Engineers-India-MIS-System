const mongoose = require('mongoose')

async function connectDB(uri) {
  mongoose.set('strictQuery', true)
  // Mongoose 8: options are mostly defaults; keep it simple.
  await mongoose.connect(uri)
}

module.exports = { connectDB }

