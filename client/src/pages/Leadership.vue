<script setup>
import SiteLayout from '../layouts/SiteLayout.vue'

const youthMp = {
  fullName: 'Emmanuel Apodi',
  title: 'Youth Member of Parliament',
  constituency: 'Jaman South Constituency',
  imageUrl: '/images/youth-mp-emmanuel-apodi.jpg',
  bio: [
    'Emmanuel Apodi is a distinguished alumnus of the University for Development Studies (UDS), Nyankpala Campus, where he graduated with top honors in Biotechnology and Molecular Biology. He is currently a Mastercard Foundation Scholar pursuing a Master of Arts in Computing in Education at the American University of Beirut. Beyond academia, Emmanuel serves as the Youth Member of Parliament for the Jaman South Constituency, championing youth development and civic engagement.',
    'Emmanuel’s journey at UDS was defined by a strong commitment to student governance and holistic development. He previously served as the General Secretary of the Biotechnology Students Association of Ghana (BIOSAG), UDS Nyankpala Campus. Notably, he made history as the first-ever Chief Clerk of the UDS Students’ Parliament. Under his stewardship and the team’s exceptional leadership, the Parliament won the prestigious Commonwealth Day Essay Competition organized by the Parliament of Ghana in 2025. Emmanuel was a proud member of the essay-writing team that secured this victory.',
    'He continues to serve in impactful leadership roles, currently holding the positions of Deputy Clerk for the Northern Regional Youth Parliament and General Secretary for the Ghana Students Internship Council, UDS Chapter. He is also the Founder and CEO of AE Scientific Services.',
    'Professionally, Emmanuel is an aspiring bioinformatician dedicated to bridging the gap between traditional biology and modern computational technology. He has completed an International Genomics and Bioinformatics Bootcamp and is currently undergoing a six-month software development training at Dabokpa Technical Institute, Tamale, under the Precision Quality Internship program. His practical experience includes research at the Navrongo Health Research Centre and serving as a Teaching and Research Assistant at UDS, where he mentored undergraduates in Molecular Biology and Biotechnology.',
    'As a dynamic public speaker, Emmanuel has been invited to share his insights on leadership and time management at platforms such as the Endless Impact 1.0 seminar and the Students’ Parliament Orientation. Driven by an unwavering commitment to mentorship, his vision is to establish a Bioinformatics and Genomics Training Hub in Ghana, empowering young scientists with data-driven solutions to address local health and agricultural challenges.'
  ]
}

const operationTeam = [
  {
    id: 'executive-04',
    name: 'Kyere Lovis',
    position: 'Personal Assistant to the Youth MP',
    imageUrl: '/images/executives/executive-04.jpg'
  },
  {
    id: 'executive-10',
    name: 'Obeng Augustine',
    position: 'General Secretary',
    imageUrl: '/images/executives/executive-10.jpg'
  },
  {
    id: 'executive-11',
    name: 'Adinkrah Felix',
    position: 'Deputy Secretary',
    imageUrl: '/images/executives/executive-11.jpg'
  },
  {
    id: 'executive-09',
    name: 'Akayeti Yaw Samuel',
    position: 'Constituency Coordinator',
    imageUrl: '/images/executives/executive-09.jpg'
  },
  {
    id: 'executive-08',
    name: 'Yeboah Eugene',
    position: 'Communications Officer',
    imageUrl: '/images/executives/executive-08.jpg'
  },
  {
    id: 'executive-05',
    name: 'Yeboah Michael',
    position: 'Organizer',
    imageUrl: '/images/executives/executive-05.jpg'
  },
  {
    id: 'executive-06',
    name: 'Asare Bismark',
    position: 'Project Liaison Officer',
    imageUrl: '/images/executives/executive-06.jpg'
  },
  {
    id: 'executive-07',
    name: 'Boadi Emmanuel',
    position: 'Deputy Project Liaison Officer',
    imageUrl: '/images/executives/executive-07.jpg'
  },
  {
    id: 'executive-03',
    name: 'Gyeduah Lawrencia',
    position: "Women's Organizer",
    imageUrl: '/images/executives/executive-03.jpg'
  },
  {
    id: 'executive-01',
    name: 'Damoah Emmanuel',
    position: 'Welfare Officer',
    imageUrl: '/images/executives/executive-01.jpg'
  },
  {
    id: 'executive-12',
    name: 'Rahma Hussein',
    position: 'Chair, Publicity Committee',
    imageUrl: '/images/executives/executive-12.jpg'
  },
  {
    id: 'executive-02',
    name: 'Akayeti Ayine Barnabas',
    position: 'Member, Publicity Committee',
    imageUrl: '/images/executives/executive-02.jpg'
  }
]
</script>

<template>
  <SiteLayout>
    <section class="bg-institutional-900 py-12 text-white">
      <div class="container-site text-center">
        <p class="eyebrow text-gold-400">Leadership</p>
        <h1 class="font-display text-5xl text-white">Executive Leadership</h1>
        <p class="mt-4 mx-auto max-w-2xl text-lg text-white/75">
          Meet the Youth Member of Parliament and the Operation Team serving Jaman South Constituency.
        </p>
      </div>
    </section>

    <section id="youth-mp" class="section-pad bg-stone-100">
      <div class="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-12">
        <div class="flex h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-institutional-900 shadow-xl sm:h-[500px] lg:sticky lg:top-28">
          <img
            :src="youthMp.imageUrl"
            :alt="`Portrait of ${youthMp.fullName}`"
            class="h-full w-full object-cover object-[center_20%]"
          />
        </div>
        <div class="min-w-0">
          <p class="eyebrow">Youth Member of Parliament</p>
          <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl lg:text-5xl">{{ youthMp.fullName }}</h2>
          <p class="mt-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-gold-500">{{ youthMp.constituency }}</p>
          <div class="mt-4 h-1 w-16 rounded-full bg-gold-500"></div>
          <div class="mt-6 space-y-4 font-sans text-[15px] leading-7 text-stone-600 sm:text-base sm:leading-8 text-justify">
            <p v-for="(paragraph, idx) in youthMp.bio" :key="idx">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="operation-team" class="section-pad">
      <div class="container-site">
        <div class="text-center">
          <p class="eyebrow">Executive Committee</p>
          <h2 class="font-display text-3xl font-bold leading-tight text-institutional-900 sm:text-4xl lg:text-5xl">Operation Team</h2>
        </div>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="member in operationTeam" :key="member.id" class="card overflow-hidden">
            <div class="flex aspect-[4/5] items-center justify-center overflow-hidden border-b border-stone-200 bg-stone-100">
              <img
                :src="member.imageUrl"
                :alt="`Portrait of ${member.name}`"
                class="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
            <div class="p-5 text-center">
              <h3 class="font-sans text-lg font-bold leading-snug tracking-tight text-institutional-900">{{ member.name }}</h3>
              <p class="mt-1.5 font-sans text-xs font-semibold uppercase leading-5 tracking-[0.12em] text-gold-500">{{ member.position }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
