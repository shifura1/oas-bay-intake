import { createRouter, createWebHistory } from "vue-router"

import Intake from "../views/Intake.vue"
import Bays from "../views/bays.vue"
import Jobs from "../views/jobs.vue"
import Parts from "../views/parts.vue"

import Reports from "../views/reports.vue"
import { useUserStore } from '../stores/user'

const router = createRouter({
    history: createWebHistory(),
    routes:[
    {
        path: '/',
        redirect: '/intake'
    },
    {
        path: '/intake',
        component: Intake
    },
    {
        path: '/bays',
        component: Bays
    },

    {
      path: '/parts',
      component: Parts,
      meta: { roles: ['Manager'] }
    },
    {
        path: '/jobs/:plate',
        component: Jobs
    },
    {
      path: '/reports',
      component: Reports,
      meta: { roles: ['Manager'] }
    },
    // {
    //     path: '/:pathMatch(.*)*',
    //     name: 'NotFound',
    //     component: NotFound
    // }
]
});
router.beforeEach((to, from, next) => {
  const user = useUserStore()

  if (to.meta.roles && !to.meta.roles.includes(user.role)) {
    next('/bays')
  } else {
    next()
  }
})

export default router;