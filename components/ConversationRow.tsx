import { Image } from "expo-image"
import { Pressable, Text, View } from "react-native"
import { Conversation, Profile } from "../data/types"
import { getProfilePhoto } from "../utils/assets"
import { formatTimeSince } from "../utils/format"

type Props = {
  conversation: Conversation
  profile: Profile
  onPress?: () => void
}

export function ConversationRow({ conversation, profile, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="border-grindr-grey-3 flex-row items-center border-b px-4 py-3"
    >
      <Image
        source={getProfilePhoto(profile.photoIndex, profile.photoUrl)}
        style={{ width: 56, height: 56, borderRadius: 4 }}
        contentFit="cover"
      />
      <View className="ml-3 flex-1">
        <View className="flex-row items-center">
          {conversation.isAList ? <Text className="text-grindr-gold mr-1">★</Text> : null}
          {profile.isOnline ? (
            <View className="bg-grindr-online mr-1 h-2 w-2 rounded-full" />
          ) : null}
          <Text className="text-base font-semibold text-white" numberOfLines={1}>
            {profile.displayName}
          </Text>
        </View>
        <Text className="text-grindr-grey mt-1 text-sm" numberOfLines={1}>
          {conversation.lastMessage}
        </Text>
        {conversation.isAList ? <Text className="text-grindr-grey text-xs">A-Lister</Text> : null}
      </View>
      <View className="items-end">
        <Text className="text-grindr-grey mb-1 text-xs">
          {formatTimeSince(conversation.lastMessageAt)}
        </Text>
        {conversation.unreadCount > 0 ? (
          <View className="bg-grindr-unread h-6 w-6 items-center justify-center rounded-full">
            <Text className="text-xs font-bold text-black">{conversation.unreadCount}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  )
}
