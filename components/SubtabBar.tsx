import { Pressable, Text, View } from "react-native"

type Tab = { key: string; label: string; count?: number }

type Props = {
  tabs: Tab[]
  activeKey: string
  onChange: (key: string) => void
}

export function SubtabBar({ tabs, activeKey, onChange }: Props) {
  return (
    <View className="border-grindr-grey-3 flex-row border-b">
      {tabs.map((tab) => {
        const active = tab.key === activeKey
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className="flex-1 items-center py-3"
          >
            <View className="flex-row items-center gap-1">
              <Text className={`text-base ${active ? "font-bold text-white" : "text-grindr-grey"}`}>
                {tab.label}
              </Text>
              {tab.count !== undefined ? (
                <Text
                  className={`text-base ${active ? "font-bold text-white" : "text-grindr-grey"}`}
                >
                  {tab.count}
                </Text>
              ) : null}
            </View>
            {active ? <View className="mt-2 h-[2px] w-full bg-white" /> : null}
          </Pressable>
        )
      })}
    </View>
  )
}
