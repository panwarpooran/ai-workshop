import {
  buildCascadeUrl,
  fetchCascadeProfiles,
  mapCascadeItemsToProfiles,
} from "../data/api/cascade"

describe("cascade api", () => {
  it("builds the /v3/cascade URL", () => {
    expect(buildCascadeUrl("https://api.dev2.grindr.io", "dr5ru7v2scus").toString()).toBe(
      "https://api.dev2.grindr.io/v3/cascade?nearbyGeoHash=dr5ru7v2scus&pageNumber=1&showSponsoredProfiles=false"
    )
  })

  it("maps supported cascade profile items", () => {
    const profiles = mapCascadeItemsToProfiles(
      [
        {
          type: "partial_profile_v1",
          data: {
            profileId: 101,
            displayName: "Backend One",
            photoMediaHashes: ["photo-hash-one"],
            distanceMeters: 250,
            onlineUntil: Date.now() + 60_000,
            showVipBadge: true,
          },
        },
        {
          type: "full_profile_v1",
          data: {
            profileId: 202,
            displayName: "Backend Two",
            age: 31,
            heightCm: 180.2,
            weightGrams: 74200,
            aboutMe: "Loaded from backend",
            tags: ["coffee"],
          },
        },
        { type: "advert_v1", data: { id: "ad" } },
      ],
      20,
      Date.now()
    )

    expect(profiles).toEqual([
      expect.objectContaining({
        id: "101",
        displayName: "Backend One",
        photoUrl: "https://cdns-preprod.grindr.com/images/profile/1024x1024/photo-hash-one",
        distanceMeters: 250,
        isOnline: true,
        isAList: true,
      }),
      expect.objectContaining({
        id: "202",
        displayName: "Backend Two",
        age: 31,
        height: 180,
        weight: 74,
        about: "Loaded from backend",
        tags: ["coffee"],
      }),
    ])
  })

  it("fetches cascade profiles with the Grindr3 authorization header", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [
          { type: "partial_profile_v1", data: { profileId: 303, displayName: "Network User" } },
        ],
      }),
    })

    const profiles = await fetchCascadeProfiles(
      {
        mode: "dev",
        baseUrl: "https://api.dev2.grindr.io",
        sessionId: "session-token",
        nearbyGeoHash: "dr5ru7v2scus",
      },
      { fetchImpl: fetchMock }
    )

    expect(fetchMock).toHaveBeenCalledWith(expect.any(URL), {
      headers: expect.objectContaining({
        Authorization: "Grindr3 session-token",
        "L-Device-Info": expect.stringContaining(";appStore;"),
        "L-Locale": "en_US",
        "User-Agent": expect.stringContaining("Grindr3/26.7.0"),
      }),
    })
    expect(profiles[0].displayName).toBe("Network User")
  })
})
