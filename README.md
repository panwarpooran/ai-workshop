# ai-workshop

A hands-on workshop where you can prototype new app features using AI coding agents (Claude Code, Cursor, Copilot, etc.). Clone this repo, point your agent at it, and have a working mockup of your idea running on your phone by the end of the session.

## Origin

This starter is based on the React Native prototype originally built by [@willvoutier](https://github.com/willvoutier) in `grindrllc/ai-lab/projects/grindr-rn-prototype`. Imported here with full git history preserved.

---

# Grindr RN Prototype

A bare-bones React Native scaffold of Grindr's three main tabs (Browse, Interest, Inbox) for **rapid prototyping** by PMs and designers. Modify this scaffold with an AI coding agent to mock up new features, then demo them on your phone via Expo Go. **Do not** try to ship this to the App Store — it's not meant to replace the real app.

> **For AI coding agents:** this README is your primary source of truth. Follow the conventions below. The scaffold is deliberately small — prefer editing existing files over creating new abstractions.

---

## Run it

```bash
bun install           # only needed once
bunx expo start       # starts Metro + prints a QR code
```

- **On your iPhone:** install [Expo Go](https://apps.apple.com/us/app/expo-go/id982107779), open the Camera app, scan the QR code.
- **On iOS Simulator:** press `i` in the Metro terminal.
- **In a web browser:** press `w` (fastest for layout iteration; not all native features work).

Hot reload is on — edit a file, save, app updates instantly.

### Tests

```bash
bun run test
bun run typecheck
```

---

## What's here

- **Browse tab** — 3-column grid, location bar, filter chips, Browse/Discover subtabs. Tapping a tile opens profile detail.
- **Interest tab** — Views (2-col grid) and Taps (list) subtabs.
- **Inbox tab** — Conversations list, Inbox/A-List/Albums subtabs, filter chips, album-stories row. Tapping a conversation opens the thread.
- **Profile detail screen** — photo, name, stats, Chat/Tap CTAs.
- **Thread screen** — message bubbles, input that appends a local message.

## What's NOT here

No auth, no networking, no push notifications, no Boost / Right Now / Edge / paid surfaces, no profile editing. The fourth and fifth iOS tabs (Profile, Edge) are intentionally hidden.

If you want one of these, add it as part of your prototype.

---

## Architecture in 60 seconds

```
app/                    # One file per screen (Expo Router file-based routing)
components/             # Reusable UI bits — one job each
data/                   # Mock JSON fixtures + repository functions
theme/                  # Colors, spacing, typography tokens
utils/                  # Pure helpers (format.ts, assets.ts)
assets/                 # Placeholder profile photos
```

- **Screens are dumb.** They read from `data/`, compose `components/`, and route. They do NOT inline data or define new styling systems.
- **Data flows one way:** `data/*.json` → `data/index.ts` async functions → screen `useEffect` → render.
- **Styling is NativeWind (Tailwind for RN).** Use `className="..."` on `View`/`Text`/`Pressable`. All app colors are exposed as `grindr-*` tokens — e.g. `bg-grindr-yellow`, `text-grindr-grey` (secondary text), `bg-grindr-grey-3` (divider / card surface), `bg-grindr-grey-2` (elevated surface), `bg-grindr-flame` (taps accent). They're declared in `tailwind.config.js` and resolve to hex values in `theme/colors.js`. The raw camelCase keys (`middleGrey`, `darkGrey3`, etc.) are NOT exposed to Tailwind — import them via `import { colors } from "../theme"` for JS callsites that need a hex (e.g. `placeholderTextColor`).

---

## How to prototype — worked examples

### 1. Add a new filter chip to Browse

Open `app/(tabs)/index.tsx`. Find the `<FilterChipRow>` block and add a new `<FilterChip />`:

```tsx
<FilterChip
  label="Verified"
  icon="✓"
  active={verifiedOnly}
  onPress={() => setVerifiedOnly((v) => !v)}
/>
```

Add `const [verifiedOnly, setVerifiedOnly] = useState(false);` at the top of the component, and filter `profiles` accordingly before rendering.

### 2. Add a new field to every profile

1. Edit `data/types.ts` — add the field to the `Profile` type.
2. Edit `data/profiles.json` — add the field to each profile (or a subset).
3. Edit `app/profile/[id].tsx` — render a `<Row label="…" value={…} />` for the new field.

### 3. Add a new screen

Create a file under `app/` — its path becomes its route:

- `app/feature-x.tsx` → route `/feature-x`
- `app/(tabs)/feature-x.tsx` → becomes a 4th bottom tab (also add a `<Tabs.Screen>` entry to `(tabs)/_layout.tsx`)
- `app/feature-x/[id].tsx` → route `/feature-x/:id`

Push to it with `router.push('/feature-x')` from any screen.

### 4. Add a new prototype scenario (different data)

Easiest: edit the JSON fixture directly. For example, to make every profile online, replace all `"isOnline": false` with `"isOnline": true` in `data/profiles.json`.

For scenarios that should coexist, duplicate `data/profiles.json` into `data/profiles-nightmode.json` and swap the import in `data/index.ts` for the duration of the prototype.

### 5. Add a new design token

1. Add the hex to `theme/colors.js`.
2. Tailwind auto-picks it up through `tailwind.config.js` on the next reload.
3. Use `className="bg-myNewColor"` (or `text-myNewColor`).

---

## Backend-ready for later

The `data/index.ts` functions (`getProfiles`, `getConversationById`, etc.) are all `async`. Today they resolve from in-memory JSON. To swap for a real backend later:

```ts
// Before:
export async function getProfiles(): Promise<Profile[]> {
  return profilesJson as Profile[]
}

// After:
export async function getProfiles(): Promise<Profile[]> {
  const res = await fetch("https://api.example.com/profiles")
  return res.json()
}
```

No screen code changes.

---

## Conventions

- **TypeScript strict.** No `any`. Define types in `data/types.ts` or inline when local.
- **One component per file.** Filename = component name (PascalCase). Default export is the component for screens, named export for components.
- **Imports:** relative paths (`../components/X`).
- **No state libraries.** For screen-local state, `useState`/`useReducer` is enough.
- **No network mocks.** The `data/` layer is the mock.

---

## Troubleshooting

- **Metro shouts about duplicate modules:** `bunx expo start --clear` to drop the cache.
- **Images don't appear:** verify the photo is under `assets/profiles/` and listed in `utils/assets.ts`.
- **NativeWind className has no effect:** check `tailwind.config.js` `content` globs include your file; restart with `--clear`.
- **Typed route error on `router.push`:** the target file doesn't exist yet under `app/`. Create it first.
- **Browse last row of tiles looks stretched:** the grid is 3 columns; if the profile count isn't a multiple of 3 (e.g. you added 2 profiles to `data/profiles.json`), the last row's tiles fill the remaining width via `flex-1`. Either keep the count divisible by 3 or render filler tiles.
- **`Invariant Violation: Changing numColumns on the fly`:** if you switch a `FlatList` between different `numColumns` values (e.g. 1 ↔ 2), give each variant a distinct `key` prop so React mounts a fresh list — see `app/(tabs)/interest.tsx` for an example.
