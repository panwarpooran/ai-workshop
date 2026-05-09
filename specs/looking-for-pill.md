# PRD: "Looking for" status pill on Browse

## Goal
Help users find others who match their immediate intent
(Tonight, Friends, Coffee, Dates, Now) without opening every profile.

## Core behavior
1. As a user I see a "Looking for" pill on each profile tile in
   Browse, color-coded by status, when the profile has set one.
2. As a user I tap the new "Looking for" filter chip at the top of
   Browse to cycle through Tonight → Friends → Coffee → Dates → Now → all.
3. As a user, when the filter is active, the cascade only shows
   profiles whose status matches.

## Out of scope
- Profile editing UI (status is mocked in data/profiles.json).
- Push notifications when a friend's status changes.

## Design references
- Existing FilterChip: components/FilterChip.tsx
- Profile tile to modify: components/ProfileTile.tsx

## Constraints
- Use only existing grindr-* tokens. No new colors in theme/colors.js.
- TypeScript strict, no `any`.
- Pill background per status:
    Tonight, Now → bg-grindr-flame, white text
    Friends      → bg-grindr-yellow, black text
    Coffee       → bg-grindr-grey-2, white text
    Dates        → bg-grindr-online, black text

## Acceptance criteria
- [ ] Profile type has lookingFor field (typed union, nullable)
- [ ] At least 8 profiles in fixture have lookingFor populated
- [ ] Pill renders with correct color per status, hidden when null
- [ ] Filter chip cycles through statuses + clear, filters cascade
- [ ] No new colors in theme/colors.js
- [ ] App passes `bun run typecheck`
