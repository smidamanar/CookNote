import type { RecipeDraft } from '@/types';
import { isPositiveNumber } from '@/utils/numbers';
/** One optional error message per field. An empty object means "all good". */
export type Errors<T extends string> = Partial<Record<T, string>>;
export type RegisterValues = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};
export function validateRegister(
  v: RegisterValues,
): Errors<keyof RegisterValues> {
  const errors: Errors<keyof RegisterValues> = {};
  if (v.name.trim().length < 2) errors.name = 'Nom trop court';
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = 'Email invalide';
  if (v.password.length < 8) errors.password = '8 caractères minimum';
  if (v.confirm !== v.password)
    errors.confirm = 'Les mots de passe sont différents';
  return errors;
}
type RecipeField =
  | 'title'
  | 'durationMin'
  | 'servings'
  | 'ingredients'
  | 'steps';
export function validateRecipe(r: RecipeDraft): Errors<RecipeField> {
  const errors: Errors<RecipeField> = {};
  if (r.title.trim() === '') errors.title = 'Titre obligatoire';
  if (!isPositiveNumber(r.durationMin)) errors.durationMin = 'Nombre > 0';
  if (!isPositiveNumber(r.servings)) errors.servings = 'Nombre > 0';
  if (
    r.ingredients.length === 0 ||
    r.ingredients.some(i => i.name.trim() === '' || !isPositiveNumber(i.quantity))
  ) {
    errors.ingredients =
      'Au moins 1 ingrédient, chacun avec un nom et une quantité > 0';
  }
  if (r.steps.length === 0 || r.steps.some(s => s.trim() === '')) {
    errors.steps = 'Au moins 1 étape, sans ligne vide';
  }
  return errors;
}
export function isValidDate(text: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
}
