import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { SafeAreaProvider } from "react-native-safe-area-context"
import "../global.css"

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#000000" },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="profile/[id]" options={{ presentation: "card" }} />
        <Stack.Screen name="thread/[id]" options={{ presentation: "card" }} />
      </Stack>
    </SafeAreaProvider>
  )
}
