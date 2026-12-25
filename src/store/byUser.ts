/** Every private store is a "drawer per user": { userId: list }. */
export type ByUser<T> = Record<string, T[]>;
export function updateUser<T>(
  map: ByUser<T>,
  userId: string,
  change: (list: T[]) => T[],
): ByUser<T> {
  return { ...map, [userId]: change(map[userId] ?? []) };
}
export function removeUser<T>(map: ByUser<T>, userId: string): ByUser<T> {
  return Object.fromEntries(
    Object.entries(map).filter(([key]) => key !== userId),
  );
}
