import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { recipeRepository } from '@/repositories/recipeRepository';
import {
  CATEGORIES,
  type Category,
  type Recipe,
  type RecipeDraft,
  type Status,
} from '@/types';
import { createId, toMessage } from '@/utils/id';
import { removeUser, updateUser, type ByUser } from './byUser';
import { zustandStorage } from './storage';
import { useAuthStore, useUserId } from './useAuthStore';
import { useFavoritesStore } from './useFavoritesStore';
export type HomeData = { daily: Recipe; counts: number[] };
type State = {
  catalog: Recipe[];
  status: Status;
  error: string | null;
  mine: ByUser<Recipe>;
};
type Actions = {
  loadCatalog: () => Promise<void>;
  fetchById: (id: string) => Promise<Recipe>;
  fetchByCategory: (category: Category) => Promise<Recipe[]>;
  fetchHome: () => Promise<HomeData>;
  search: (text: string) => Promise<Recipe[]>;
  addRecipe: (userId: string, draft: RecipeDraft) => void;
  updateRecipe: (userId: string, id: string, draft: RecipeDraft) => void;
  deleteRecipe: (userId: string, id: string) => void;
  removeUserData: (userId: string) => void;
};
export const useRecipesStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      catalog: [],
      status: 'idle',
      error: null,
      mine: {},
      loadCatalog: async () => {
        set({ status: 'loading', error: null });
        try {
          set({ catalog: await recipeRepository.getAll(), status: 'success' });
        } catch (error) {
          set({ status: 'error', error: toMessage(error) });
        }
      },
      fetchById: async id => {
        const userId = useAuthStore.getState().sessionUserId ?? '';
        const own = get().mine[userId]?.find(r => r.id === id);
        return own ?? recipeRepository.getById(id);
      },
      fetchByCategory: category => recipeRepository.getByCategory(category),
      fetchHome: async () => {
        const [daily, lists] = await Promise.all([
          recipeRepository.getRandom(),
          Promise.all(CATEGORIES.map(c => recipeRepository.getByCategory(c))),
        ]);

        return {
          daily,
          counts: lists.map(list => list.length),
        };
      },
      search: text => recipeRepository.search(text),
      addRecipe: (userId, draft) =>
        set(s => ({
          mine: updateUser(s.mine, userId, list => [
            { ...draft, id: createId('me') },
            ...list,
          ]),
        })),
      updateRecipe: (userId, id, draft) =>
        set(s => ({
          mine: updateUser(s.mine, userId, list =>
            list.map(r => (r.id === id ? { ...draft, id } : r)),
          ),
        })),
      deleteRecipe: (userId, id) => {
        useFavoritesStore.getState().remove(userId, id);

        set(s => ({
          mine: updateUser(s.mine, userId, list =>
            list.filter(r => r.id !== id),
          ),
        }));
      },
      removeUserData: userId =>
        set(s => ({ mine: removeUser(s.mine, userId) })),
    }),
    {
      name: 'recipes',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ mine }) => ({ mine }),
    },
  ),
);
// A constant empty list: a new [] on each render would re-render forever.
const NONE: Recipe[] = [];
export const useMyRecipes = (): Recipe[] => {
  const userId = useUserId();
  return useRecipesStore(s => s.mine[userId] ?? NONE);
};
