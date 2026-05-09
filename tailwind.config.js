const colors = require("./theme/colors.js")
const spacing = require("./theme/spacing.js")
const typography = require("./theme/typography.js")

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // All app colors are exposed as `grindr-*` so there is exactly one
      // naming convention in className strings. The raw camelCase keys live
      // on `theme/colors.js` for JS consumers (e.g. tab bar tints) but are
      // intentionally NOT spread in here.
      colors: {
        "grindr-black": colors.pureBlack,
        "grindr-white": colors.pureWhite,
        "grindr-yellow": colors.goldenRod,
        "grindr-gold": colors.goldStarGay,
        "grindr-online": colors.limeTime,
        "grindr-flame": colors.throbRed,
        "grindr-unread": colors.ketchupStain,
        // Greys, darkest → lightest (matches iOS Swatch.swift).
        "grindr-grey-4": colors.darkGrey4,
        "grindr-grey-3": colors.darkGrey3,
        "grindr-grey-2": colors.darkGrey2,
        "grindr-grey-1": colors.darkGrey1,
        "grindr-grey-0": colors.darkGrey0,
        "grindr-grey": colors.middleGrey,
        "grindr-grey-light": colors.grey2,
        "grindr-grey-lighter": colors.grey1,
        "grindr-off-white": colors.offWhite,
      },
      spacing,
      fontFamily: typography.fontFamily,
      fontSize: typography.fontSize,
      fontWeight: typography.fontWeight,
    },
  },
  plugins: [],
}
