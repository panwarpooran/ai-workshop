import { Image } from "expo-image"
import { ScrollView, Text, View } from "react-native"
import { Profile } from "../data/types"
import { getProfilePhoto } from "../utils/assets"

type Props = {
  myPhotoIndex: number
  profiles: Profile[]
}

export function AlbumStoryRow({ myPhotoIndex, profiles }: Props) {
  return (
    <View className="px-4 py-3">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="mr-3 items-center">
          <View className="bg-grindr-grey-3 h-16 w-16 items-center justify-center rounded-full">
            <Image
              source={getProfilePhoto(myPhotoIndex)}
              style={{ width: 56, height: 56, borderRadius: 28 }}
              contentFit="cover"
            />
            <View className="bg-grindr-yellow absolute bottom-0 right-0 h-5 w-5 items-center justify-center rounded-full">
              <Text className="text-xs font-bold text-black">+</Text>
            </View>
          </View>
          <Text className="mt-1 text-xs text-white">Update</Text>
          <Text className="text-xs text-white">your album</Text>
        </View>
        {profiles.slice(0, 5).map((p) => (
          <View key={p.id} className="mr-3 items-center">
            <View className="h-16 w-16 overflow-hidden rounded-full opacity-40">
              <Image
                source={getProfilePhoto(p.photoIndex, p.photoUrl)}
                style={{ width: 64, height: 64 }}
                contentFit="cover"
              />
            </View>
          </View>
        ))}
        <View className="ml-2 max-w-[180px] flex-1 justify-center">
          <Text className="text-grindr-grey text-sm">
            No recent shared album updates, check back soon
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}
