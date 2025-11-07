const routes = [
  {
    path: '/',
    component: () => import('../pages/LoginPage.vue'),
  },

  {
    path: '/dashboard',
    component: () => import('../pages/DashBoard.vue'),
  },

  {
    path: '/consulta',
    component: () => import('../pages/GridPage.vue'),
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
