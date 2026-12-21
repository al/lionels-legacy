import PageLayout from '../components/Layout/PageLayout.vue'
import HomePage from '../views/HomePage.vue'
import NotFound from '../views/NotFound.vue'

export const routes = [
  {
    children: [
      {
        component: HomePage,
        name: 'homePage',
        path: '/',
      },
    ],
    component: PageLayout,
    path: '/',
  },
  { path: '/:pathMatch(.*)*', component: NotFound },
]

export const scrollBehavior = function (to, _from, savedPosition) {
  if (to.hash) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const element = document.querySelector(to.hash)
        if (element) {
          const style = window.getComputedStyle(element)
          const scrollMarginTop = parseInt(style.scrollMarginTop, 10) || 0

          resolve({
            behavior: 'smooth',
            el: to.hash,
            top: scrollMarginTop,
          })
        } else {
          resolve({ left: 0, top: 0 })
        }
      }, 300)
    })
  } else if (savedPosition) {
    return savedPosition
  } else {
    return { top: 0 }
  }
}

// The 404 page that GitHub Pages serves for an unknown path saves that path and loads the site's
// root, which then routes to it.
export const restoreRedirectPath = (router) => {
  router.beforeEach((_to, _from, next) => {
    const redirectPath = sessionStorage.getItem('redirectPath')
    if (redirectPath) {
      sessionStorage.removeItem('redirectPath')
      next(redirectPath)
    } else {
      next()
    }
  })
}
