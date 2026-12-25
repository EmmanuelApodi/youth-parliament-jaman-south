<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-20 text-white">
      <div class="container-site">
        <p class="eyebrow text-gold-400">News & Updates</p>
        <h1 class="font-display text-5xl text-white">Latest from Jaman South</h1>
        <p class="mt-4 max-w-2xl text-lg text-white/75">
          Official announcements, reports and updates from Youth Parliament – Jaman South Constituency.
        </p>
      </div>
    </section>

    <section class="section-pad">
      <div class="container-site">
        <div class="grid gap-6 md:grid-cols-3">
          <article v-for="n in 3" :key="n" class="card p-6">
            <p class="text-xs font-bold uppercase text-gold-500">Announcement</p>
            <h2 class="mt-3 font-display text-2xl text-institutional-900">Official update title</h2>
            <p class="mt-3 text-sm leading-7 text-stone-600">
              Published content and news reports will be managed through the administrative dashboard.
            </p>
          </article>
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
