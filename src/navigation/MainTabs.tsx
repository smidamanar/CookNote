import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { ShoppingScreen } from '@/screens/ShoppingScreen';
import { useTheme } from '@/theme/ThemeContext';
import { DiscoverStack, JournalStack, MineStack } from './Stacks';
import type { TabParamList } from './types';
const Tab = createBottomTabNavigator<TabParamList>();
const tabs: Record<keyof TabParamList, { title: string; emoji: string }> = {
  DiscoverTab: { title: 'Découvrir', emoji: '🔎' },
  MineTab: { title: 'Mes recettes', emoji: '📖' },
  ShoppingTab: { title: 'Courses', emoji: '🛒' },
  JournalTab: { title: 'Carnet', emoji: '📸' },
};
export function MainTabs() {
  const { colors } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        title: tabs[route.name].title,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>
            {tabs[route.name].emoji}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="DiscoverTab" component={DiscoverStack} />
      <Tab.Screen name="MineTab" component={MineStack} />
      <Tab.Screen name="ShoppingTab" component={ShoppingScreen} />
      <Tab.Screen name="JournalTab" component={JournalStack} />
    </Tab.Navigator>
  );
}
