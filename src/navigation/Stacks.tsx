import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CategoryScreen } from '@/screens/CategoryScreen';
import { DiscoverScreen } from '@/screens/DiscoverScreen';
import { EntryDetailScreen } from '@/screens/EntryDetailScreen';
import { JournalScreen } from '@/screens/JournalScreen';
import { LoginScreen } from '@/screens/LoginScreen';
import { MyRecipesScreen } from '@/screens/MyRecipesScreen';
import { NewEntryScreen } from '@/screens/NewEntryScreen';
import { RecipeDetailScreen } from '@/screens/RecipeDetailScreen';
import { RecipeFormScreen } from '@/screens/RecipeFormScreen';
import { RegisterScreen } from '@/screens/RegisterScreen';
import type {
  AuthStackParamList,
  DiscoverStackParamList,
  JournalStackParamList,
  MineStackParamList,
} from './types';
const Auth = createNativeStackNavigator<AuthStackParamList>();
const Discover = createNativeStackNavigator<DiscoverStackParamList>();
const Mine = createNativeStackNavigator<MineStackParamList>();
const Journal = createNativeStackNavigator<JournalStackParamList>();
const options = { headerShown: false } as const;
export function AuthStack() {
  return (
    <Auth.Navigator screenOptions={options}>
      <Auth.Screen name="Login" component={LoginScreen} />
      <Auth.Screen name="Register" component={RegisterScreen} />
    </Auth.Navigator>
  );
}
export function DiscoverStack() {
  return (
    <Discover.Navigator screenOptions={options}>
      <Discover.Screen name="Discover" component={DiscoverScreen} />
      <Discover.Screen name="Category" component={CategoryScreen} />
      <Discover.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </Discover.Navigator>
  );
}
export function MineStack() {
  return (
    <Mine.Navigator screenOptions={options}>
      <Mine.Screen name="MyRecipes" component={MyRecipesScreen} />
      <Mine.Screen name="RecipeForm" component={RecipeFormScreen} />
      <Mine.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </Mine.Navigator>
  );
}
export function JournalStack() {
  return (
    <Journal.Navigator screenOptions={options}>
      <Journal.Screen name="Journal" component={JournalScreen} />
      <Journal.Screen name="NewEntry" component={NewEntryScreen} />
      <Journal.Screen name="EntryDetail" component={EntryDetailScreen} />
    </Journal.Navigator>
  );
}
