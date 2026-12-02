const router=require('express').Router()
const {VolunteerApplication}=require('../models/Generic')
const {auth,authorize}=require('../middleware/auth')
router.post('/',async(req,res,next)=>{try{const {fullName,email,interest,motivation}=req.body;if(!fullName||!email||!interest||!motivation)return res.status(400).json({message:'Please complete all required fields'});res.status(201).json(await VolunteerApplication.create(req.body))}catch(e){next(e)}})
router.get('/',auth,authorize('super_admin','administrator','editor'),async(req,res,next)=>{try{res.json(await VolunteerApplication.find().sort({createdAt:-1}).limit(200))}catch(e){next(e)}})
module.exports=router
