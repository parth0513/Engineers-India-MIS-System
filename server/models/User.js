const crypto = require('crypto')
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
    // Stored as a salted hash (see pre('save'))
    password: { type: String, required: true, minlength: 8, select: false },
    role: {
      type: String,
      required: true,
      enum: ['admin', 'manager', 'employee']
    }
  },
  { timestamps: true }
)

UserSchema.pre('save', function (next) {
  const user = this

  // Only hash when the password is new/changed.
  if (!user.isModified('password')) return next()

  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto
    .scryptSync(user.password, salt, 64, 16384, 8, 'sha256')
    .toString('hex')

  // Replace plaintext password with a compact "salt:hash" representation.
  user.password = `${salt}:${hash}`
  return next()
})

UserSchema.methods.verifyPassword = function verifyPassword(plaintext) {
  const [salt, storedHash] = this.password.split(':')
  const hash = crypto
    .scryptSync(plaintext, salt, 64, 16384, 8, 'sha256')
    .toString('hex')
  return storedHash === hash
}

module.exports = mongoose.model('User', UserSchema)

