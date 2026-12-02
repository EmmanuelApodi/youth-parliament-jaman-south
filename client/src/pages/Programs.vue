<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">Programs & Activities</p><h1 class="font-display text-5xl">Engaging, learning and serving.</h1></div></section>
  <section class="section-pad"><div class="container-site"><div class="grid gap-6 md:grid-cols-3"><article v-for="n in 3" :key="n" class="card overflow-hidden"><div class="h-52 bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80')] bg-cover"></div><div class="p-6"><p class="text-xs font-bold uppercase text-gold-500">Upcoming Program</p><h2 class="mt-2 font-display text-2xl text-institutional-900">Program Name</h2><p class="mt-3 text-sm leading-6 text-stone-600">Program details and registration information will appear here.</p></div></article></div></div></section>
</SiteLayout></template>
