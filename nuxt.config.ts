// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@builder.io/sdk-vue/nuxt', '@nuxtjs/html-validator'],
  devtools: { enabled: true },
  css: ['@builder.io/sdk-vue/css'],
  runtimeConfig: {
    public: {
      builderApiKey: process.env.BUILDER_API_KEY
    }
  }
})

