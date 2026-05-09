import { Text, View } from "react-native"

type Props = { icon: string; focused: boolean }

export function TabBarIcon({ icon, focused }: Props) {
  return (
    <View className="items-center justify-center">
      <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
    </View>
  )
}
