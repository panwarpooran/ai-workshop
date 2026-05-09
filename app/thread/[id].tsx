import { useEffect, useRef, useState } from "react"
import { FlatList, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native"
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Image } from "expo-image"
import { ChatInput } from "../../components/ChatInput"
import { MessageBubble } from "../../components/MessageBubble"
import { getConversationById, getMessagesForConversation, getProfileById } from "../../data"
import { Conversation, Message, Profile } from "../../data/types"
import { getProfilePhoto } from "../../utils/assets"

export default function ThreadScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const listRef = useRef<FlatList<Message>>(null)
  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [messages, setMessages] = useState<Message[]>([])

  useEffect(() => {
    if (!id) return
    ;(async () => {
      const c = await getConversationById(id)
      setConversation(c)
      if (c) {
        setProfile(await getProfileById(c.profileId))
        setMessages(await getMessagesForConversation(c.id))
      }
    })()
  }, [id])

  const handleSend = (text: string) => {
    if (!conversation) return
    const newMsg: Message = {
      id: `local-${Date.now()}`,
      conversationId: conversation.id,
      senderId: "me",
      text,
      sentAt: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, newMsg])
  }

  const scrollToLatest = () => {
    listRef.current?.scrollToEnd({ animated: true })
  }

  if (!conversation || !profile) {
    return (
      <SafeAreaView className="bg-grindr-black flex-1 items-center justify-center">
        <Text className="text-grindr-grey">Loading…</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="bg-grindr-black flex-1" edges={["top"]}>
      <View className="border-grindr-grey-3 flex-row items-center border-b px-4 py-2">
        <Pressable onPress={() => router.back()} className="pr-3">
          <Text className="text-lg text-white">←</Text>
        </Pressable>
        <Image
          source={getProfilePhoto(profile.photoIndex, profile.photoUrl)}
          style={{ width: 36, height: 36, borderRadius: 18 }}
          contentFit="cover"
        />
        <Text className="ml-2 text-lg font-semibold text-white">{profile.displayName}</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <FlatList
          ref={listRef}
          testID="thread-message-list"
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <MessageBubble text={item.text} fromMe={item.senderId === "me"} />
          )}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={scrollToLatest}
          onLayout={scrollToLatest}
        />
        <View testID="thread-composer-shell" style={{ paddingBottom: insets.bottom }}>
          <ChatInput onSend={handleSend} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
