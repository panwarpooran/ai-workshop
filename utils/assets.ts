/**
 * Returns a backend image URI when available.
 * Undefined `photoUrl` means a bundled fixture profile, so use a deterministic
 * randomuser.me portrait. Null means a backend profile explicitly had no photo
 * hash, so leave the image blank instead of showing the wrong person.
 */
export function getProfilePhoto(photoIndex: number, photoUrl?: string | null) {
  if (photoUrl) {
    return { uri: photoUrl }
  }

  if (photoUrl === null) {
    return undefined
  }

  return { uri: `https://randomuser.me/api/portraits/men/${photoIndex % 100}.jpg` }
}
