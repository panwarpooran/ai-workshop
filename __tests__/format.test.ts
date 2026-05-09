import { formatDistance, formatTimeSince } from "../utils/format"

describe("formatDistance", () => {
  it("returns feet under 1 mile", () => {
    expect(formatDistance(100)).toBe("328 feet away")
    expect(formatDistance(500)).toBe("1640 feet away")
  })

  it("returns miles at or above 1 mile", () => {
    expect(formatDistance(1609)).toBe("1 mile away")
    expect(formatDistance(3220)).toBe("2 miles away")
    expect(formatDistance(5800000)).toBe("3604 miles away")
  })

  it("returns an em-dash for null", () => {
    expect(formatDistance(null)).toBe("—")
  })
})

describe("formatTimeSince", () => {
  const now = new Date("2026-04-24T12:00:00Z")

  it('returns "just now" under 1 minute', () => {
    const iso = new Date(now.getTime() - 30_000).toISOString()
    expect(formatTimeSince(iso, now)).toBe("just now")
  })

  it("returns minutes ago", () => {
    const iso = new Date(now.getTime() - 5 * 60_000).toISOString()
    expect(formatTimeSince(iso, now)).toBe("5m ago")
  })

  it("returns hours ago", () => {
    const iso = new Date(now.getTime() - 3 * 60 * 60_000).toISOString()
    expect(formatTimeSince(iso, now)).toBe("3h ago")
  })

  it("returns days ago", () => {
    const iso = new Date(now.getTime() - 2 * 24 * 60 * 60_000).toISOString()
    expect(formatTimeSince(iso, now)).toBe("2d ago")
  })

  it("returns a dated string above a week", () => {
    const iso = new Date(now.getTime() - 10 * 24 * 60 * 60_000).toISOString()
    expect(formatTimeSince(iso, now)).toBe("Apr 14")
  })
})
