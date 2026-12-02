
import { updateAppConfig } from '#app/config'
import { defuFn } from 'defu'

const inlineConfig = {
  "nuxt": {
    "buildId": "6b176294-bf2b-4882-a7e4-03fd1dff9e8c"
  }
}

// Vite - webpack is handled directly in #app/config
if (import.meta.hot) {
  import.meta.hot.accept((newModule) => {
    updateAppConfig(newModule.default)
  })
}

import cfg0 from "/Users/icon/ico/polyscore/app.config.ts"

export default /*@__PURE__*/ defuFn(cfg0, inlineConfig)
