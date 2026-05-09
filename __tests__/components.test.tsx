import { fireEvent, render, screen } from "@testing-library/react-native"
import { MessageBubble } from "../components/MessageBubble"
import { SubtabBar } from "../components/SubtabBar"
import { ProfileTile } from "../components/ProfileTile"
import type { Profile } from "../data/types"

const stubProfile: Profile = {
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
}

describe("ProfileTile", () => {
  it("renders the profile display name", () => {
    render(<ProfileTile profile={stubProfile} />)
    expect(screen.getByText("Test Person")).toBeTruthy()
  })
})

describe("SubtabBar", () => {
  it("calls onChange with the tapped tab key", () => {
    const onChange = jest.fn()
    render(
      <SubtabBar
        tabs={[
          { key: "views", label: "Views", count: 20 },
          { key: "taps", label: "Taps", count: 10 },
        ]}
        activeKey="views"
        onChange={onChange}
      />
    )
    fireEvent.press(screen.getByText("Taps"))
    expect(onChange).toHaveBeenCalledWith("taps")
  })
})

describe("MessageBubble", () => {
  it("renders the message text for both sides", () => {
    render(<MessageBubble text="hello from them" fromMe={false} />)
    expect(screen.getByText("hello from them")).toBeTruthy()
    render(<MessageBubble text="hello from me" fromMe={true} />)
    expect(screen.getByText("hello from me")).toBeTruthy()
  })
})
