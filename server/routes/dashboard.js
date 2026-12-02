const router=require('express').Router()
const {auth,authorize}=require('../middleware/auth')
const models=require('../models/Generic')
router.get('/',auth,authorize('super_admin','administrator','editor'),async(req,res,next)=>{try{const [enquiries,partnerships,programs,executives,committeeMembers,volunteers]=await Promise.all([models.ContactEnquiry.countDocuments(),models.PartnershipEnquiry.countDocuments(),models.Program.countDocuments(),models.Executive.countDocuments(),models.CommitteeMember.countDocuments(),models.VolunteerApplication.countDocuments()]);res.json({stats:{enquiries,partnerships,programs,executives,committeeMembers,volunteers}})}catch(e){next(e)}})
module.exports=router
