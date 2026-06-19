// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', href: 'https://indeed.design/static/97aaab44096aedcc0f7dfa40a27cbdf0/logo.png' }
      ]
    }
  }
})
