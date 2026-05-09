// @ts-check
import expoConfig from "eslint-config-expo/flat.js"

export default [
  ...expoConfig,
  {
    ignores: ["node_modules/**", ".expo/**", "dist/**", "expo-env.d.ts", "nativewind-env.d.ts"],
  },
]
