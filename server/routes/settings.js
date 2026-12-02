const router = require('express').Router()
const mongoose = require('../models/Generic')
const { auth, authorize } = require('../middleware/auth')
router.get('/', async (req,res,next)=>{try{const rows=await mongoose.OrganizationSettings.find();res.json(Object.fromEntries(rows.map(r=>[r.key,r.value]))) }catch(e){next(e)}})
router.put('/', auth, authorize('super_admin','administrator'), async (req,res,next)=>{try{const entries=Object.entries(req.body);const ops=entries.map(([key,value])=>mongoose.OrganizationSettings.findOneAndUpdate({key}, {key,value}, {upsert:true,new:true}));res.json(await Promise.all(ops))}catch(e){next(e)}})
module.exports=router
