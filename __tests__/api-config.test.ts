import { getApiConfig } from "../data/api/config"

describe("api config", () => {
  const originalEnv = process.env
  const setNodeEnv = (value: string): void => {
    ;(process.env as Record<string, string | undefined>)["NODE_ENV"] = value
  }

  beforeEach(() => {
    process.env = { ...originalEnv }
  })

  afterAll(() => {
    process.env = originalEnv
  })

  it("uses mock mode by default", () => {
    delete process.env.EXPO_PUBLIC_GRINDR_API_MODE
    expect(getApiConfig()).toEqual({ mode: "mock" })
  })

  it("uses dev mode when base url and session id are present", () => {
    setNodeEnv("test")
    process.env.EXPO_PUBLIC_GRINDR_API_MODE = "dev"
    process.env.EXPO_PUBLIC_GRINDR_DEV_BASE_URL = "https://api.dev2.grindr.io"
    process.env.EXPO_PUBLIC_GRINDR_DEV_SESSION_ID = "session-token"
    process.env.EXPO_PUBLIC_GRINDR_DEV_GEOHASH = "dr5ru7v2scus"

    expect(getApiConfig(process.env)).toEqual({
      mode: "dev",
      baseUrl: "https://api.dev2.grindr.io",
      sessionId: "session-token",
      nearbyGeoHash: "dr5ru7v2scus",
    })
  })

  it("uses the default geohash when dev geohash is missing", () => {
    setNodeEnv("test")
    process.env.EXPO_PUBLIC_GRINDR_API_MODE = "dev"
    process.env.EXPO_PUBLIC_GRINDR_DEV_BASE_URL = "https://api.dev2.grindr.io"
    process.env.EXPO_PUBLIC_GRINDR_DEV_SESSION_ID = "session-token"
    delete process.env.EXPO_PUBLIC_GRINDR_DEV_GEOHASH

    expect(getApiConfig(process.env)).toEqual({
      mode: "dev",
      baseUrl: "https://api.dev2.grindr.io",
      sessionId: "session-token",
      nearbyGeoHash: "dr5ru7v2scus",
    })
  })

  it("uses mock mode in production even when dev vars are present", () => {
    setNodeEnv("production")
    process.env.EXPO_PUBLIC_GRINDR_API_MODE = "dev"
    process.env.EXPO_PUBLIC_GRINDR_DEV_BASE_URL = "https://api.dev2.grindr.io"
    process.env.EXPO_PUBLIC_GRINDR_DEV_SESSION_ID = "session-token"
    process.env.EXPO_PUBLIC_GRINDR_DEV_GEOHASH = "dr5ru7v2scus"

    expect(getApiConfig(process.env)).toEqual({ mode: "mock" })
  })
})
