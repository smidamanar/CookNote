export const CATEGORIES = [
  'entree',
  'plat',
  'dessert',
  'soupe',
  'salade',
] as const;
export const DIFFICULTIES = ['facile', 'moyen', 'difficile'] as const;
export type Category = (typeof CATEGORIES)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];
export type Ingredient = { name: string; quantity: number; unit: string };
export type Recipe = {
  readonly id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: number;
  servings: number;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
};
export type RecipeDraft = Omit<Recipe, 'id'>;
export type User = { readonly id: string; name: string; email: string };
export type Account = User & { salt: string; passwordHash: string };
export type ShoppingItem = Ingredient & {
  readonly id: string;
  recipeId: Recipe['id'];
  recipeTitle: string;
  checked: boolean;
};
export type JournalEntry = {
  readonly id: string;
  recipeId: Recipe['id'];
  recipeTitle: string;
  photoUri: string;
  date: string;
  rating: number;
  comment: string;
};
export type Status = 'idle' | 'loading' | 'success' | 'error';
