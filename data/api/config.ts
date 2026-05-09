export type ApiConfig =
  | { mode: "mock" }
  | { mode: "dev"; baseUrl: string; sessionId: string; nearbyGeoHash: string }

export function getApiConfig(env?: NodeJS.ProcessEnv): ApiConfig {
  if (env) {
    return buildApiConfig({
      nodeEnv: env.NODE_ENV,
      apiMode: env.EXPO_PUBLIC_GRINDR_API_MODE,
      baseUrl: env.EXPO_PUBLIC_GRINDR_DEV_BASE_URL,
      sessionId: env.EXPO_PUBLIC_GRINDR_DEV_SESSION_ID,
      nearbyGeoHash: env.EXPO_PUBLIC_GRINDR_DEV_GEOHASH,
    })
  }

  return buildApiConfig({
    nodeEnv: process.env.NODE_ENV,
    apiMode: process.env.EXPO_PUBLIC_GRINDR_API_MODE,
    baseUrl: process.env.EXPO_PUBLIC_GRINDR_DEV_BASE_URL,
    sessionId: process.env.EXPO_PUBLIC_GRINDR_DEV_SESSION_ID,
    nearbyGeoHash: process.env.EXPO_PUBLIC_GRINDR_DEV_GEOHASH,
  })
}

function buildApiConfig(values: {
  nodeEnv: string | undefined
  apiMode: string | undefined
  baseUrl: string | undefined
  sessionId: string | undefined
  nearbyGeoHash: string | undefined
}): ApiConfig {
  if (values.nodeEnv === "production" || values.apiMode !== "dev") {
    return { mode: "mock" }
  }

  const baseUrl = values.baseUrl
  const sessionId = values.sessionId
  if (!baseUrl || !sessionId) {
    return { mode: "mock" }
  }

  // This EXPO_PUBLIC dev session token is accepted only for the local prototype and disabled in production.
  return {
    mode: "dev",
    baseUrl,
    sessionId,
    nearbyGeoHash: values.nearbyGeoHash ?? "dr5ru7v2scus",
  }
}
