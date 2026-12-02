import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../pages/Home.vue') },
  { path: '/about', name: 'about', component: () => import('../pages/About.vue') },
  { path: '/leadership', name: 'leadership', component: () => import('../pages/Leadership.vue') },
  { path: '/programs', name: 'programs', component: () => import('../pages/Programs.vue') },
  { path: '/news', name: 'news', component: () => import('../pages/News.vue') },
  { path: '/partnerships', name: 'partnerships', component: () => import('../pages/Partnerships.vue') },
  { path: '/contact', name: 'contact', component: () => import('../pages/Contact.vue') },
  { path: '/get-involved', name: 'involved', component: () => import('../pages/GetInvolved.vue') },
  { path: '/gallery', name: 'gallery', component: () => import('../pages/Gallery.vue') },
  { path: '/admin/login', name: 'admin-login', component: () => import('../pages/admin/Login.vue') },
  { path: '/admin', name: 'admin', component: () => import('../pages/admin/Dashboard.vue'), meta: { auth: true } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFound.vue') }
]

const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })

router.beforeEach((to) => {
  if (to.meta.auth && !localStorage.getItem('yp_token')) return { name: 'admin-login' }
})

export default router
