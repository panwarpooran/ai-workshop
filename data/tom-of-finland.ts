// Static require() map mirrors utils/assets.ts — Metro requires literal paths.
// topCropPercent shifts the cover-crop anchor: 0 = pure top anchor (default),
// 100 = pure bottom anchor. Use a small positive value for images with
// whitespace above the sketch so the cover crop also trims the top.
export type TomOfFinlandEntry = {
  image: number
  caption: string
  topCropPercent?: number
}

export const tomOfFinland: TomOfFinlandEntry[] = [
  {
    image: require("../assets/tom-of-finland/01.jpg"),
    caption: "Pull harder. The hands are busy.",
  },
  {
    image: require("../assets/tom-of-finland/02.jpg"),
    caption: "Pull down. His pants did too.",
    topCropPercent: 15,
  },
  {
    image: require("../assets/tom-of-finland/03.jpg"),
    caption: "Daddy doesn't refresh. He summons.",
    topCropPercent: 30,
  },
  {
    image: require("../assets/tom-of-finland/04.jpg"),
    caption: "Refresh. The grid's still staring.",
    topCropPercent: 12,
  },
  {
    image: require("../assets/tom-of-finland/05.jpg"),
    caption: "Refresh. Chat him before he walks offline.",
  },
  {
    image: require("../assets/tom-of-finland/06.jpg"),
    caption: "Pull down. Someone pulled up for you.",
  },
]
