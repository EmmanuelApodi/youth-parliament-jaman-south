const router = require('express').Router()
const { YouthMP } = require('../models/Generic')
const { auth, authorize } = require('../middleware/auth')
router.get('/', async (req,res,next)=>{try{res.json(await YouthMP.findOne())}catch(e){next(e)}})
router.put('/', auth, authorize('super_admin','administrator'), async(req,res,next)=>{try{res.json(await YouthMP.findOneAndUpdate({},req.body,{upsert:true,new:true,runValidators:true}))}catch(e){next(e)}})
module.exports=router
