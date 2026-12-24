<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">Media Gallery</p><h1 class="font-display text-5xl">Moments of impact</h1></div></section>

  <section class="section-pad">
    <div class="container-site">
      <p class="eyebrow text-gold-400">Football Tournament</p>
      <h2 class="font-display text-4xl mb-6">Highlights from the Youth MPs Football Tournament</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <img v-for="n in 6" :key="n" class="h-72 w-full rounded-xl object-cover" :src="`/images/gallery/football-tournament-${n}.jpg`" alt="Youth MPs Football Tournament highlight" @error="($event.target).style.display='none'"/>
      </div>
    </div>
  </section>

  <section class="section-pad">
    <div class="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <img v-for="n in 6" :key="n" class="h-72 w-full rounded-xl object-cover" :src="`https://images.unsplash.com/photo-${n % 2 ? '1529156069898-49953e39b3ac' : '1517048676732-d65bc937f952'}?auto=format&fit=crop&w=700&q=80`" alt="Placeholder Youth Parliament activity"/>
    </div>
  </section>
</SiteLayout></template>
