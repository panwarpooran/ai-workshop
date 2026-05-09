import { Tabs } from "expo-router"
import { TabBarIcon } from "../../components/TabBarIcon"
import { colors } from "../../theme"

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.pureBlack,
          borderTopColor: colors.darkGrey3,
        },
        tabBarActiveTintColor: colors.goldenRod,
        tabBarInactiveTintColor: colors.middleGrey,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Browse",
          tabBarIcon: ({ focused }) => <TabBarIcon icon="😀" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="interest"
        options={{
          title: "Interest",
          tabBarIcon: ({ focused }) => <TabBarIcon icon="🔥" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="inbox"
        options={{
          title: "Inbox",
          tabBarIcon: ({ focused }) => <TabBarIcon icon="💬" focused={focused} />,
        }}
      />
    </Tabs>
  )
}
