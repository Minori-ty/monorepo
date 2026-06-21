/**
 * Math utilities — depends on @/types and @/string
 */
import type { Nullable } from '@/types'
import { isBlank } from '@/string'

/**
 * Clamps a value between `min` and `max`.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Linear interpolation between `a` and `b` by `t`.
 * `t` is clamped between 0 and 1.
 */
export function lerp(a: number, b: number, t: number): number {
  const clampedT = clamp(t, 0, 1)
  return a + (b - a) * clampedT
}

/**
 * Rounds a number to the given number of decimal places.
 */
export function round(value: number, decimals = 0): number {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

/**
 * Generates a random integer between `min` and `max` (inclusive).
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Validates a numeric string — returns the parsed number or null.
 * Uses `isBlank` from @/string to validate input.
 */
export function parseNumberString(value: Nullable<string>): number | null {
  if (isBlank(value)) return null
  const parsed = Number(value)
  return Number.isNaN(parsed) ? null : parsed
}
