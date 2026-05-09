import type { Profile } from "../types"
import { fetchJson, type FetchImpl } from "./client"
import type { ApiConfig } from "./config"

type CascadeItem = { type: string; data: unknown }
type CascadeResponse = { items?: CascadeItem[] }
type Options = { fetchImpl?: FetchImpl }
const mediaCdnBaseUrl = "https://cdns-preprod.grindr.com"

const supportedProfileTypes = new Set([
  "partial_profile_v1",
  "full_profile_v1",
  "smart_boost_profile_v1",
  "braze_event_profile_v1",
])

export function buildCascadeUrl(baseUrl: string, nearbyGeoHash: string): URL {
  const url = new URL("/v3/cascade", baseUrl)
  url.searchParams.set("nearbyGeoHash", nearbyGeoHash)
  url.searchParams.set("pageNumber", "1")
  url.searchParams.set("showSponsoredProfiles", "false")
  return url
}

export async function fetchCascadeProfiles(
  config: Extract<ApiConfig, { mode: "dev" }>,
  options: Options = {}
): Promise<Profile[]> {
  const response = await fetchJson<CascadeResponse>(
    buildCascadeUrl(config.baseUrl, config.nearbyGeoHash),
    config.sessionId,
    options.fetchImpl
  )
  if (!Array.isArray(response.items)) {
    throw new Error("Dev cascade response did not include an items array")
  }
  return mapCascadeItemsToProfiles(response.items)
}

export function mapCascadeItemsToProfiles(
  items: CascadeItem[],
  photoCount = 20,
  nowMs = Date.now()
): Profile[] {
  return items.flatMap((item) => {
    if (!supportedProfileTypes.has(item.type) || !item.data || typeof item.data !== "object") {
      return []
    }
    return [mapProfileData(item.data as Record<string, unknown>, photoCount, nowMs, item.type)]
  })
}

function mapProfileData(
  data: Record<string, unknown>,
  photoCount: number,
  nowMs: number,
  itemType: string
): Profile {
  const profileId = String(data.profileId ?? "")
  return {
    id: profileId,
    displayName: stringValue(data.displayName) ?? profileId,
    photoIndex: Math.abs(hashString(profileId)) % photoCount,
    photoUrl: profilePhotoUrl(data.photoMediaHashes),
    distanceMeters: numberOrNull(data.distanceMeters),
    isOnline: numberOrNull(data.onlineUntil) !== null && Number(data.onlineUntil) > nowMs,
    isAList: itemType === "partial_profile_v1" && data.showVipBadge === true,
    age: integerOrNull(data.age),
    height: integerOrNull(data.heightCm),
    weight: typeof data.weightGrams === "number" ? Math.round(data.weightGrams / 1000) : null,
    position: null,
    pronouns: null,
    about: stringValue(data.aboutMe) ?? null,
    tags: Array.isArray(data.tags)
      ? data.tags.filter((tag): tag is string => typeof tag === "string")
      : [],
  }
}

export function buildProfilePhotoUrl(mediaHash: string): string {
  return `${mediaCdnBaseUrl}/images/profile/1024x1024/${mediaHash}`
}

function profilePhotoUrl(value: unknown): string | null {
  if (!Array.isArray(value)) {
    return null
  }

  const mediaHash = value.find(
    (item): item is string => typeof item === "string" && item.length > 0
  )
  return mediaHash ? buildProfilePhotoUrl(mediaHash) : null
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null
}

function numberOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function integerOrNull(value: unknown): number | null {
  const numberValue = numberOrNull(value)
  return numberValue === null ? null : Math.round(numberValue)
}

function hashString(value: string): number {
  return [...value].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) | 0, 0)
}
