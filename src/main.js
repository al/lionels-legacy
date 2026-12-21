import '/src/assets/stylesheets/index.css'

import { createGtm } from '@gtm-support/vue-gtm'
import { InferSeoMetaPlugin, TemplateParamsPlugin } from '@unhead/vue/plugins'
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { restoreRedirectPath, routes, scrollBehavior } from './router'

// vite-ssg renders each route to HTML at build time, and in the browser mounts the app as usual.
export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app, head, router }) => {
  head.use(InferSeoMetaPlugin())
  head.use(TemplateParamsPlugin)

  if (import.meta.env.SSR) {
    return
  }

  restoreRedirectPath(router)

  const gtmId = import.meta.env.VITE_GTM_ID
  if (gtmId) {
    app.use(
      createGtm({
        id: gtmId,
        vueRouter: router,
      })
    )
  }
})
