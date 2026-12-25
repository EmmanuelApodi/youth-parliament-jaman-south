<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import SiteLayout from '../layouts/SiteLayout.vue'
import { ArrowRight, Users, Landmark, HeartHandshake, CalendarDays } from 'lucide-vue-next'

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

    <!-- Who we are -->
    <section class="section-pad">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow">Who we are</p>
          <h2 class="heading">A platform for participation, purpose and progress.</h2>
          <p class="mt-6 leading-8 text-stone-600">
            Youth Parliament – Jaman South Constituency is designed to amplify the voices of young
            people, nurture leadership, and encourage meaningful civic participation across our communities.
          </p>
          <p class="mt-4 leading-8 text-stone-600">
            We connect youth with opportunities, institutions and partners that support education,
            enterprise, advocacy and community development.
          </p>
          <RouterLink to="/about" class="btn-primary mt-8">Discover Our Story <ArrowRight :size="18" /></RouterLink>
        </div>
        <div class="relative">
          <div class="flex h-[480px] items-center justify-center rounded-2xl bg-institutional-900 text-white shadow-xl">
            <div class="text-center px-10">
              <p class="font-display text-3xl leading-tight">Youth Parliament</p>
              <p class="mt-2 text-sm font-semibold uppercase tracking-widest text-gold-400">Jaman South Constituency</p>
            </div>
          </div>
          <div class="absolute -bottom-6 -left-4 max-w-[230px] rounded-xl bg-gold-500 p-5 text-institutional-900 shadow-xl sm:left-[-24px]">
            <p class="font-display text-3xl">Together</p>
            <p class="mt-1 text-sm font-semibold">We shape a stronger constituency.</p>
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

    <!-- Upcoming activities -->
    <section class="section-pad bg-institutional-900 text-white">
      <div class="container-site">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow text-gold-400">Take part</p>
            <h2 class="font-display text-4xl">Upcoming activities</h2>
          </div>
          <RouterLink to="/programs" class="text-sm font-bold text-gold-400">View all programs →</RouterLink>
        </div>
        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <article
            v-for="item in [
              { title: 'Youth Dialogue Session', date: 'Date to be confirmed', kind: 'Advocacy' },
              { title: 'Community Leadership Workshop', date: 'Date to be confirmed', kind: 'Capacity Building' },
              { title: 'Constituency Outreach', date: 'Date to be confirmed', kind: 'Community' }
            ]"
            :key="item.title"
            class="rounded-xl border border-white/10 bg-white/5 p-6"
          >
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <CalendarDays :size="16" /> {{ item.kind }}
            </div>
            <h3 class="mt-5 font-display text-2xl">{{ item.title }}</h3>
            <p class="mt-3 text-sm text-white/65">{{ item.date }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-pad">
      <div class="container-site text-center">
        <p class="eyebrow">Be part of the movement</p>
        <h2 class="heading mx-auto max-w-3xl">
          Your ideas, leadership and participation can help shape Jaman South.
        </h2>
        <div class="mt-8 flex justify-center gap-4 flex-wrap">
          <RouterLink to="/get-involved" class="btn-primary">Join the Work</RouterLink>
          <RouterLink to="/contact" class="rounded-md border border-institutional-900 px-5 py-3 text-sm font-bold text-institutional-900">
            Contact Us
          </RouterLink>
        </div>
      </div>
    </section>

  </SiteLayout>
</template>
