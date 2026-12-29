import type { Category, Difficulty } from '@/types';
export type Colors = {
  background: string;
  card: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  onPrimary: string;
  accent: string;
  success: string;
  danger: string;
};
export const lightColors: Colors = {
  background: '#FFF7F0',
  card: '#FFFFFF',
  text: '#231B2E',
  muted: '#776E86',
  border: '#F1E4D8',
  primary: '#F4511E',
  onPrimary: '#FFFFFF',
  accent: '#FFB300',
  success: '#12A06A',
  danger: '#E5294E',
};
export const darkColors: Colors = {
  background: '#14111D',
  card: '#221D31',
  text: '#FBF7FF',
  muted: '#ADA5C0',
  border: '#342D48',
  primary: '#FF7043',
  onPrimary: '#1B1220',
  accent: '#FFCA28',
  success: '#3DDC97',
  danger: '#FF6B81',
};
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24 } as const;
export const radius = { sm: 10, md: 16, lg: 24, full: 999 } as const;
export const typography = {
  hero: { fontSize: 30, fontWeight: '800' },
  title: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '500' },
} as const;
export type ColorName = keyof Colors;
export type TextVariant = keyof typeof typography;
// Record<Category, ...> : add a category and TypeScript forces you to complete this table.
export const categoryMeta: Record<
  Category,
  { label: string; icon: 'salad' | 'chef' | 'cake' | 'soup' | 'leaf'; color: string }
> = {
  entree: { label: 'Entrées', icon: 'salad', color: '#2EC4B6' },
  plat: { label: 'Plats', icon: 'chef', color: '#FF6B35' },
  dessert: { label: 'Desserts', icon: 'cake', color: '#EF5DA8' },
  soupe: { label: 'Soupes', icon: 'soup', color: '#FFA62B' },
  salade: { label: 'Salades', icon: 'leaf', color: '#70B62C' },
};
export const difficultyLabel: Record<Difficulty, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};
