import { useEffect, useMemo, useState } from "react"
import { FlatList, Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router"
import { ProfileGridTile } from "../../components/ProfileGridTile"
import { ProfileListRow } from "../../components/ProfileListRow"
import { SubtabBar } from "../../components/SubtabBar"
import { getFixtureProfiles, getTaps, getViews } from "../../data"
import { Profile, ProfileView, Tap } from "../../data/types"

type SubtabKey = "views" | "taps"

export default function InterestScreen() {
  const router = useRouter()
  const [subtab, setSubtab] = useState<SubtabKey>("views")
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [views, setViews] = useState<ProfileView[]>([])
  const [taps, setTaps] = useState<Tap[]>([])

  useEffect(() => {
    getFixtureProfiles().then(setProfiles)
    getViews().then(setViews)
    getTaps().then(setTaps)
  }, [])

  const profileById = useMemo(() => {
    const map = new Map<string, Profile>()
    for (const p of profiles) map.set(p.id, p)
    return map
  }, [profiles])

  return (
    <SafeAreaView className="bg-grindr-black flex-1" edges={["top"]}>
      <Text className="px-4 pb-2 pt-2 text-3xl font-bold text-white">Interest</Text>

      <SubtabBar
        tabs={[
          { key: "views", label: "Views", count: views.length },
          { key: "taps", label: "Taps", count: taps.length },
        ]}
        activeKey={subtab}
        onChange={(k) => setSubtab(k as SubtabKey)}
      />

      {subtab === "views" ? (
        <FlatList
          key="views-2col"
          data={views}
          keyExtractor={(v) => v.id}
          numColumns={2}
          renderItem={({ item }) => {
            const profile = profileById.get(item.profileId)
            if (!profile) return null
            return (
              <ProfileGridTile
                profile={profile}
                view={item}
                onPress={() =>
                  router.push({ pathname: "/profile/[id]", params: { id: profile.id } })
                }
              />
            )
          }}
        />
      ) : (
        <FlatList
          key="taps-1col"
          data={taps}
          keyExtractor={(t) => t.id}
          renderItem={({ item }) => {
            const profile = profileById.get(item.profileId)
            if (!profile) return null
            return (
              <ProfileListRow
                profile={profile}
                tap={item}
                onPress={() =>
                  router.push({ pathname: "/profile/[id]", params: { id: profile.id } })
                }
              />
            )
          }}
        />
      )}
    </SafeAreaView>
  )
}
