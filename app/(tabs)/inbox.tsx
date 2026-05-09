import { useEffect, useMemo, useState } from "react"
import { FlatList, Pressable, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useRouter } from "expo-router"
import { AlbumStoryRow } from "../../components/AlbumStoryRow"
import { ConversationRow } from "../../components/ConversationRow"
import { FilterChip } from "../../components/FilterChip"
import { FilterChipRow } from "../../components/FilterChipRow"
import { getConversations, getFixtureProfiles } from "../../data"
import { Conversation, Profile } from "../../data/types"

type SubtabKey = "inbox" | "alist" | "albums"

const ME_PHOTO_INDEX = 0

export default function InboxScreen() {
  const router = useRouter()
  const [subtab, setSubtab] = useState<SubtabKey>("inbox")
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [conversations, setConversations] = useState<Conversation[]>([])

  useEffect(() => {
    getFixtureProfiles().then(setProfiles)
    getConversations().then(setConversations)
  }, [])

  const profileById = useMemo(() => {
    const map = new Map<string, Profile>()
    for (const p of profiles) map.set(p.id, p)
    return map
  }, [profiles])

  const filtered = useMemo(() => {
    if (subtab === "alist") return conversations.filter((c) => c.isAList)
    return conversations
  }, [conversations, subtab])

  const inboxHasUnread = useMemo(
    () => conversations.some((c) => c.unreadCount > 0),
    [conversations]
  )
  const alistHasUnread = useMemo(
    () => conversations.some((c) => c.isAList && c.unreadCount > 0),
    [conversations]
  )

  return (
    <SafeAreaView className="bg-grindr-black flex-1" edges={["top"]}>
      <View className="flex-row gap-4 px-4 pb-2 pt-2">
        <SubtabHeader
          label="Inbox"
          active={subtab === "inbox"}
          hasUnread={inboxHasUnread}
          onPress={() => setSubtab("inbox")}
        />
        <SubtabHeader
          label="A-List"
          active={subtab === "alist"}
          hasUnread={alistHasUnread}
          onPress={() => setSubtab("alist")}
        />
        <SubtabHeader
          label="Albums"
          active={subtab === "albums"}
          hasUnread={false}
          onPress={() => setSubtab("albums")}
        />
      </View>

      {subtab !== "albums" ? (
        <View className="py-2">
          <FilterChipRow>
            <FilterChip label="" icon="★" />
            <FilterChip label="Unread" />
            <FilterChip label="Distance" />
            <FilterChip label="Online" />
            <FilterChip label="Position" />
          </FilterChipRow>
        </View>
      ) : null}

      {subtab === "albums" ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-grindr-grey">Albums — coming soon</Text>
        </View>
      ) : (
        <>
          <AlbumStoryRow myPhotoIndex={ME_PHOTO_INDEX} profiles={profiles} />
          <FlatList
            data={filtered}
            keyExtractor={(c) => c.id}
            renderItem={({ item }) => {
              const profile = profileById.get(item.profileId)
              if (!profile) return null
              return (
                <ConversationRow
                  conversation={item}
                  profile={profile}
                  onPress={() => router.push({ pathname: "/thread/[id]", params: { id: item.id } })}
                />
              )
            }}
          />
        </>
      )}
    </SafeAreaView>
  )
}

function SubtabHeader({
  label,
  active,
  hasUnread,
  onPress,
}: {
  label: string
  active: boolean
  hasUnread: boolean
  onPress: () => void
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-1">
      <Text className={`text-2xl font-bold ${active ? "text-white" : "text-grindr-grey"}`}>
        {label}
      </Text>
      {hasUnread ? <View className="bg-grindr-flame h-2 w-2 rounded-full" /> : null}
    </Pressable>
  )
}
