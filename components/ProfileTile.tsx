import { Image } from "expo-image"
import { Pressable, Text, View } from "react-native"
import { Profile } from "../data/types"
import { getProfilePhoto } from "../utils/assets"

const PILL_STYLES = {
  Tonight: { bg: "bg-grindr-flame", text: "text-white" },
  Now: { bg: "bg-grindr-flame", text: "text-white" },
  Friends: { bg: "bg-grindr-yellow", text: "text-grindr-black" },
  Coffee: { bg: "bg-grindr-grey-2", text: "text-white" },
  Dates: { bg: "bg-grindr-online", text: "text-grindr-black" },
} as const

type Props = { profile: Profile; onPress?: () => void }

export function ProfileTile({ profile, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="aspect-square flex-1 p-px">
      <Image
        source={getProfilePhoto(profile.photoIndex, profile.photoUrl)}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
      />
      {profile.lookingFor ? (
        <View className={`absolute right-1 top-1 rounded-full px-2 py-0.5 ${PILL_STYLES[profile.lookingFor].bg}`}>
          <Text className={`text-[10px] font-medium ${PILL_STYLES[profile.lookingFor].text}`}>
            {profile.lookingFor}
          </Text>
        </View>
      ) : null}
      <View className="absolute bottom-0 left-0 right-0 flex-row items-center p-2">
        {profile.isAList ? <Text className="text-grindr-gold mr-1">★</Text> : null}
        {profile.isOnline ? <View className="bg-grindr-online mr-1 h-2 w-2 rounded-full" /> : null}
        <Text className="flex-1 text-sm font-medium text-white" numberOfLines={1}>
          {profile.displayName}
        </Text>
      </View>
    </Pressable>
  )
}
