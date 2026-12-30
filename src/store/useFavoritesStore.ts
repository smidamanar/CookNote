import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { removeUser, updateUser, type ByUser } from './byUser';
import { zustandStorage } from './storage';
import { useUserId } from './useAuthStore';

type State = { byUser: ByUser<string> };

type Actions = {
  toggle: (userId: string, recipeId: string) => void;
  remove: (userId: string, recipeId: string) => void;
  removeUserData: (userId: string) => void;
};

export const useFavoritesStore = create<State & Actions>()(
  persist(
    set => ({
      byUser: {},

      toggle: (userId, recipeId) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, ids =>
            ids.includes(recipeId)
              ? ids.filter(id => id !== recipeId)
              : [...ids, recipeId],
          ),
        })),

      remove: (userId, recipeId) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, ids =>
            ids.filter(id => id !== recipeId),
          ),
        })),

      removeUserData: userId =>
        set(s => ({ byUser: removeUser(s.byUser, userId) })),
    }),
    { name: 'favorites', storage: createJSONStorage(() => zustandStorage) },
  ),
);

const NONE: string[] = [];

export const useFavoriteIds = (): string[] => {
  const userId = useUserId();
  return useFavoritesStore(s => s.byUser[userId] ?? NONE);
};
