import profilesJson from "./profiles.json"
import conversationsJson from "./conversations.json"
import messagesJson from "./messages.json"
import tapsJson from "./taps.json"
import viewsJson from "./views.json"
import { fetchCascadeProfiles } from "./api/cascade"
import { getApiConfig } from "./api/config"
import type {
  Profile,
  ProfileId,
  Conversation,
  ConversationId,
  Message,
  Tap,
  ProfileView,
} from "./types"

// All accessors are async so the shape matches a future networked backend.
// They currently resolve synchronously from in-memory JSON.

export async function getProfiles(): Promise<Profile[]> {
  const config = getApiConfig()
  if (config.mode === "dev") {
    return fetchCascadeProfiles(config)
  }

  // Defensive copy so callers can mutate the returned array (e.g. .sort())
  // without corrupting the bundled fixtures for other consumers.
  return [...(profilesJson as Profile[])]
}

export async function getFixtureProfiles(): Promise<Profile[]> {
  return [...(profilesJson as Profile[])]
}

export async function getProfileById(id: ProfileId): Promise<Profile | null> {
  const config = getApiConfig()
  if (config.mode === "dev") {
    const profiles = await fetchCascadeProfiles(config)
    return profiles.find((p) => p.id === id) ?? null
  }

  return (profilesJson as Profile[]).find((p) => p.id === id) ?? null
}

export async function getConversations(): Promise<Conversation[]> {
  const convos = conversationsJson as Conversation[]
  return [...convos].sort(
    (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  )
}

export async function getConversationById(id: ConversationId): Promise<Conversation | null> {
  return (conversationsJson as Conversation[]).find((c) => c.id === id) ?? null
}

export async function getMessagesForConversation(
  conversationId: ConversationId
): Promise<Message[]> {
  return (messagesJson as Message[])
    .filter((m) => m.conversationId === conversationId)
    .sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime())
}

export async function getTaps(): Promise<Tap[]> {
  return [...(tapsJson as Tap[])].sort(
    (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
  )
}

export async function getViews(): Promise<ProfileView[]> {
  return [...(viewsJson as ProfileView[])].sort(
    (a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime()
  )
}

export * from "./types"
