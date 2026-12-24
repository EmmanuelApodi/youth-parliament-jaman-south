<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template><SiteLayout>
  <section class="bg-institutional-900 py-20 text-white"><div class="container-site"><p class="eyebrow text-gold-400">News & Updates</p><h1 class="font-display text-5xl">Latest from Jaman South</h1></div></section>

  <section class="section-pad">
    <div class="container-site">
      <div class="flex h-[480px] items-center justify-center overflow-hidden rounded-2xl bg-stone-100 mb-10">
        <img
          src="/images/news/image.png"
          alt="News feature image"
          class="h-full w-full object-cover"
          @error="($event.target).style.display='none'"
        />
      </div>
      <div class="grid gap-6 md:grid-cols-3"><article v-for="n in 3" :key="n" class="card p-6"><p class="text-xs font-bold uppercase text-gold-500">Announcement</p><h2 class="mt-3 font-display text-2xl text-institutional-900">Official update title</h2><p class="mt-3 text-sm leading-7 text-stone-600">Published content and news reports will be managed through the administrative dashboard.</p></article></div>
    </div>
  </section>
</SiteLayout></template>
