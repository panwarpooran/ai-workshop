import { useEffect, useState } from "react"
import { Pressable, ScrollView, Text, View } from "react-native"
import { Image } from "expo-image"
import { SafeAreaView } from "react-native-safe-area-context"
import { useLocalSearchParams, useRouter } from "expo-router"
import { getProfileById } from "../../data"
import { Profile } from "../../data/types"
import { getProfilePhoto } from "../../utils/assets"
import { formatDistance } from "../../utils/format"

export default function ProfileDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    if (id) getProfileById(id).then(setProfile)
  }, [id])

  if (!profile) {
    return (
      <SafeAreaView className="bg-grindr-black flex-1 items-center justify-center">
        <Text className="text-grindr-grey">Loading…</Text>
      </SafeAreaView>
    )
  }

  return (
    <View className="bg-grindr-black flex-1">
      <SafeAreaView edges={["top"]}>
        <Pressable onPress={() => router.back()} className="p-4">
          <Text className="text-lg text-white">←</Text>
        </Pressable>
      </SafeAreaView>

      <ScrollView>
        <View className="aspect-square w-full">
          <Image
            source={getProfilePhoto(profile.photoIndex, profile.photoUrl)}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
        </View>

        <View className="p-4">
          <View className="flex-row items-center">
            {profile.isAList ? <Text className="text-grindr-gold mr-2">★</Text> : null}
            {profile.isOnline ? (
              <View className="bg-grindr-online mr-2 h-3 w-3 rounded-full" />
            ) : null}
            <Text className="text-3xl font-bold text-white">{profile.displayName}</Text>
          </View>
          <Text className="text-grindr-grey mt-1 text-sm">
            {formatDistance(profile.distanceMeters)}
          </Text>

          {profile.about ? (
            <Text className="mt-4 text-base text-white">{profile.about}</Text>
          ) : null}

          <View className="mt-6 gap-2">
            {profile.age != null ? <Row label="Age" value={`${profile.age}`} /> : null}
            {profile.height != null ? <Row label="Height" value={`${profile.height} cm`} /> : null}
            {profile.weight != null ? <Row label="Weight" value={`${profile.weight} kg`} /> : null}
            {profile.position ? <Row label="Position" value={profile.position} /> : null}
            {profile.pronouns ? <Row label="Pronouns" value={profile.pronouns} /> : null}
          </View>

          <View className="mt-6 flex-row gap-3">
            <Pressable className="bg-grindr-yellow flex-1 items-center rounded-full py-3">
              <Text className="text-base font-semibold text-black">Chat</Text>
            </Pressable>
            <Pressable className="bg-grindr-grey-2 flex-1 items-center rounded-full py-3">
              <Text className="text-base font-semibold text-white">Tap</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="border-grindr-grey-3 flex-row justify-between border-b py-2">
      <Text className="text-grindr-grey text-sm">{label}</Text>
      <Text className="text-sm text-white">{value}</Text>
    </View>
  )
}
