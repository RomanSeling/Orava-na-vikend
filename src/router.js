import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('./views/HomeView.vue'),
      meta: { title: 'Tvoj víkend začína tu' },
    },
    {
      path: '/miesta',
      name: 'explore',
      component: () => import('./views/ExploreView.vue'),
      meta: { title: 'Objav Oravu' },
    },
    {
      path: '/miesta/:id',
      name: 'place',
      component: () => import('./views/PlaceView.vue'),
      props: true,
      meta: { title: 'Detail miesta' },
    },
    {
      path: '/plan',
      name: 'plan',
      component: () => import('./views/PlanView.vue'),
      meta: { title: 'Môj plán' },
    },
    {
      path: '/oblubene',
      name: 'favorites',
      component: () => import('./views/FavoritesView.vue'),
      meta: { title: 'Obľúbené miesta' },
    },
    {
      path: '/o-projekte',
      name: 'about',
      component: () => import('./views/AboutView.vue'),
      meta: { title: 'O projekte a zdroje' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('./views/NotFoundView.vue'),
      meta: { title: 'Stránka sa nenašla' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path === from.path) return false
    return { top: 0 }
  },
})
router.afterEach((to) => {
  document.title = `${to.meta.title} | Orava na Víkend`
})
export default router
