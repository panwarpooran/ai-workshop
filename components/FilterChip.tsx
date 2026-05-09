import { Pressable, Text } from "react-native"

type Props = {
  label: string
  active?: boolean
  onPress?: () => void
  icon?: string
}

export function FilterChip({ label, active = false, onPress, icon }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center rounded-full px-4 py-2 ${
        active ? "bg-grindr-grey-2" : "bg-grindr-grey-3"
      }`}
    >
      {icon ? <Text className="mr-1 text-white">{icon}</Text> : null}
      {label ? (
        <Text className={`text-sm ${active ? "font-semibold text-white" : "text-white"}`}>
          {label}
        </Text>
      ) : null}
    </Pressable>
  )
}
