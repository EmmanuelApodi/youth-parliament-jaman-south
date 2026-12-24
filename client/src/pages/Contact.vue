<script setup>
import { ref } from 'vue'
import axios from 'axios'
import SiteLayout from '../layouts/SiteLayout.vue'

const api = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const form = ref({ fullName:'', email:'', phone:'', subject:'', message:'' })
const state = ref('')
async function submit(){ state.value='sending'; try { await axios.post(`${api}/contact`, form.value); state.value='sent'; form.value={fullName:'',email:'',phone:'',subject:'',message:''} } catch(e){ state.value=e.response?.data?.message || 'Unable to submit. Please try again.' } }
</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">Contact Us</p><h1 class="font-display text-5xl">Get in touch</h1></div></section>
  <section class="section-pad"><div class="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]"><div><p class="eyebrow">Send a message</p><h2 class="heading">How can we help?</h2><div class="mt-8 space-y-5 text-sm"><p><b class="block text-institutional-900">Official email</b><span>apodiemmanuel335@gmail.com / obengaugustine89@gmail.com</span></p><p><b class="block text-institutional-900">Telephone</b><span>0203856116 / 0242209169</span></p><p><b class="block text-institutional-900">Office location</b><span>Jaman South Constituency, Ghana</span></p></div></div>
  <form class="card p-6 sm:p-8" @submit.prevent="submit"><div class="grid gap-5 sm:grid-cols-2"><label>Full name<input v-model="form.fullName" class="field" required minlength="2"/></label><label>Email address<input v-model="form.email" type="email" class="field" required/></label><label>Phone number<input v-model="form.phone" class="field"/></label><label>Subject<input v-model="form.subject" class="field" required/></label></div><label class="mt-5 block">Message<textarea v-model="form.message" class="field min-h-36" required minlength="10"></textarea></label><button class="btn-primary mt-5" :disabled="state==='sending'">{{ state==='sending'?'Sending…':'Send Message' }}</button><p v-if="state==='sent'" class="mt-4 text-sm font-bold text-institutional-700">Thank you. Your message has been received.</p><p v-else-if="state && state!=='sending'" class="mt-4 text-sm font-bold text-red-700">{{ state }}</p></form></div></section>
</SiteLayout></template>
