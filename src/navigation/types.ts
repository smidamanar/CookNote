import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Category, JournalEntry, Recipe } from '@/types';
export type AuthStackParamList = { Login: undefined; Register: undefined };
export type DiscoverStackParamList = {
  Discover: undefined;
  Category: { category: Category };
  RecipeDetail: { id: Recipe['id'] };
};
export type MineStackParamList = {
  MyRecipes: undefined;
  RecipeForm: { id?: Recipe['id'] } | undefined;
  RecipeDetail: { id: Recipe['id'] };
};
export type JournalStackParamList = {
  Journal: undefined;
  NewEntry: { id?: JournalEntry['id'] } | undefined;
  EntryDetail: { id: JournalEntry['id'] };
};
export type TabParamList = {
  DiscoverTab: NavigatorScreenParams<DiscoverStackParamList>;
  MineTab: NavigatorScreenParams<MineStackParamList>;
  ShoppingTab: undefined;
  JournalTab: NavigatorScreenParams<JournalStackParamList>;
};
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<TabParamList>;
  Profile: undefined;
  Camera: undefined;
  Scan: undefined;
};
export type AuthProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;
export type DiscoverProps<T extends keyof DiscoverStackParamList> =
  NativeStackScreenProps<DiscoverStackParamList, T>;
export type MineProps<T extends keyof MineStackParamList> =
  NativeStackScreenProps<MineStackParamList, T>;
export type JournalProps<T extends keyof JournalStackParamList> =
  NativeStackScreenProps<JournalStackParamList, T>;
export type RootProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
