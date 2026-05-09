import { chmod, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname } from "node:path"

const managedKeys = new Set([
  "EXPO_PUBLIC_GRINDR_API_MODE",
  "EXPO_PUBLIC_GRINDR_DEV_BASE_URL",
  "EXPO_PUBLIC_GRINDR_DEV_SESSION_ID",
  "EXPO_PUBLIC_GRINDR_DEV_GEOHASH",
])

export async function updateEnvLocal(path: string, updates: Record<string, string>): Promise<void> {
  let existing = ""
  try {
    existing = await readFile(path, "utf8")
  } catch {
    existing = ""
  }

  const lines = existing
    .split(/\r?\n/)
    .filter((line) => line.length > 0)
    .filter((line) => !managedKeys.has(line.split("=")[0]))

  for (const [key, value] of Object.entries(updates)) {
    lines.push(`${key}=${value}`)
  }

  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, `${lines.join("\n")}\n`, { encoding: "utf8", mode: 0o600 })
  await chmod(path, 0o600)
}
