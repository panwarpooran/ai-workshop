const METERS_PER_MILE = 1609.344
const METERS_PER_FOOT = 0.3048

export function formatDistance(meters: number | null): string {
  if (meters === null) return "—"
  const miles = Math.round(meters / METERS_PER_MILE)
  if (miles < 1) {
    const feet = Math.round(meters / METERS_PER_FOOT)
    return `${feet} feet away`
  }
  return `${miles} ${miles === 1 ? "mile" : "miles"} away`
}

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

export function formatTimeSince(iso: string, now: Date = new Date()): string {
  const then = new Date(iso)
  const diffMs = now.getTime() - then.getTime()
  const diffSec = Math.floor(diffMs / 1000)

  if (diffSec < 60) return "just now"

  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`

  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`

  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return `${diffDay}d ago`

  return `${SHORT_MONTHS[then.getMonth()]} ${then.getDate()}`
}
