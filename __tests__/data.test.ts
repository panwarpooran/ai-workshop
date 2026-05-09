type DataModule = typeof import("../data")

describe("data repository", () => {
  const originalEnv = process.env
  const originalFetch = global.fetch

  function loadData(env: Partial<NodeJS.ProcessEnv> = {}): DataModule {
    jest.resetModules()
    process.env = { ...originalEnv }
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) {
        delete process.env[key]
      } else {
        process.env[key] = value
      }
    }
    return jest.requireActual("../data") as DataModule
  }

  afterEach(() => {
    process.env = { ...originalEnv }
    global.fetch = originalFetch
    jest.resetModules()
  })

  afterAll(() => {
    process.env = originalEnv
    global.fetch = originalFetch
  })

  describe("getProfiles", () => {
    it("returns all profiles", async () => {
      const { getProfiles } = loadData()

      const profiles = await getProfiles()
      expect(profiles.length).toBe(30)
      expect(profiles[0]).toMatchObject({ id: "p001", displayName: "Cedric" })
    })

    it("uses bundled mock profiles by default", async () => {
      const { getProfiles } = loadData({
        EXPO_PUBLIC_GRINDR_API_MODE: undefined,
        EXPO_PUBLIC_GRINDR_DEV_BASE_URL: undefined,
        EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: undefined,
        EXPO_PUBLIC_GRINDR_DEV_GEOHASH: undefined,
      })

      const profiles = await getProfiles()
      expect(profiles.length).toBe(30)
      expect(profiles[0]).toMatchObject({ id: "p001", displayName: "Cedric" })
    })

    it("uses dev cascade profiles when dev mode is configured", async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          items: [
            { type: "partial_profile_v1", data: { profileId: 404, displayName: "Live Dev" } },
          ],
        }),
      }) as unknown as typeof fetch

      const { getProfiles } = loadData({
        NODE_ENV: "test",
        EXPO_PUBLIC_GRINDR_API_MODE: "dev",
        EXPO_PUBLIC_GRINDR_DEV_BASE_URL: "https://api.dev2.grindr.io",
        EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: "session-token",
        EXPO_PUBLIC_GRINDR_DEV_GEOHASH: "dr5ru7v2scus",
      })

      await expect(getProfiles()).resolves.toEqual([
        expect.objectContaining({ id: "404", displayName: "Live Dev" }),
      ])
    })
  })

  describe("getFixtureProfiles", () => {
    it("returns bundled profiles even when dev mode is configured", async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          items: [
            { type: "partial_profile_v1", data: { profileId: 404, displayName: "Live Dev" } },
          ],
        }),
      }) as unknown as typeof fetch

      const { getFixtureProfiles } = loadData({
        NODE_ENV: "test",
        EXPO_PUBLIC_GRINDR_API_MODE: "dev",
        EXPO_PUBLIC_GRINDR_DEV_BASE_URL: "https://api.dev2.grindr.io",
        EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: "session-token",
        EXPO_PUBLIC_GRINDR_DEV_GEOHASH: "dr5ru7v2scus",
      })

      const profiles = await getFixtureProfiles()
      expect(profiles.length).toBe(30)
      expect(profiles[0]).toMatchObject({ id: "p001", displayName: "Cedric" })
      expect(global.fetch).not.toHaveBeenCalled()
    })
  })

  describe("getProfileById", () => {
    it("returns a profile by id", async () => {
      const { getProfileById } = loadData()

      const profile = await getProfileById("p002")
      expect(profile?.displayName).toBe("Fun Bottom")
    })

    it("returns null for a missing id", async () => {
      const { getProfileById } = loadData()

      expect(await getProfileById("does-not-exist")).toBeNull()
    })

    it("returns a dev cascade profile by id when dev mode is configured", async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          items: [
            { type: "partial_profile_v1", data: { profileId: 404, displayName: "Live Dev" } },
          ],
        }),
      }) as unknown as typeof fetch

      const { getProfileById } = loadData({
        NODE_ENV: "test",
        EXPO_PUBLIC_GRINDR_API_MODE: "dev",
        EXPO_PUBLIC_GRINDR_DEV_BASE_URL: "https://api.dev2.grindr.io",
        EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: "session-token",
        EXPO_PUBLIC_GRINDR_DEV_GEOHASH: "dr5ru7v2scus",
      })

      await expect(getProfileById("404")).resolves.toEqual(
        expect.objectContaining({ id: "404", displayName: "Live Dev" })
      )
    })
  })

  describe("getConversations", () => {
    it("returns conversations sorted newest first", async () => {
      const { getConversations } = loadData()

      const convos = await getConversations()
      expect(convos.length).toBe(15)
      for (let i = 0; i < convos.length - 1; i++) {
        expect(new Date(convos[i].lastMessageAt).getTime()).toBeGreaterThanOrEqual(
          new Date(convos[i + 1].lastMessageAt).getTime()
        )
      }
    })
  })

  describe("getConversationById", () => {
    it("returns a conversation by id", async () => {
      const { getConversationById } = loadData()

      const convo = await getConversationById("c001")
      expect(convo?.profileId).toBe("p010")
    })

    it("returns null for a missing id", async () => {
      const { getConversationById } = loadData()

      expect(await getConversationById("nope")).toBeNull()
    })
  })

  describe("getMessagesForConversation", () => {
    it("returns messages for a conversation sorted oldest first", async () => {
      const { getMessagesForConversation } = loadData()

      const messages = await getMessagesForConversation("c003")
      expect(messages.length).toBeGreaterThan(0)
      for (let i = 0; i < messages.length - 1; i++) {
        expect(new Date(messages[i].sentAt).getTime()).toBeLessThanOrEqual(
          new Date(messages[i + 1].sentAt).getTime()
        )
      }
    })

    it("returns an empty array for a conversation with no messages", async () => {
      const { getMessagesForConversation } = loadData()

      expect(await getMessagesForConversation("c999-missing")).toEqual([])
    })
  })

  describe("getTaps", () => {
    it("returns taps sorted newest first", async () => {
      const { getTaps } = loadData()

      const taps = await getTaps()
      expect(taps.length).toBe(20)
      for (let i = 0; i < taps.length - 1; i++) {
        expect(new Date(taps[i].sentAt).getTime()).toBeGreaterThanOrEqual(
          new Date(taps[i + 1].sentAt).getTime()
        )
      }
    })
  })

  describe("getViews", () => {
    it("returns views sorted newest first", async () => {
      const { getViews } = loadData()

      const views = await getViews()
      expect(views.length).toBe(20)
      for (let i = 0; i < views.length - 1; i++) {
        expect(new Date(views[i].viewedAt).getTime()).toBeGreaterThanOrEqual(
          new Date(views[i + 1].viewedAt).getTime()
        )
      }
    })
  })
})
