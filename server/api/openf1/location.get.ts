export default defineEventHandler(async (event) => {
    const query = getQuery(event)

    const sessionKey = query.session_key
    if (!sessionKey) {
        throw createError({
            statusCode: 400,
            statusMessage: 'session_key is required'
        })
    }

    const url = new URL("https://api.openf1.org/v1/location")
    for (const [key, value] of Object.entries(query)) {
        if (value === undefined || value === null) continue

        if (Array.isArray(value)) {
            value.forEach(v => url.searchParams.append(key, String(v)))
        } else {
            url.searchParams.append(key, String(value))
        }
    }
    return await $fetch(url.toString())
})