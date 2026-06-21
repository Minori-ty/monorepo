/**
 * Type utilities
 */

/** Makes the given type or null */
export type Nullable<T> = T | null

/** Recursively make all properties readonly */
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]
}

/** Extracts the element type from an array */
export type ArrayElement<T extends readonly unknown[]> = T extends readonly (infer E)[] ? E : never

/**
 * A tagged type-brand for nominal typing.
 * @example
 * type UserId = Brand<string, 'UserId'>
 */
export type Brand<T, BrandName extends string> = T & { __brand: BrandName }
