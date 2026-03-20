const path = require('path')
const dotenvPath = path.resolve(__dirname, '..', '.env')
require('dotenv').config({ path: dotenvPath })

const app = require('./app')
const { connectDB } = require('./config/db')

const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI

async function startServer() {
  if (!MONGODB_URI) {
    throw new Error('Missing `MONGODB_URI` in .env')
  }

  await connectDB(MONGODB_URI)

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${PORT}`)
  })
}

startServer().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', err.message)
  process.exit(1)
})

