<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-20 text-white">
      <div class="container-site text-center">
        <p class="eyebrow text-gold-400">Media Gallery</p>
        <h1 class="font-display text-5xl text-white">Moments of impact</h1>
        <p class="mt-4 mx-auto max-w-2xl text-lg text-white/75">
          Photos and highlights from Youth Parliament events and activities across Jaman South.
        </p>
      </div>
    </section>

    <!-- Football Tournament feature -->
    <section class="section-pad bg-stone-100">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2">
        <div class="flex items-center justify-center rounded-2xl bg-white p-4">
          <img 
            src="/images/events/football-tournament-flyer.jpg"
            alt="Youth MPs Football Tournament flyer"
            class="max-h-[500px] w-full rounded-lg object-contain shadow-lg"
          />
        </div>
        <div>
          <p class="eyebrow text-gold-400">Past Event</p>
          <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl">
            Youth MPs Football Tournament
          </h2>
          <p class="mt-6 leading-8 text-stone-600">
            A community football tournament organised to bring young people together through sport,
            fellowship and civic engagement across Jaman South Constituency.
          </p>
        </div>
      </div>
    </section>

    <!-- Tournament photo grid — add real photos to public/images/gallery/ -->
    <section class="section-pad">
      <div class="container-site">
        <p class="eyebrow text-gold-400">Football Tournament</p>
        <h2 class="font-display text-4xl mb-6 text-institutional-900">
          Highlights from the Youth MPs Football Tournament
        </h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <img 
            v-for="n in 9" 
            :key="n" 
            :src="`/images/gallery/football-tournament-${n}.jpg`" 
            :alt="`Youth MPs Football Tournament photo ${n}`"
            class="h-72 w-full rounded-xl object-cover shadow-md hover:shadow-xl transition-shadow cursor-pointer"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
