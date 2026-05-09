import { chmod, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import type { SessionInfo } from "./session"

export type DevCredentials = SessionInfo & {
  baseUrl: string
  createdAt: string
}

type CredentialFile = {
  dev?: DevCredentials
}

type Options = {
  home?: string
}

export function credentialPathForHome(home = process.env.HOME ?? ""): string {
  if (!home) {
    throw new Error("HOME is required to build the Grindr prototype credential path")
  }
  return join(home, ".config", "grindr-rn-prototype", "credentials.json")
}

export async function writeDevCredentials(
  credentials: DevCredentials,
  options: Options = {}
): Promise<void> {
  const path = credentialPathForHome(options.home)
  await mkdir(dirname(path), { recursive: true, mode: 0o700 })
  await writeFile(path, `${JSON.stringify({ dev: credentials }, null, 2)}\n`, {
    encoding: "utf8",
    mode: 0o600,
  })
  await chmod(path, 0o600)
}

export async function readDevCredentials(options: Options = {}): Promise<DevCredentials> {
  const path = credentialPathForHome(options.home)
  const parsed = JSON.parse(await readFile(path, "utf8")) as CredentialFile
  if (!parsed.dev?.sessionId || !parsed.dev.baseUrl) {
    throw new Error("Dev credentials are missing baseUrl or sessionId")
  }
  return parsed.dev
}

export function buildAuthorizationHeader(sessionId: string): string {
  return `Grindr3 ${sessionId}`
}
