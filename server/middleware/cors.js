export default defineEventHandler((event) => {
  if (!getRequestURL(event).pathname.startsWith('/api/')) return

  const origins = String(useRuntimeConfig(event).allowedOrigins || '')
    .split(',').map((s) => s.trim()).filter(Boolean)
  const origin = getRequestHeader(event, 'origin')

  removeResponseHeader(event, 'Access-Control-Allow-Origin')
  if (origin && origins.includes(origin)) {
    setResponseHeaders(event, {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    })
  }

  if (event.method === 'OPTIONS') return sendNoContent(event, 204)
})