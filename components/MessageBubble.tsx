import { Text, View } from "react-native"

type Props = { text: string; fromMe: boolean }

export function MessageBubble({ text, fromMe }: Props) {
  return (
    <View
      className={`my-1 max-w-[75%] rounded-2xl px-4 py-2 ${
        fromMe ? "bg-grindr-yellow self-end" : "bg-grindr-grey-2 self-start"
      }`}
    >
      <Text className={`text-base ${fromMe ? "text-black" : "text-white"}`}>{text}</Text>
    </View>
  )
}
