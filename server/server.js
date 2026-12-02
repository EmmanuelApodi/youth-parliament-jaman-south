require('dotenv').config()
const mongoose = require('mongoose')
const app = require('./app')

const port = process.env.PORT || 5000
async function start() {
  if (process.env.MONGODB_URI) await mongoose.connect(process.env.MONGODB_URI)
  app.listen(port, () => console.log(`Youth Parliament API listening on port ${port}`))
}
start().catch(err => { console.error('Unable to start API:', err.message); process.exit(1) })
