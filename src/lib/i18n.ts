import type { TFunction } from 'i18next'

/** Reads an array/object resource (returnObjects) with a type. */
export const tList = <T = string>(t: TFunction, key: string): T[] => {
  const value = t(key, { returnObjects: true }) as unknown
  return Array.isArray(value) ? (value as T[]) : []
}
