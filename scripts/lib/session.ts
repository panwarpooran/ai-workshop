export type StartSessionInput = {
  email: string
  password: string
  nowMs?: number
}

export type StartSessionRequest = {
  email: string
  password: string
  token: string
}

export type SessionInfo = {
  profileId: string
  sessionId: string
  xmppToken: string
  authToken: string
}

export function buildIdentifiableHeaders(
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown"
): Record<string, string> {
  return {
    "User-Agent": "Grindr3/26.7.0.260700 (260700; iPhone; iOS 17.0)",
    "L-Device-Info": "00000000-0000-4000-8000-000000000000;appStore;2;8589934592;2532x1170",
    "L-Locale": "en_US",
    "L-Time-Zone": timeZone,
  }
}

export function buildStartSessionRequest(input: StartSessionInput): StartSessionRequest {
  return {
    email: input.email,
    password: input.password,
    token: String(input.nowMs ?? Date.now()),
  }
}

export function parseSessionInfo(value: unknown): SessionInfo {
  if (!value || typeof value !== "object") {
    throw new Error("Dev login response was not an object")
  }

  const objectValue = value as Record<string, unknown>
  const sessionId = stringField(objectValue, "sessionId")
  if (!sessionId) {
    throw new Error("Dev login response did not include a session id")
  }

  return {
    profileId: String(objectValue.profileId ?? ""),
    sessionId,
    xmppToken: stringField(objectValue, "xmppToken") ?? "",
    authToken: stringField(objectValue, "authToken") ?? "",
  }
}

export function redactSecrets(message: string): string {
  return message
    .replace(/Authorization:\s*Grindr3\s+[^\s]+/gi, "Authorization: Grindr3 [REDACTED]")
    .replace(
      /"Authorization"\s*:\s*"Grindr3\s+(?:\\.|[^"\\])*"/gi,
      '"Authorization":"Grindr3 [REDACTED]"'
    )
    .replace(/(sessionId|authToken|xmppToken)=([^\s&]+)/gi, "$1=[REDACTED]")
    .replace(/"(sessionId|authToken|xmppToken)"\s*:\s*"(?:\\.|[^"\\])*"/gi, '"$1":"[REDACTED]"')
    .replace(/"password"\s*:\s*"(?:\\.|[^"\\])*"/gi, '"password":"[REDACTED]"')
}

function stringField(value: Record<string, unknown>, key: string): string | undefined {
  const field = value[key]
  return typeof field === "string" && field.length > 0 ? field : undefined
}
