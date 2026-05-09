import { useEffect, useRef, useState } from "react"
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  Text,
  View,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router"
import { FilterChip } from "../../components/FilterChip"
import { FilterChipRow } from "../../components/FilterChipRow"
import { LocationBar } from "../../components/LocationBar"
import { ProfileTile } from "../../components/ProfileTile"
import { TomOfFinlandPanel } from "../../components/TomOfFinlandPanel"
import { getProfiles } from "../../data"
import { tomOfFinland } from "../../data/tom-of-finland"
import { Profile } from "../../data/types"

type Subtab = "browse" | "discover"

const LOOKING_FOR_CYCLE: (string | null)[] = ["Tonight", "Friends", "Coffee", "Dates", "Now", null]

export default function BrowseScreen() {
  const router = useRouter()
  const [subtab, setSubtab] = useState<Subtab>("browse")
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [isLoadingProfiles, setIsLoadingProfiles] = useState(true)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [lookingForFilter, setLookingForFilter] = useState<string | null>(null)
  const [tomIndex, setTomIndex] = useState(0)
  const [pullDistance, setPullDistance] = useState(0)
  const [cascadeHeight, setCascadeHeight] = useState(0)
  const maxPullRef = useRef(0)

  const maxPanelHeight = (cascadeHeight * 2) / 3

  const visibleProfiles = lookingForFilter
    ? profiles.filter((p) => p.lookingFor === lookingForFilter)
    : profiles

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y
    if (y < 0 && maxPanelHeight > 0) {
      const distance = Math.min(-y, maxPanelHeight)
      setPullDistance(distance)
      if (distance > maxPullRef.current) maxPullRef.current = distance
    } else if (pullDistance !== 0) {
      setPullDistance(0)
    }
  }

  const onScrollBeginDrag = () => {
    maxPullRef.current = 0
  }

  const onScrollEndDrag = () => {
    const threshold = maxPanelHeight / 2
    if (maxPullRef.current >= threshold) {
      setTomIndex((i) => (i + 1) % tomOfFinland.length)
    }
  }

  const cycleLookingFor = () => {
    setLookingForFilter((current) => {
      const idx = LOOKING_FOR_CYCLE.indexOf(current)
      return LOOKING_FOR_CYCLE[(idx + 1) % LOOKING_FOR_CYCLE.length]
    })
  }

  useEffect(() => {
    let isActive = true

    setIsLoadingProfiles(true)
    setProfileError(null)

    getProfiles()
      .then((nextProfiles) => {
        if (!isActive) return
        setProfiles(nextProfiles)
      })
      .catch((error: unknown) => {
        if (!isActive) return
        void error
        setProfiles([])
        setProfileError("Unable to load profiles")
      })
      .finally(() => {
        if (!isActive) return
        setIsLoadingProfiles(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  return (
    <SafeAreaView className="bg-grindr-black flex-1" edges={["top"]}>
      <View className="flex-row gap-4 px-4 py-2">
        <Pressable onPress={() => setSubtab("browse")}>
          <Text
            className={`text-2xl font-bold ${subtab === "browse" ? "text-white" : "text-grindr-grey"}`}
          >
            Browse
          </Text>
        </Pressable>
        <Pressable onPress={() => setSubtab("discover")}>
          <Text
            className={`text-2xl font-bold ${subtab === "discover" ? "text-white" : "text-grindr-grey"}`}
          >
            Discover
          </Text>
        </Pressable>
      </View>

      {subtab === "browse" ? (
        <>
          <LocationBar label="Current Location" />
          <View className="py-2">
            <FilterChipRow>
              <FilterChip label="Filters" icon="☰" />
              <FilterChip label="" icon="★" />
              <FilterChip label="Online" active icon="●" />
              <FilterChip label="Right Now" icon="⚡" />
              <FilterChip
                label="Looking for"
                active={!!lookingForFilter}
                onPress={cycleLookingFor}
              />
              <FilterChip label="Age" />
            </FilterChipRow>
          </View>
          <View className="flex-row items-center justify-between px-4 py-2">
            <Text className="text-grindr-grey text-sm">
              {isLoadingProfiles ? "LOADING" : `${visibleProfiles.length} RESULTS`}
            </Text>
            <Pressable>
              <Text className="text-grindr-grey text-sm">RESET</Text>
            </Pressable>
          </View>
          {profileError ? (
            <View className="px-4 py-3">
              <Text className="text-sm text-red-400">{profileError}</Text>
            </View>
          ) : null}
          {!isLoadingProfiles && !profileError && visibleProfiles.length === 0 ? (
            <View className="px-4 py-8">
              <Text className="text-grindr-grey text-sm">No profiles found</Text>
            </View>
          ) : null}
          <View
            className="flex-1"
            onLayout={(e) => setCascadeHeight(e.nativeEvent.layout.height)}
          >
            <FlatList
              data={visibleProfiles}
              keyExtractor={(item) => item.id}
              numColumns={3}
              onScroll={onScroll}
              onScrollBeginDrag={onScrollBeginDrag}
              onScrollEndDrag={onScrollEndDrag}
              scrollEventThrottle={16}
              renderItem={({ item }) => (
                <ProfileTile
                  profile={item}
                  onPress={() =>
                    router.push({ pathname: "/profile/[id]", params: { id: item.id } })
                  }
                />
              )}
            />
            {pullDistance > 0 ? (
              <View
                pointerEvents="none"
                style={{ position: "absolute", top: 0, left: 0, right: 0 }}
              >
                <TomOfFinlandPanel
                  image={tomOfFinland[tomIndex].image}
                  caption={tomOfFinland[tomIndex].caption}
                  height={pullDistance}
                  topCropPercent={tomOfFinland[tomIndex].topCropPercent}
                />
              </View>
            ) : null}
          </View>
        </>
      ) : (
        <View className="flex-1 items-center justify-center">
          <Text className="text-grindr-grey">Discover — coming soon</Text>
        </View>
      )}
    </SafeAreaView>
  )
}
