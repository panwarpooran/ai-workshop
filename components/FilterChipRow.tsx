import { ReactNode } from "react"
import { ScrollView, View } from "react-native"

type Props = { children: ReactNode }

export function FilterChipRow({ children }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
    >
      <View className="flex-row gap-2">{children}</View>
    </ScrollView>
  )
}
