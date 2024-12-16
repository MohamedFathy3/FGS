// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  ssr: true,
  devtools: { enabled: true },
  tiptap: {
    prefix: 'Tiptap',
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        moduleResolution: 'bundler',
      },
    },
  },
  pinia: {
    autoImports: ['defineStore'],
  },
  experimental: {
    emitRouteChunkError: 'automatic',
    sharedPrerenderData: true,
    typedPages: true,
  },
  runtimeConfig: {
    public: {
      appUrl: process.env.APP_URL ?? 'https://freight-gate.com',
      apiUrl: process.env.API_URL ?? 'https://api.freight-gate.com',
      description: 'Freight Gate specializes in international transportation and freight forwarding, leveraging years of industry experience and a global network of agents. We provide efficient and cost-effective logistics solutions for import and export to and from Egypt, ensuring customer satisfaction through tailored services.',
      keywords:
          'freight forwarding, international transportation, logistics solutions, import export Egypt, global logistics, shipping services, cost-effective logistics, freight gate, transportation Egypt, logistics Egypt, freight forwarding services, international freight, Egypt shipping solutions',
    },
  },
  build: {
    transpile: ['@vuepic/vue-datepicker'],
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  nitro: {
    routeRules: {
      '/backend/**': {
        proxy: `${process.env.API_URL ?? 'https://api.freight-gate.com'}/**`,
      },
    },
    compressPublicAssets: true,
  },
  routeRules: {
    '/dashboard/**': { ssr: false },
  },
  css: ['@/assets/css/main.scss'],
  modules: ['nuxt-lodash', '@pinia/nuxt', '@nuxt/eslint', 'nuxt-icon', '@nuxt/image', 'nuxt-swiper', 'nuxt-headlessui', '@morev/vue-transitions/nuxt', 'nuxt-tiptap-editor'],
  image: {
    inject: true,
    quality: 65,
    format: ['webp'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },
  imports: {
    dirs: ['./stores'],
  },
  app: {
    buildAssetsDir: '/fgs/',
    rootId: '__fgs_app',
    head: {
      title: process.env.APP_NAME ?? 'Freight Gate',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'en',
        dir: 'ltr',
      },
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  headlessui: {
    prefix: 'Headless',
  },
  postcss: {
    plugins: {
      'postcss-import': {},
      'postcss-advanced-variables': {},
      'tailwindcss/nesting': {},
      'tailwindcss': {},
      'autoprefixer': {},
    },
  },
})
