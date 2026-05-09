import { stdin as input, stdout as output } from "node:process"
import { join } from "node:path"
import { createInterface } from "node:readline/promises"
import { emitKeypressEvents } from "node:readline"
import {
  buildIdentifiableHeaders,
  buildStartSessionRequest,
  parseSessionInfo,
  redactSecrets,
} from "./lib/session"
import { writeDevCredentials } from "./lib/credentials"
import { updateEnvLocal } from "./lib/env-file"

const baseUrl = "https://api.dev2.grindr.io"
const defaultGeohash = "dr5ru7v2scus"

type KeypressKey = {
  ctrl?: boolean
  name?: string
}

async function promptHidden(question: string): Promise<string> {
  output.write(question)

  return new Promise((resolve, reject) => {
    let answer = ""
    const wasRaw = input.isRaw

    emitKeypressEvents(input)
    input.setRawMode(true)
    input.resume()

    const cleanup = (): void => {
      input.off("keypress", onKeypress)
      input.setRawMode(wasRaw)
      input.pause()
      output.write("\n")
    }

    const onKeypress = (character: string, key: KeypressKey): void => {
      if (key.ctrl && key.name === "c") {
        cleanup()
        reject(new Error("Dev login cancelled"))
        return
      }

      if (key.name === "return" || key.name === "enter") {
        cleanup()
        resolve(answer)
        return
      }

      if (key.name === "backspace" || key.name === "delete") {
        answer = answer.slice(0, -1)
        return
      }

      if (character && !key.ctrl) {
        answer += character
      }
    }

    input.on("keypress", onKeypress)
  })
}

async function main(): Promise<void> {
  if (!input.isTTY) {
    throw new Error("Dev login requires an interactive terminal")
  }

  const rl = createInterface({ input, output })
  const email = (await rl.question("Dev account email: ")).trim()
  rl.close()
  const password = await promptHidden("Dev account password: ")

  if (!email || !password) {
    throw new Error("Email and password are required")
  }

  const response = await fetch(`${baseUrl}/v8/sessions`, {
    method: "POST",
    headers: { ...buildIdentifiableHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(buildStartSessionRequest({ email, password })),
  })

  const responseText = await response.text()
  if (!response.ok) {
    throw new Error(`Dev login failed with HTTP ${response.status}: ${redactSecrets(responseText)}`)
  }

  const session = parseSessionInfo(JSON.parse(responseText))
  await writeDevCredentials({
    baseUrl,
    profileId: session.profileId,
    sessionId: session.sessionId,
    xmppToken: session.xmppToken,
    authToken: session.authToken,
    createdAt: new Date().toISOString(),
  })

  const envPath = join(process.cwd(), ".env.local")
  await updateEnvLocal(envPath, {
    EXPO_PUBLIC_GRINDR_API_MODE: "dev",
    EXPO_PUBLIC_GRINDR_DEV_BASE_URL: baseUrl,
    EXPO_PUBLIC_GRINDR_DEV_SESSION_ID: session.sessionId,
    EXPO_PUBLIC_GRINDR_DEV_GEOHASH: defaultGeohash,
  })

  output.write(`Dev login saved for profile ${session.profileId}\n`)
  output.write("Credential cache: ~/.config/grindr-rn-prototype/credentials.json\n")
  output.write(`Expo env: ${envPath}\n`)
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error)
  output.write(`${redactSecrets(message)}\n`)
  process.exitCode = 1
})
