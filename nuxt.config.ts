// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxtjs/i18n',
  ],

  devtools: { enabled: true },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Nuxt 4 Professional Boilerplate',
      meta: [
        { name: 'description', content: 'A professional Nuxt 4 boilerplate with best practices' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // Private keys (only available server-side)
    apiSecret: process.env.API_SECRET || '',

    // Public keys (exposed to client)
    public: {
      apiBase: process.env.API_BASE_URL || 'http://localhost:3000/api',
      appName: process.env.APP_NAME || 'Nuxt 4 Boilerplate',
    },
  },

  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-12-12',

  vite: {
    vue: {
      script: {
        defineModel: true,
        propsDestructure: true,
      },
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
    shim: false,
  },

  i18n: {
    locales: [
      {
        code: 'en',
        file: 'en.json',
        name: 'English',
      },
      {
        code: 'pt',
        file: 'pt.json',
        name: 'Português',
      },
    ],
    lazy: true,
    langDir: 'locales',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
  },

  image: {
    format: ['webp', 'avif'],
    quality: 80,
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
    exposeConfig: false,
    viewer: true,
  },
})
