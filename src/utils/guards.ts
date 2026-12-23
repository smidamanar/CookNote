import {
  CATEGORIES,
  DIFFICULTIES,
  type Ingredient,
  type Recipe,
} from '@/types';
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
function isIngredient(value: unknown): value is Ingredient {
  return (
    isObject(value) &&
    typeof value.name === 'string' &&
    typeof value.quantity === 'number' &&
    typeof value.unit === 'string'
  );
}
export function isRecipe(value: unknown): value is Recipe {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    CATEGORIES.some(c => c === value.category) &&
    DIFFICULTIES.some(d => d === value.difficulty) &&
    typeof value.durationMin === 'number' &&
    typeof value.servings === 'number' &&
    typeof value.image === 'string' &&
    Array.isArray(value.ingredients) &&
    value.ingredients.every(isIngredient) &&
    Array.isArray(value.steps) &&
    value.steps.every(s => typeof s === 'string')
  );
}
