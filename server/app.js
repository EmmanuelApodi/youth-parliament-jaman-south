const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const morgan = require('morgan')

const app = express()
app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use((req, res, next) => {
  const sanitize = value => {
    if (Array.isArray(value)) return value.map(sanitize)
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value)
        .filter(([key]) => !key.startsWith('$') && !key.includes('.'))
        .map(([key, nested]) => [key, sanitize(nested)]))
    }
    return typeof value === 'string' ? value.trim() : value
  }
  if (req.body) req.body = sanitize(req.body)
  next()
})
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }))

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', require('./routes/auth'))
app.use('/api/settings', require('./routes/settings'))
app.use('/api/youth-mp', require('./routes/youthMp'))
app.use('/api/executives', require('./routes/executives'))
app.use('/api/committee-members', require('./routes/committeeMembers'))
app.use('/api/programs', require('./routes/programs'))
app.use('/api/news', require('./routes/news'))
app.use('/api/gallery', require('./routes/gallery'))
app.use('/api/contact', require('./routes/contact'))
app.use('/api/partnerships', require('./routes/partnerships'))
app.use('/api/volunteers', require('./routes/volunteers'))
app.use('/api/newsletter', require('./routes/newsletter'))
app.use('/api/dashboard', require('./routes/dashboard'))

app.use((req, res) => res.status(404).json({ message: 'Route not found' }))
app.use((err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') console.error(err)
  res.status(err.status || 500).json({ message: err.status ? err.message : 'An unexpected server error occurred' })
})

module.exports = app
