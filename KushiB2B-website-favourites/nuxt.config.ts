// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Beyond Invitation - Premium Wedding Cards & Invitation Boxes',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          hid: 'description',
          name: 'description',
          content: 'B2B platform for premium wedding cards, invitation boxes and wedding stationery. Wholesale pricing for retailers, event planners and distributors.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  runtimeConfig: {
    // Private keys (only available server-side)
    frappeApiSecret: process.env.FRAPPE_API_SECRET || '',
    frappeApiKey: process.env.FRAPPE_API_KEY || '',

    public: {
      // Public keys (exposed to client)
      // frappeApiUrl: process.env.FRAPPE_API_URL || 'http://localhost:8000',
      frappeApiUrl: process.env.FRAPPE_API_URL || 'https://erp.techinsight-ai.com',
      appUrl: process.env.APP_URL || 'http://localhost:3000'
    }
  },

  routeRules: {
    '/api/method/**': {
      proxy: (process.env.FRAPPE_API_URL || 'https://erp.techinsight-ai.com') + '/api/method/**'
    }
  }
})
