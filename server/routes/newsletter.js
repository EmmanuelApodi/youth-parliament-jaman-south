const router=require('express').Router()
const crypto=require('crypto')
const {NewsletterSubscriber}=require('../models/Generic')
router.post('/',async(req,res,next)=>{try{const {email,consent}=req.body;if(!email||consent!==true)return res.status(400).json({message:'A valid email and consent are required'});const subscriber=await NewsletterSubscriber.findOneAndUpdate({email:String(email).trim().toLowerCase()},{email:String(email).trim().toLowerCase(),consent:true,unsubscribeToken:crypto.randomBytes(24).toString('hex')},{upsert:true,new:true,runValidators:true});res.status(201).json({message:'Subscription confirmed',id:subscriber._id})}catch(e){next(e)}})
module.exports=router
