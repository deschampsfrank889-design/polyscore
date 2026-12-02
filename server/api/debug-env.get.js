export default defineEventHandler((event) => {
  const rc = useRuntimeConfig(event)
  return {
    allowedOrigins: rc.allowedOrigins,        // not secret, fine to show
    hasRelayerKey: !!rc.relayerPrivateKey,    // booleans only for secrets
    hasRedis: !!rc.redisUrl,
    vaultAddress: rc.public.vaultAddress,
  }
})
//khbhjbn jnjk