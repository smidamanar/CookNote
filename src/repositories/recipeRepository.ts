import data from '@assets/data/recipes.json';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { Category, Recipe } from '@/types';
import { isRecipe } from '@/utils/guards';
import { wait } from '@/utils/id';
export class RecipeNotFoundError extends Error {
  constructor(id: string) {
    super(`Aucune recette avec l'identifiant « ${id} »`);
    this.name = 'RecipeNotFoundError';
  }
}
let requestCount = 0;
/** Behaves like a server: waits 300 to 800 ms and can simulate failures. */
async function request(): Promise<Recipe[]> {
  await wait(300 + Math.random() * 500);
  requestCount += 1;
  if (useSettingsStore.getState().simulateErrors && requestCount % 3 === 0) {
    throw new Error('Erreur simulée. Réessayez.');
  }
  const raw: unknown[] = data;
  return raw.filter(isRecipe);
}
export const recipeRepository = {
  getAll: (): Promise<Recipe[]> => request(),
  async getById(id: string): Promise<Recipe> {
    const recipe = (await request()).find(r => r.id === id);
    if (recipe === undefined) throw new RecipeNotFoundError(id);
    return recipe;
  },
  async getByCategory(category: Category): Promise<Recipe[]> {
    return (await request()).filter(r => r.category === category);
  },
  async search(text: string): Promise<Recipe[]> {
    const query = text.trim().toLowerCase();
    return (await request()).filter(
      r =>
        r.title.toLowerCase().includes(query) ||
        r.ingredients.some(i => i.name.toLowerCase().includes(query)),
    );
  },
  async getRandom(): Promise<Recipe> {
    const all = await request();
    const recipe = all[Math.floor(Math.random() * all.length)];
    if (recipe === undefined) throw new Error('Le catalogue est vide');
    return recipe;
  },
};
