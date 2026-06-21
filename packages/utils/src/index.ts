/**
 * @nhentai/utils — comprehensive utility library
 *
 * All imports are resolved via `@` path alias configured in tsdown.config.ts.
 * Inter-package dependency graph:
 *   types  ←  string  ←  array
 *     ↑          ↑
 *     └── math ──┘
 */

// --- types ---
export type { Nullable, DeepReadonly, ArrayElement, Brand } from '@/types'

// --- string ---
export { capitalize, truncate, toKebab, isBlank } from '@/string'

// --- array ---
export { chunk, unique, groupBy, namedList, shuffle } from '@/array'

// --- math ---
export { clamp, lerp, round, randomInt, parseNumberString } from '@/math'
