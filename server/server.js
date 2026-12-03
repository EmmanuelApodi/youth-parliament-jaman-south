require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')

const port = process.env.PORT || 5000
async function start() {
  if (!process.env.MONGODB_URI) {
    if (process.env.NODE_ENV === 'production') throw new Error('MONGODB_URI is required in production')
    console.warn('MONGODB_URI is not configured; database-backed routes will be unavailable')
  } else {
    await mongoose.connect(process.env.MONGODB_URI)
  }
  if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required in production')
  }
  app.listen(port, () => console.log(`Youth Parliament API listening on port ${port}`))
}
start().catch(err => { console.error('Unable to start API:', err.message); process.exit(1) })
