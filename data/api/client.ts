export type FetchImpl = typeof fetch

function buildIdentifiableHeaders(): Record<string, string> {
  return {
    "User-Agent": "Grindr3/26.7.0.260700 (260700; iPhone; iOS 17.0)",
    "L-Device-Info": "00000000-0000-4000-8000-000000000000;appStore;2;8589934592;2532x1170",
    "L-Locale": "en_US",
    "L-Time-Zone": Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
  }
}

export async function fetchJson<T>(
  url: URL,
  sessionId: string,
  fetchImpl: FetchImpl = fetch
): Promise<T> {
  const response = await fetchImpl(url, {
    headers: { ...buildIdentifiableHeaders(), Authorization: `Grindr3 ${sessionId}` },
  })

  if (!response.ok) {
    throw new Error(`Dev backend request failed with HTTP ${response.status}`)
  }

  return (await response.json()) as T
}
