<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-20 text-white">
      <div class="container-site">
        <p class="eyebrow text-gold-400">Programs & Activities</p>
        <h1 class="font-display text-5xl">Engaging, learning and serving.</h1>
        <p class="mt-4 max-w-2xl text-lg text-white/75">
          Discover our initiatives that empower young leaders through sports, community service, and civic engagement.
        </p>
      </div>
    </section>

    <!-- Football Tournament Section -->
    <section class="section-pad bg-stone-50">
      <div class="container-site">
        <div class="grid gap-12 lg:grid-cols-2">
          <!-- Image -->
          <div class="flex items-start justify-center rounded-2xl bg-white p-4">
            <img 
              src="/images/events/football-tournament-flyer.jpg"
              alt="Youth MPs Football Tournament flyer"
              class="max-h-[500px] w-full rounded-lg object-contain shadow-lg"
            />
          </div>
          
          <!-- Title and content that aligns with image top -->
          <div class="flex flex-col">
            <div>
              <p class="eyebrow text-gold-400">Featured Program</p>
              <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl">
                Youth MPs Football Tournament
              </h2>
              <div class="mt-6 leading-8 text-stone-600">
                <!-- Your tournament information will go here -->
                <p>Tournament information coming soon...</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Additional content section below the grid if information overflows -->
        <div class="mt-8 max-w-4xl">
          <!-- More tournament details can go here if needed -->
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
