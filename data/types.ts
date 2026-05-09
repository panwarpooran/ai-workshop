export type ProfileId = string

export type Profile = {
  id: ProfileId
  displayName: string
  photoIndex: number
  photoUrl?: string | null
  distanceMeters: number | null
  isOnline: boolean
  isAList: boolean
  age: number | null
  height: number | null // cm
  weight: number | null // kg
  position: string | null
  pronouns: string | null
  about: string | null
  tags: string[]
  lookingFor?: "Tonight" | "Friends" | "Coffee" | "Dates" | "Now" | null
}

export type ConversationId = string

export type Conversation = {
  id: ConversationId
  profileId: ProfileId
  lastMessage: string
  lastMessageAt: string // ISO 8601
  unreadCount: number
  isAList: boolean
}

export type Message = {
  id: string
  conversationId: ConversationId
  senderId: ProfileId | "me"
  text: string
  sentAt: string // ISO 8601
}

export type Tap = {
  id: string
  profileId: ProfileId
  tapVariant: "flame" | "devil" | "wink"
  message: string | null
  sentAt: string // ISO 8601
}

export type ProfileView = {
  id: string
  profileId: ProfileId
  viewCount: number
  viewedAt: string // ISO 8601
}
