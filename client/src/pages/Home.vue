<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import SiteLayout from '../layouts/SiteLayout.vue'
import { ArrowRight, Users, Landmark, HeartHandshake } from 'lucide-vue-next'

const api = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const youthMp = ref({
  fullName: 'Emmanuel Apodi',
  title: 'Youth Member of Parliament',
  imageUrl: '/images/youth-mp-emmanuel-apodi.jpg',
  welcomeMessage: ''
})
const messageLoadFailed = ref(false)

onMounted(async () => {
  try {
    const { data } = await axios.get(`${api}/youth-mp`)
    if (data) youthMp.value = { ...youthMp.value, ...data }
  } catch {
    messageLoadFailed.value = true
  }
})
</script>

<template>
  <SiteLayout>

    <!-- Hero -->
    <section class="relative isolate min-h-[620px] overflow-hidden bg-institutional-900 text-white">
      <div class="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(30,26,63,.98)_0%,rgba(30,26,63,.88)_55%,rgba(30,26,63,.55)_100%),url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center"></div>
      <div class="container-site flex min-h-[620px] items-center py-20">
        <div class="max-w-3xl">
          <p class="eyebrow text-gold-400">A voice for youth in Jaman South</p>
          <h1 class="font-display text-5xl leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            Empowering Young Voices. Building Responsible Leaders.
          </h1>
          <p class="mt-6 max-w-2xl text-lg leading-8 text-white/85">
            Advancing youth leadership, advocacy, participation and community development
            across Jaman South Constituency.
          </p>
          <div class="mt-9 flex flex-wrap gap-4">
            <RouterLink to="/get-involved" class="btn-primary">Get Involved <ArrowRight :size="18" /></RouterLink>
            <RouterLink to="/about" class="btn-outline">Learn About Us</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Three pillars -->
    <section class="border-b border-stone-200 bg-white">
      <div class="container-site grid divide-y divide-stone-200 md:grid-cols-3 md:divide-x md:divide-y-0">
        <div class="flex gap-4 py-7 md:px-6 md:first:pl-0">
          <Users class="shrink-0 text-gold-500" />
          <div>
            <p class="font-bold text-institutional-900">Youth Leadership</p>
            <p class="mt-1 text-sm text-stone-600">Developing credible and accountable young leaders.</p>
          </div>
        </div>
        <div class="flex gap-4 py-7 md:px-6">
          <Landmark class="shrink-0 text-gold-500" />
          <div>
            <p class="font-bold text-institutional-900">Youth Advocacy</p>
            <p class="mt-1 text-sm text-stone-600">Representing youth priorities in community decisions.</p>
          </div>
        </div>
        <div class="flex gap-4 py-7 md:px-6">
          <HeartHandshake class="shrink-0 text-gold-500" />
          <div>
            <p class="font-bold text-institutional-900">Community Impact</p>
            <p class="mt-1 text-sm text-stone-600">Working together for inclusive local development.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Youth MP welcome -->
    <section class="section-pad bg-stone-100">
      <div class="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div class="flex h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-institutional-900 sm:h-[500px]">
          <img
            :src="youthMp.imageUrl || '/images/youth-mp-emmanuel-apodi.jpg'"
            :alt="youthMp.fullName ? `Portrait of ${youthMp.fullName}` : 'Youth Member of Parliament portrait'"
            class="h-full w-full object-cover object-[center_20%]"
            @error="$event.target.src = '/images/youth-mp-emmanuel-apodi.jpg'"
          />
        </div>
        <div>
          <p class="eyebrow">{{ youthMp.welcomeMessage ? 'A message from the Youth MP' : 'Meet the Youth MP' }}</p>
          <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl lg:text-5xl">
            {{ youthMp.fullName || 'Youth Member of Parliament' }}
          </h2>
          <p v-if="youthMp.title" class="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold-500">
            {{ youthMp.title }}
          </p>
          <div class="mt-4 h-1 w-16 rounded-full bg-gold-500"></div>
          <p v-if="youthMp.welcomeMessage" class="mt-6 whitespace-pre-line text-base leading-8 text-stone-600 sm:text-lg sm:text-justify">
            {{ youthMp.welcomeMessage }}
          </p>
          <p v-else class="mt-6 text-[15px] leading-7 text-stone-600 sm:text-base sm:leading-8 sm:text-justify">
            Emmanuel Apodi is a distinguished alumnus of the University for Development Studies (UDS),
            Nyankpala Campus, where he graduated with top honours in Biotechnology and Molecular Biology.
            He is currently a Mastercard Foundation Scholar pursuing a Master of Arts in Computing in
            Education at the American University of Beirut, and serves as the Youth Member of Parliament
            for Jaman South Constituency, championing youth development, mentorship and civic engagement.
          </p>
          <RouterLink to="/leadership#youth-mp" class="btn-primary mt-6">
            Read Full Biography <ArrowRight :size="18" />
          </RouterLink>
        </div>
      </div>
    </section>

  </SiteLayout>
</template>
