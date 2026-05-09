import { Image } from "expo-image"
import { Pressable, Text, View } from "react-native"
import { Profile, ProfileView } from "../data/types"
import { getProfilePhoto } from "../utils/assets"
import { formatDistance, formatTimeSince } from "../utils/format"

type Props = {
  profile: Profile
  view: ProfileView
  onPress?: () => void
}

export function ProfileGridTile({ profile, view, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="aspect-[3/4] flex-1 p-1">
      <View className="flex-1 overflow-hidden rounded-md">
        <Image
          source={getProfilePhoto(profile.photoIndex, profile.photoUrl)}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />
        {view.viewCount > 1 ? (
          <View className="absolute left-2 top-2 flex-row items-center rounded-full bg-black/50 px-2 py-1">
            <Text className="text-xs text-white">👁 {view.viewCount}x</Text>
          </View>
        ) : null}
      </View>
      <View className="mt-1 flex-row items-center">
        {profile.isOnline ? <View className="bg-grindr-online mr-1 h-2 w-2 rounded-full" /> : null}
        <Text className="flex-1 text-sm text-white" numberOfLines={1}>
          {profile.displayName}
        </Text>
      </View>
      <View className="flex-row justify-between">
        <Text className="text-grindr-grey text-xs">{formatTimeSince(view.viewedAt)}</Text>
        <Text className="text-grindr-grey text-xs">{formatDistance(profile.distanceMeters)}</Text>
      </View>
    </Pressable>
  )
}
