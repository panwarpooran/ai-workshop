import { mkdir, readFile, stat } from "node:fs/promises"
import { join } from "node:path"
import { tmpdir } from "node:os"
import { mkdtemp } from "node:fs/promises"
import { updateEnvLocal } from "../scripts/lib/env-file"

describe("env file helper", () => {
  it("updates managed keys while preserving unrelated keys", async () => {
    const dir = await mkdtemp(join(tmpdir(), "grindr-env-"))
    await mkdir(dir, { recursive: true })
    const envPath = join(dir, ".env.local")

    await updateEnvLocal(envPath, {
      EXPO_PUBLIC_KEEP_ME: "yes",
      EXPO_PUBLIC_GRINDR_API_MODE: "mock",
    })

    await updateEnvLocal(envPath, {
      EXPO_PUBLIC_GRINDR_API_MODE: "dev",
      EXPO_PUBLIC_GRINDR_DEV_BASE_URL: "https://api.dev2.grindr.io",
      EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: "session-token",
      EXPO_PUBLIC_GRINDR_DEV_GEOHASH: "dr5ru7v2scus",
    })

    expect(await readFile(envPath, "utf8")).toBe(
      [
        "EXPO_PUBLIC_KEEP_ME=yes",
        "EXPO_PUBLIC_GRINDR_API_MODE=dev",
        "EXPO_PUBLIC_GRINDR_DEV_BASE_URL=https://api.dev2.grindr.io",
        "EXPO_PUBLIC_GRINDR_DEV_SESSION_ID=session-token",
        "EXPO_PUBLIC_GRINDR_DEV_GEOHASH=dr5ru7v2scus",
        "",
      ].join("\n")
    )
    expect((await stat(envPath)).mode & 0o777).toBe(0o600)
  })
})
