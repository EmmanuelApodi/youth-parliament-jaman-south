<script setup>
import { ref } from 'vue'
import { Menu, X, Facebook, Instagram, Linkedin, Youtube } from 'lucide-vue-next'

const open = ref(false)
const links = [
  ['Home', '/'], ['About', '/about'], ['Leadership', '/leadership'],
  ['Programs', '/programs'], ['News', '/news'], ['Partnerships', '/partnerships'],
  ['Gallery', '/gallery'], ['Contact', '/contact']
]
</script>

<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-50 border-b border-white/10 bg-institutional-900 text-white shadow-lg">
      <nav class="container-site flex h-20 items-center justify-between" aria-label="Primary navigation">
        <RouterLink to="/" class="flex items-center gap-3" aria-label="Youth Parliament home">
          <img src="/logo.jpg" alt="Youth Parliament logo" class="h-12 w-12 rounded-full object-cover" />
          <div class="leading-tight">
            <span class="block font-display text-sm sm:text-base">Youth Parliament</span>
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-gold-400">Jaman South Constituency</span>
          </div>
        </RouterLink>
        <div class="hidden items-center gap-5 lg:flex">
          <RouterLink v-for="[label, to] in links" :key="to" :to="to" class="text-xs font-semibold text-white/85 transition hover:text-gold-400">{{ label }}</RouterLink>
          <RouterLink to="/get-involved" class="btn-primary ml-2 py-2.5">Get Involved</RouterLink>
        </div>
        <button class="rounded p-2 lg:hidden" @click="open = !open" :aria-expanded="open" aria-label="Toggle navigation">
          <X v-if="open" :size="24" /><Menu v-else :size="24" />
        </button>
      </nav>
      <div v-if="open" class="border-t border-white/10 bg-institutional-900 lg:hidden">
        <div class="container-site flex flex-col py-4">
          <RouterLink v-for="[label, to] in links" :key="to" :to="to" @click="open=false" class="border-b border-white/10 py-3 text-sm">{{ label }}</RouterLink>
          <RouterLink to="/get-involved" @click="open=false" class="mt-4 rounded bg-gold-500 px-4 py-3 text-center text-sm font-bold text-institutional-900">Get Involved</RouterLink>
        </div>
      </div>
    </header>
    <main><slot /></main>
    <footer class="bg-charcoal text-stone-300">
      <div class="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p class="font-display text-xl text-white">Youth Parliament</p>
          <p class="mt-3 text-sm leading-7">Empowering young voices and building responsible leaders for Jaman South.</p>
        </div>
        <div><p class="font-bold text-white">Explore</p><div class="mt-4 flex flex-col gap-3 text-sm"><RouterLink to="/about">About Us</RouterLink><RouterLink to="/leadership">Leadership</RouterLink><RouterLink to="/programs">Programs</RouterLink></div></div>
        <div><p class="font-bold text-white">Get Involved</p><div class="mt-4 flex flex-col gap-3 text-sm"><RouterLink to="/get-involved">Volunteer</RouterLink><RouterLink to="/partnerships">Partner with us</RouterLink><RouterLink to="/contact">Contact us</RouterLink></div></div>
        <div><p class="font-bold text-white">Connect</p><div class="mt-4 flex gap-3"><Facebook/><Instagram/><Youtube/><Linkedin/></div><p class="mt-5 text-sm">Official email: <span class="text-gold-400">apodiemmanuel335@gmail.com / obengaugustine89@gmail.com</span></p><p class="mt-1 text-sm">Telephone: <span class="text-gold-400">0203856116 / 0242209169</span></p></div>
      </div>
      <div class="border-t border-white/10"><div class="container-site flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between"><p>© {{ new Date().getFullYear() }} Youth Parliament, Jaman South Constituency.</p><p>Serving young people with integrity.</p></div></div>
    </footer>
  </div>
</template>
