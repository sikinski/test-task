export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig()
    const body = await readBody(event)

    const response = await $fetch(`${config.public.backend_address}/clients`, {
        method: 'POST',
        body,
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return response
})