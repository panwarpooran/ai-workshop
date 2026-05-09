import { readFile, stat } from "node:fs/promises"
import { join } from "node:path"
import { tmpdir } from "node:os"
import { mkdtemp } from "node:fs/promises"
import {
  buildAuthorizationHeader,
  credentialPathForHome,
  readDevCredentials,
  writeDevCredentials,
} from "../scripts/lib/credentials"

describe("credential helpers", () => {
  it("builds the default credential path from HOME", () => {
    expect(credentialPathForHome("/Users/example")).toBe(
      "/Users/example/.config/grindr-rn-prototype/credentials.json"
    )
  })

  it("writes and reads dev credentials with owner-only permissions", async () => {
    const home = await mkdtemp(join(tmpdir(), "grindr-home-"))
    const credentials = {
      baseUrl: "https://api.dev2.grindr.io",
      profileId: "123",
      sessionId: "session-token",
      xmppToken: "xmpp-token",
      authToken: "auth-token",
      createdAt: "2026-04-27T00:00:00.000Z",
    }

    await writeDevCredentials(credentials, { home })

    const path = credentialPathForHome(home)
    expect(JSON.parse(await readFile(path, "utf8"))).toEqual({ dev: credentials })
    expect((await stat(path)).mode & 0o777).toBe(0o600)
    expect(await readDevCredentials({ home })).toEqual(credentials)
  })

  it("builds the Grindr3 authorization header", () => {
    expect(buildAuthorizationHeader("session-token")).toBe("Grindr3 session-token")
  })
})
