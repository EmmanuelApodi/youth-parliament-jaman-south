<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-20 text-white">
      <div class="container-site">
        <p class="eyebrow text-gold-400">About the institution</p>
        <h1 class="font-display text-5xl text-white">About Youth Parliament</h1>
        <p class="mt-5 max-w-2xl text-lg text-white/75">
          A credible platform for youth leadership, advocacy and accountable community participation.
        </p>
      </div>
    </section>

    <section class="section-pad">
      <div class="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow">Our identity</p>
          <h2 class="heading">Youth leadership with purpose.</h2>
          <p class="mt-6 leading-8 text-stone-600">
            Youth Parliament – Jaman South Constituency provides young people with a structured platform
            to engage local issues, develop leadership capacity and contribute constructively to
            constituency development.
          </p>
          <p class="mt-4 leading-8 text-stone-600">
            We connect youth with opportunities, institutions and partners that support education,
            enterprise, advocacy and community development across our communities.
          </p>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 content-start">
          <article class="card p-6">
            <p class="eyebrow">Mission</p>
            <h3 class="font-display text-xl text-institutional-900 mt-2">Our Mission</h3>
            <p class="mt-3 text-sm leading-7 text-stone-600 text-justify">
              To empower and equip young people in Jaman South with leadership skills, civic education
              and advocacy opportunities through active democratic participation, in alignment with the
              vision and objectives of Youth Parliament Ghana.
            </p>
          </article>
          <article class="card p-6">
            <p class="eyebrow">Vision</p>
            <h3 class="font-display text-xl text-institutional-900 mt-2">Our Vision</h3>
            <p class="mt-3 text-sm leading-7 text-stone-600 text-justify">
              To become a leading platform for youth empowerment, democratic participation and
              leadership development, producing responsible young citizens who contribute meaningfully
              to national development.
            </p>
          </article>
          <article class="card p-6 sm:col-span-2">
            <p class="eyebrow">Core Values</p>
            <ul class="mt-3 grid grid-cols-2 gap-3 text-sm font-semibold text-institutional-900">
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Integrity</li>
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Accountability</li>
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Inclusivity</li>
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Service</li>
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Civic Participation</li>
              <li class="flex items-center gap-2"><span class="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"></span>Youth Development</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section-pad bg-institutional-900 text-white">
      <div class="container-site text-center">
        <p class="eyebrow text-gold-400">Be part of the movement</p>
        <h2 class="font-display text-3xl sm:text-4xl mx-auto max-w-2xl">
          Your participation strengthens Jaman South.
        </h2>
        <div class="mt-8 flex justify-center gap-4 flex-wrap">
          <RouterLink to="/get-involved" class="btn-primary">Get Involved</RouterLink>
          <RouterLink to="/contact" class="btn-outline">Contact Us</RouterLink>
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
