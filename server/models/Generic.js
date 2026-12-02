const mongoose = require('mongoose')
function model(name, fields) {
  return mongoose.models[name] || mongoose.model(name, new mongoose.Schema(fields, { timestamps: true, strict: true }))
}

const baseImage = { imageUrl: String, cloudinaryPublicId: String }
module.exports = {
  OrganizationSettings: model('OrganizationSettings', { key: { type: String, unique: true, required: true }, value: mongoose.Schema.Types.Mixed }),
  YouthMP: model('YouthMP', { fullName: String, title: String, biography: String, welcomeMessage: { type: String, maxlength: 5000 }, vision: String, achievements: [String], socialLinks: mongoose.Schema.Types.Mixed, ...baseImage }),
  Executive: model('Executive', { fullName: { type: String, required: true }, position: String, department: String, biography: String, socialLinks: mongoose.Schema.Types.Mixed, displayOrder: { type: Number, default: 0 }, ...baseImage }),
  CommitteeMember: model('CommitteeMember', { fullName: { type: String, required: true }, position: String, committee: String, biography: String, contact: String, displayOrder: { type: Number, default: 0 }, ...baseImage }),
  Program: model('Program', { title: { type: String, required: true }, description: String, date: Date, time: String, venue: String, status: { type: String, enum: ['upcoming','past','archived'], default: 'upcoming' }, registrationLink: String, highlights: [String], gallery: [mongoose.Schema.Types.Mixed], ...baseImage }),
  NewsArticle: model('NewsArticle', { headline: { type: String, required: true }, slug: { type: String, unique: true }, author: String, category: String, content: String, publishedAt: Date, status: { type: String, enum: ['draft','published','archived'], default: 'draft' }, ...baseImage }),
  GalleryImage: model('GalleryImage', { title: String, category: String, imageUrl: { type: String, required: true }, cloudinaryPublicId: String, altText: String }),
  ContactEnquiry: model('ContactEnquiry', { fullName: { type: String, required: true }, email: { type: String, required: true }, phone: String, subject: { type: String, required: true }, message: { type: String, required: true }, status: { type: String, enum: ['unread','read','resolved'], default: 'unread' } }),
  PartnershipEnquiry: model('PartnershipEnquiry', { organizationName: { type: String, required: true }, contactName: { type: String, required: true }, email: { type: String, required: true }, phone: String, partnershipType: { type: String, required: true }, subject: { type: String, required: true }, message: { type: String, required: true }, status: { type: String, enum: ['unread','read','resolved'], default: 'unread' } }),
  VolunteerApplication: model('VolunteerApplication', { fullName: { type: String, required: true }, email: { type: String, required: true }, phone: String, age: Number, area: String, interest: { type: String, required: true }, skills: String, motivation: { type: String, required: true }, availability: String, status: { type: String, enum: ['new','reviewed','accepted','declined'], default: 'new' } }),
  NewsletterSubscriber: model('NewsletterSubscriber', { email: { type: String, required: true, unique: true, lowercase: true }, consent: { type: Boolean, required: true }, unsubscribeToken: String, subscribedAt: { type: Date, default: Date.now } })
}
