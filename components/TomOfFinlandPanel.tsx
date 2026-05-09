import { Image } from "expo-image"
import { Text, View } from "react-native"

type Props = {
  image: number
  caption: string
  height: number
  topCropPercent?: number
}

export function TomOfFinlandPanel({ image, caption, height, topCropPercent = 0 }: Props) {
  if (height <= 0) return null
  return (
    <View style={{ height }} className="bg-grindr-grey-4 overflow-hidden">
      <Image
        source={image}
        style={{ width: "100%", height: "100%" }}
        contentFit="cover"
        contentPosition={{ top: `${topCropPercent}%`, left: "50%" }}
      />
      <View className="absolute bottom-0 left-0 right-0 bg-black/60 p-3">
        <Text className="text-center font-medium text-white">{caption}</Text>
      </View>
    </View>
  )
}
