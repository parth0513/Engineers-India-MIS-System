const bcrypt = require('bcrypt')
const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      validate: {
        validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: (props) => `${props.value} is not a valid email`
      }
    },
    // Stored as a bcrypt hash (see pre('save'))
    password: { type: String, required: true, minlength: 8, select: false },
    role: {
      type: String,
      required: true,
      enum: ['admin', 'manager', 'employee']
    }
  },
  { timestamps: true }
)

UserSchema.pre('save', async function preSave(next) {
  try {
    // Only hash when the password is new/changed.
    if (!this.isModified('password')) return next()

    const saltRounds = 10
    this.password = await bcrypt.hash(this.password, saltRounds)
    return next()
  } catch (err) {
    return next(err)
  }
})

UserSchema.methods.verifyPassword = async function verifyPassword(plaintext) {
  return bcrypt.compare(plaintext, this.password)
}

module.exports = mongoose.model('User', UserSchema)

