/**
 * String utilities — depends on @/types
 */
import type { Nullable } from '@/types'

/**
 * Capitalizes the first letter of a string.
 * Returns null if the input is null or undefined.
 */
export function capitalize<S extends string>(value: S): Capitalize<S>
export function capitalize(value: Nullable<string>): null
export function capitalize(value: Nullable<string>): string | null {
  if (value == null) return null
  return (value.charAt(0).toUpperCase() + value.slice(1)) as Capitalize<string>
}

/**
 * Truncates a string to `maxLength`, appending `ellipsis` if truncated.
 * Returns null if the input is null or undefined.
 */
export function truncate(value: Nullable<string>, maxLength = 50, ellipsis = '…'): string | null {
  if (value == null) return null
  if (value.length <= maxLength) return value
  return value.slice(0, maxLength - ellipsis.length) + ellipsis
}

/**
 * Converts a camelCase or PascalCase string to kebab-case.
 */
export function toKebab(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

/**
 * Checks if a string is empty or contains only whitespace.
 */
export function isBlank(value: Nullable<string>): boolean {
  return value == null || value.trim().length === 0
}
