<script setup>import SiteLayout from '../layouts/SiteLayout.vue'</script>
<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-12 text-white">
      <div class="container-site text-center">
        <h1 class="font-display text-5xl sm:text-6xl">Programs and Activities</h1>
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
              <div class="mt-6 space-y-4 leading-8 text-stone-600">
                <p class="font-semibold text-institutional-900">
                  Youth MP's Football Tournament Promotes Unity and Talent in Jaman South
                </p>
                <p>
                  The Office of the Youth Member of Parliament Elect for Jaman South Constituency, in collaboration with Youth Parliament Ghana, successfully organised the Youth MP's Football Tournament on December 19–20, 2026, at Sebreni.
                </p>
                <p>
                  Initiated by Hon. Emmanuel Apodi, the two-day tournament brought together football teams and community members to promote grassroots talent, youth empowerment, peace, unity, and sportsmanship.
                </p>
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
