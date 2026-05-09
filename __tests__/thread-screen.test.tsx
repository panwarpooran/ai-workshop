import { render, screen, waitFor } from "@testing-library/react-native"
import ThreadScreen from "../app/thread/[id]"

jest.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ id: "c-test" }),
  useRouter: () => ({ back: jest.fn() }),
}))

jest.mock("react-native-safe-area-context", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const React = require("react")
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { View } = require("react-native")

  return {
    SafeAreaView: ({ children, ...props }: { children: React.ReactNode }) => (
      <View {...props}>{children}</View>
    ),
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 34, left: 0 }),
  }
})

jest.mock("../data", () => ({
  getConversationById: jest.fn(async () => ({
    id: "c-test",
    profileId: "p-test",
    lastMessage: "see you soon",
    lastMessageAt: "2026-04-24T12:00:00Z",
    unreadCount: 0,
    isAList: false,
  })),
  getProfileById: jest.fn(async () => ({
    id: "p-test",
    displayName: "Test Person",
    photoIndex: 0,
    distanceMeters: 500,
    isOnline: true,
    isAList: false,
    age: 30,
    height: null,
    weight: null,
    position: null,
    pronouns: null,
    about: null,
    tags: [],
  })),
  getMessagesForConversation: jest.fn(async () => [
    {
      id: "m-test",
      conversationId: "c-test",
      senderId: "p-test",
      text: "see you soon",
      sentAt: "2026-04-24T12:00:00Z",
    },
  ]),
}))

describe("ThreadScreen", () => {
  it("keeps the composer above the bottom safe area", async () => {
    render(<ThreadScreen />)

    await waitFor(() => expect(screen.getByText("Test Person")).toBeTruthy())

    expect(screen.getByTestId("thread-composer-shell")).toHaveStyle({
      paddingBottom: 34,
    })
  })

  it("wires the message list to scroll after layout and content changes", async () => {
    render(<ThreadScreen />)

    await waitFor(() => expect(screen.getByText("Test Person")).toBeTruthy())

    const list = screen.getByTestId("thread-message-list")
    await waitFor(() => {
      expect(list.props.onLayout).toEqual(expect.any(Function))
      expect(list.props.onContentSizeChange).toEqual(expect.any(Function))
    })
  })
})
