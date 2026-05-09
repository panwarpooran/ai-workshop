import { useState } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import { colors } from "../theme"

type Props = { onSend: (text: string) => void }

export function ChatInput({ onSend }: Props) {
  const [text, setText] = useState("")

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed)
    setText("")
  }

  return (
    <View className="border-grindr-grey-3 bg-grindr-black flex-row items-center gap-2 border-t px-4 py-3">
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message"
        placeholderTextColor={colors.middleGrey}
        className="bg-grindr-grey-2 flex-1 rounded-full px-4 py-2 text-white"
        onSubmitEditing={handleSend}
        returnKeyType="send"
      />
      <Pressable
        onPress={handleSend}
        disabled={!text.trim()}
        className={`rounded-full px-4 py-2 ${text.trim() ? "bg-grindr-yellow" : "bg-grindr-grey-3"}`}
      >
        <Text className={`font-semibold ${text.trim() ? "text-black" : "text-grindr-grey"}`}>
          Send
        </Text>
      </Pressable>
    </View>
  )
}
