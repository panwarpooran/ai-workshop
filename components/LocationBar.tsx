import { Text, View } from "react-native"

type Props = { label: string }

export function LocationBar({ label }: Props) {
  return (
    <View className="bg-grindr-grey-3 mx-4 my-2 flex-row items-center rounded-lg px-3 py-3">
      <Text className="mr-2 text-white">📍</Text>
      <Text className="text-white">{label}</Text>
    </View>
  )
}
