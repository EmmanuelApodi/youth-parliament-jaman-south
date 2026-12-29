<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-12 text-white">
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
      <div class="container-site">
        <!-- Image and initial content side by side -->
        <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
          <!-- Image -->
          <div class="flex items-center justify-center rounded-2xl bg-white p-4">
            <img 
              src="/images/events/football-tournament-flyer.jpg"
              alt="Youth MPs Football Tournament flyer"
              class="max-h-[500px] w-full rounded-lg object-contain shadow-lg"
            />
          </div>
          
          <!-- Title and opening content -->
          <div class="flex flex-col mt-8">
            <div>
              <p class="eyebrow text-gold-400">Past Event</p>
              <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl">
                Youth MPs Football Tournament
              </h2>
              <div class="mt-6 space-y-4 leading-8 text-stone-600 text-justify">
                <p class="font-semibold text-institutional-900">
                  Youth MP's Football Tournament Promotes Unity and Talent in Jaman South
                </p>
                <p>
                  The Office of the Youth Member of Parliament Elect for Jaman South Constituency, in collaboration with Youth Parliament Ghana, successfully organised the Youth MP's Football Tournament on December 19–20, 2026, at Sebreni.
                </p>
                <p>
                  Initiated by Hon. Emmanuel Apodi, the two-day tournament brought together football teams and community members to promote grassroots talent, youth empowerment, peace, unity, and sportsmanship.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Remaining content spans full width below -->
        <div class="mt-6 max-w-5xl mx-auto space-y-4 leading-8 text-stone-600 text-justify">
          <p>
            The event was graced by Ogyeamansa Nana Kwaku Ferka I (Sebreni Hene) as Guest of Honour, alongside representatives of the Member of Parliament for Jaman South and the Chairman of the Constituency Football Committee, Akwasi Benkai Junior.
          </p>
          <p>
            The tournament provided an exciting platform for young people to showcase their football abilities while strengthening relationships among communities across the constituency.
          </p>
          <p>
            The Office of the Youth MP Elect expresses sincere appreciation to the traditional authorities, dignitaries, participating teams, organisers, volunteers, and supporters for their invaluable contributions towards the success of the event.
          </p>
          <p class="font-medium text-institutional-900">
            Together, we continue to harness the potential of our youth through sports, unity, and community development.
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
