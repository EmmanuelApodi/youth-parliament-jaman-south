<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">Leadership</p><h1 class="font-display text-5xl">Executive Leadership</h1></div></section>
  <section class="section-pad"><div class="container-site"><div class="grid gap-6 md:grid-cols-3"><article v-for="n in 6" :key="n" class="card overflow-hidden"><div class="h-64 bg-gradient-to-br from-stone-200 to-stone-300"><div class="grid h-full place-items-center text-5xl font-black text-institutional-900/20">YP</div></div><div class="p-6"><p class="eyebrow">Executive Position</p><h2 class="font-display text-2xl text-institutional-900">Executive Profile {{ n }}</h2><p class="mt-3 text-sm text-stone-600">Official biography pending publication.</p></div></article></div></div></section>
</SiteLayout></template>
