import {
  buildIdentifiableHeaders,
  buildStartSessionRequest,
  parseSessionInfo,
  redactSecrets,
} from "../scripts/lib/session"

describe("dev session helpers", () => {
  it("builds the iOS-compatible /v8/sessions body", () => {
    expect(
      buildStartSessionRequest({
        email: "dev@example.com",
        password: "secret-password",
        nowMs: 1777334400123,
      })
    ).toEqual({
      email: "dev@example.com",
      password: "secret-password",
      token: "1777334400123",
    })
  })

  it("builds the identifiable headers required by the dev API", () => {
    expect(buildIdentifiableHeaders("America/New_York")).toEqual({
      "L-Device-Info": "00000000-0000-4000-8000-000000000000;appStore;2;8589934592;2532x1170",
      "L-Locale": "en_US",
      "L-Time-Zone": "America/New_York",
      "User-Agent": "Grindr3/26.7.0.260700 (260700; iPhone; iOS 17.0)",
    })
  })

  it("parses a valid session response", () => {
    expect(
      parseSessionInfo({
        profileId: 123,
        sessionId: "session-token",
        xmppToken: "xmpp-token",
        authToken: "auth-token",
      })
    ).toEqual({
      profileId: "123",
      sessionId: "session-token",
      xmppToken: "xmpp-token",
      authToken: "auth-token",
    })
  })

  it("rejects responses without a session id", () => {
    expect(() => parseSessionInfo({ profileId: 123 })).toThrow(
      "Dev login response did not include a session id"
    )
  })

  it("redacts token-like values", () => {
    const redacted = redactSecrets(
      "Authorization: Grindr3 abc123 sessionId=abc123 authToken=def456 xmppToken=ghi789"
    )
    expect(redacted).toContain("Authorization: Grindr3 [REDACTED]")
    expect(redacted).toContain("sessionId=[REDACTED]")
    expect(redacted).toContain("authToken=[REDACTED]")
    expect(redacted).toContain("xmppToken=[REDACTED]")
    expect(redacted).not.toContain("abc123")
    expect(redacted).not.toContain("def456")
    expect(redacted).not.toContain("ghi789")
  })

  it("redacts structured authorization headers", () => {
    const redacted = redactSecrets('{"Authorization":"Grindr3 abc123"}')

    expect(redacted).toContain('"Authorization":"Grindr3 [REDACTED]"')
    expect(redacted).not.toContain("abc123")
  })

  it("redacts structured password fields", () => {
    const redacted = redactSecrets('{"password":"secret-password"}')

    expect(redacted).toContain('"password":"[REDACTED]"')
    expect(redacted).not.toContain("secret-password")
  })

  it("redacts structured authorization headers with escaped quotes", () => {
    const redacted = redactSecrets('{"Authorization":"Grindr3 abc\\"123"}')

    expect(redacted).toBe('{"Authorization":"Grindr3 [REDACTED]"}')
    expect(redacted).not.toContain("abc")
    expect(redacted).not.toContain("123")
  })

  it("redacts structured password fields with escaped quotes", () => {
    const redacted = redactSecrets('{"password":"secret\\"password"}')

    expect(redacted).toBe('{"password":"[REDACTED]"}')
    expect(redacted).not.toContain("secret")
    expect(redacted).not.toContain('\\"password')
  })
})
