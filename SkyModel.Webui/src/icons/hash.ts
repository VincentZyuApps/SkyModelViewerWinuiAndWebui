export function fnv1a32(value: string): number {
  let hash = 2166136261
  for (const byte of new TextEncoder().encode(value)) {
    hash ^= byte
    hash = Math.imul(hash, 16777619) >>> 0
  }
  return hash >>> 0
}
