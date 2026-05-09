import { Image } from "expo-image"
import { Pressable, Text, View } from "react-native"
import { Profile, Tap } from "../data/types"
import { getProfilePhoto } from "../utils/assets"
import { formatDistance, formatTimeSince } from "../utils/format"

type Props = {
  profile: Profile
  tap: Tap
  onPress?: () => void
}

export function ProfileListRow({ profile, tap, onPress }: Props) {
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
          {profile.isOnline ? (
            <View className="bg-grindr-online mr-1 h-2 w-2 rounded-full" />
          ) : null}
          <Text className="text-base text-white">{tap.message ?? profile.displayName}</Text>
        </View>
        <Text className="text-grindr-grey text-xs">{formatDistance(profile.distanceMeters)}</Text>
      </View>
      <View className="items-end">
        <Text className="text-grindr-grey text-xs">{formatTimeSince(tap.sentAt)}</Text>
        <Text className="text-lg">🔥</Text>
      </View>
    </Pressable>
  )
}
