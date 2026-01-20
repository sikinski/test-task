// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: false },

    css: ['@/assets/styles/index.sass'],

    modules: ['@pinia/nuxt'],

    components: [
        { path: '~/components/UI', prefix: 'ui' },
        '~/components',
    ],

    runtimeConfig: {
        public: {
            backend_address: process.env.BACKEND_ADDRESS,
        }
    },
})
