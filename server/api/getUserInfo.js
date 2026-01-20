export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig()

    try {
        return await $fetch(`${config.public.backend_address}/clients`) || []
    } catch (e) {
        return []
    }
})