<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">Media Gallery</p><h1 class="font-display text-5xl">Moments of impact</h1></div></section>

  <section class="section-pad">
    <div class="container-site grid items-center gap-12 lg:grid-cols-2">
      <div class="flex h-[480px] items-center justify-center overflow-hidden rounded-2xl bg-stone-100">
        <img
          src="/images/events/football-tournament-flyer.jpg"
          alt="Youth MPs Football Tournament flyer"
          class="h-full w-full object-cover"
          @error="($event.target).style.display='none'"
        />
      </div>
      <div>
        <p class="eyebrow text-gold-400">Past Event</p>
        <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl">Youth MPs Football Tournament</h2>
        <p class="mt-6 leading-8 text-stone-600">A community football tournament organized to bring young people together through sport, fellowship and civic engagement across Jaman South Constituency.</p>
      </div>
    </div>
  </section>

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
