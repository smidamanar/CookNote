import { createBottomTabNavigator, type BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Pressable } from 'react-native';
import {
  BookOpen,
  Compass,
  NotebookPen,
  ShoppingBasket,
} from 'lucide-react-native';

import { ShoppingScreen } from '@/screens/ShoppingScreen';
import { useTheme } from '@/theme/ThemeContext';
import { DiscoverStack, JournalStack, MineStack } from './Stacks';
import type { TabParamList } from './types';

function TabBarButton(props: BottomTabBarButtonProps) {
  return (
    <Pressable
      {...props}
      android_ripple={{ color: 'transparent' }}
    />
  );
}

const Tab = createBottomTabNavigator<TabParamList>();

const tabs = {
  DiscoverTab: {
    title: 'Découvrir',
  },
  MineTab: {
    title: 'Mes recettes',
  },
  ShoppingTab: {
    title: 'Courses',
  },
  JournalTab: {
    title: 'Carnet',
  },
};

function renderTabIcon(
  routeName: keyof TabParamList,
  focused: boolean,
  color: string,
) {
  const iconProps = {
    size: 22,
    color,
    strokeWidth: focused ? 2.5 : 2,
  };

  switch (routeName) {
    case 'DiscoverTab':
      return <Compass {...iconProps} />;

    case 'MineTab':
      return <BookOpen {...iconProps} />;

    case 'ShoppingTab':
      return <ShoppingBasket {...iconProps} />;

    case 'JournalTab':
      return <NotebookPen {...iconProps} />;

    default:
      return null;
  }
}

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
          elevation: 0,
          shadowOpacity: 0,
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: 0,
        },
        tabBarButton: TabBarButton,
        tabBarIcon: ({ focused, color }) =>
          renderTabIcon(route.name, focused, color),
      })}
    >
      <Tab.Screen name="DiscoverTab" component={DiscoverStack} />
      <Tab.Screen name="MineTab" component={MineStack} />
      <Tab.Screen name="ShoppingTab" component={ShoppingScreen} />
      <Tab.Screen name="JournalTab" component={JournalStack} />
    </Tab.Navigator>
  );
}