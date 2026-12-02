const router=require('express').Router()
const {PartnershipEnquiry}=require('../models/Generic')
const {auth,authorize}=require('../middleware/auth')
const {sendEmail}=require('../services/email')
router.post('/',async(req,res,next)=>{try{const {organizationName,contactName,email,phone='',partnershipType,subject,message}=req.body;if(!organizationName||!contactName||!email||!partnershipType||!subject||!message)return res.status(400).json({message:'Please complete all required fields'});const item=await PartnershipEnquiry.create({organizationName,contactName,email,phone,partnershipType,subject,message});const notification=await sendEmail({to:process.env.ADMIN_NOTIFICATION_EMAIL||process.env.BREVO_SENDER_EMAIL,subject:`Partnership enquiry: ${organizationName}`,html:`<h2>Partnership enquiry</h2><p><b>Organization:</b> ${organizationName}</p><p><b>Contact:</b> ${contactName}</p><p><b>Email:</b> ${email}</p><p><b>Type:</b> ${partnershipType}</p><p>${message}</p>`});res.status(201).json({message:'Enquiry submitted',emailAccepted:notification.accepted,id:item._id})}catch(e){next(e)}})
router.get('/',auth,authorize('super_admin','administrator','editor'),async(req,res,next)=>{try{res.json(await PartnershipEnquiry.find().sort({createdAt:-1}).limit(200))}catch(e){next(e)}})
module.exports=router
