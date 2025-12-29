export default defineNuxtConfig({
  compatibilityDate: '2025-12-29',
  devtools: { enabled: true },
  
  modules: ['@nuxtjs/i18n'],
  
  i18n: {
    locales: [
      {
        code: 'ar',
        name: 'العربية',
        file: 'ar.json',
        dir: 'rtl'
      },
      {
        code: 'en',
        name: 'English',
        file: 'en.json',
        dir: 'ltr'
      }
    ],
    langDir: 'locales',
    defaultLocale: 'ar',
    strategy: 'no_prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'ar'
    }
  },
  
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Arabic:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap'
        }
      ]
    }
  },

  runtimeConfig: {
    backendApiUrl: process.env.BACKEND_API_URL || 'http://localhost:3001',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api'
    }
  },

  css: ['~/assets/css/dga.css']
})

