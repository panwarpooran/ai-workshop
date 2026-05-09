// TS re-exports. The source of truth is theme/*.js (CJS) so tailwind.config.js
// can require() them directly. This file provides typed access for app code.

// eslint-disable-next-line @typescript-eslint/no-require-imports
const colorsJs = require("./colors.js") as Record<string, string>

export const colors = colorsJs
export type ColorName = keyof typeof colorsJs
