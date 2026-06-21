/**
 * Array utilities — depends on @/string
 */
import { capitalize } from '@/string'

/**
 * Splits an array into chunks of the given size.
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (size <= 0) throw new Error('Chunk size must be greater than 0')
  const result: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size))
  }
  return result
}

/**
 * Returns a new array with only unique elements (uses Set, preserves order).
 */
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)]
}

/**
 * Groups array elements by a key derived from each element.
 */
export function groupBy<T, K extends string | number | symbol>(
  array: T[],
  keyFn: (item: T) => K,
): Record<K, T[]> {
  const result = {} as Record<K, T[]>
  for (const item of array) {
    const key = keyFn(item)
    ;(result[key] ??= []).push(item)
  }
  return result
}

/**
 * Creates an array of element names, each capitalized.
 * Demonstrates inter-package dependency via @ alias.
 */
export function namedList(names: string[]): string[] {
  return names.map((name) => capitalize(name))
}

/**
 * Shuffles an array in-place using the Fisher-Yates algorithm.
 * Returns the same array reference.
 */
export function shuffle<T>(array: T[]): T[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}
