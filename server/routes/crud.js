const express = require('express')
const { auth, authorize } = require('../middleware/auth')

function crudRouter(Model) {
  const router = express.Router()
  router.get('/', async (req, res, next) => {
    try { const query = req.query.status ? { status: req.query.status } : {}; res.json(await Model.find(query).sort({ displayOrder: 1, createdAt: -1 }).limit(100)) } catch (err) { next(err) }
  })
  router.get('/:id', async (req, res, next) => {
    try { const item = await Model.findById(req.params.id); if (!item) return res.status(404).json({ message: 'Record not found' }); res.json(item) } catch (err) { next(err) }
  })
  router.post('/', auth, authorize('super_admin','administrator','editor'), async (req, res, next) => {
    try { res.status(201).json(await Model.create(req.body)) } catch (err) { next(err) }
  })
  router.put('/:id', auth, authorize('super_admin','administrator','editor'), async (req, res, next) => {
    try { const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!item) return res.status(404).json({ message: 'Record not found' }); res.json(item) } catch (err) { next(err) }
  })
  router.delete('/:id', auth, authorize('super_admin','administrator'), async (req, res, next) => {
    try { const item = await Model.findByIdAndDelete(req.params.id); if (!item) return res.status(404).json({ message: 'Record not found' }); res.status(204).end() } catch (err) { next(err) }
  })
  return router
}
module.exports = crudRouter
