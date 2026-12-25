import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Recipe, ShoppingItem } from '@/types';
import { createId } from '@/utils/id';
import { scaleQuantity } from '@/utils/scaleQuantity';
import { removeUser, updateUser, type ByUser } from './byUser';
import { zustandStorage } from './storage';
import { useUserId } from './useAuthStore';
type State = { byUser: ByUser<ShoppingItem> };
type Actions = {
  addRecipe: (userId: string, recipe: Recipe, servings: number) => void;
  toggle: (userId: string, itemId: string) => void;
  removeChecked: (userId: string) => void;
  clear: (userId: string) => void;
  removeUserData: (userId: string) => void;
};
export const useShoppingStore = create<State & Actions>()(
  persist(
    set => ({
      byUser: {},
      // Adding the same recipe again replaces its lines, so there are no duplicates.
      addRecipe: (userId, recipe, servings) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, items => [
            ...items.filter(i => i.recipeId !== recipe.id),
            ...recipe.ingredients.map(ingredient => ({
              ...ingredient,
              quantity: scaleQuantity(
                ingredient.quantity,
                recipe.servings,
                servings,
              ),
              id: createId('s'),
              recipeId: recipe.id,
              recipeTitle: recipe.title,
              checked: false,
            })),
          ]),
        })),
      toggle: (userId, itemId) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, items =>
            items.map(i =>
              i.id === itemId ? { ...i, checked: !i.checked } : i,
            ),
          ),
        })),
      removeChecked: userId =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, items =>
            items.filter(i => !i.checked),
          ),
        })),
      clear: userId =>
        set(s => ({ byUser: updateUser(s.byUser, userId, () => []) })),
      removeUserData: userId =>
        set(s => ({ byUser: removeUser(s.byUser, userId) })),
    }),
    { name: 'shopping', storage: createJSONStorage(() => zustandStorage) },
  ),
);
const NONE: ShoppingItem[] = [];
export const useShoppingItems = (): ShoppingItem[] => {
  const userId = useUserId();
  return useShoppingStore(s => s.byUser[userId] ?? NONE);
};
export const useCheckedCount = (): number => {
  const userId = useUserId();
  return useShoppingStore(
    s => (s.byUser[userId] ?? NONE).filter(i => i.checked).length,
  );
};
