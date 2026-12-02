const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const AdminUser = require('../models/AdminUser')

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await AdminUser.findOne({ email: String(email || '').trim().toLowerCase(), active: true })
    if (!user || !(await bcrypt.compare(String(password || ''), user.passwordHash))) return res.status(401).json({ message: 'Invalid email or password' })
    const token = jwt.sign({ sub: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' })
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } })
  } catch (err) { next(err) }
})

router.post('/bootstrap', async (req, res, next) => {
  try {
    if (await AdminUser.countDocuments()) return res.status(403).json({ message: 'An administrator already exists' })
    if (!process.env.BOOTSTRAP_SECRET || req.headers['x-bootstrap-secret'] !== process.env.BOOTSTRAP_SECRET) return res.status(403).json({ message: 'Bootstrap secret required' })
    const { name, email, password } = req.body
    if (!name || !email || String(password || '').length < 12) return res.status(400).json({ message: 'Name, email and a 12-character password are required' })
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await AdminUser.create({ name, email, passwordHash, role: 'super_admin' })
    res.status(201).json({ message: 'First administrator created', user: { id: user._id, email: user.email } })
  } catch (err) { next(err) }
})

module.exports = router
