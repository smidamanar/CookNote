import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import BootSplash from 'react-native-bootsplash';

import { useHydrated } from '@/hooks/useHydrated';
import { CameraScreen } from '@/screens/CameraScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { ScanScreen } from '@/screens/ScanScreen';
import { useAuthStore } from '@/store/useAuthStore';

import { MainTabs } from './MainTabs';
import { AuthStack } from './Stacks';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const hydrated = useHydrated();

  const isLoggedIn = useAuthStore(
    state => state.sessionUserId !== null,
  );

  useEffect(() => {
    if (hydrated) {
      BootSplash.hide({ fade: true }).catch(() => undefined);
    }
  }, [hydrated]);

  if (!hydrated) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <Stack.Group navigationKey="authenticated">
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ presentation: 'fullScreenModal' }}
          />
          <Stack.Screen
            name="Scan"
            component={ScanScreen}
            options={{ presentation: 'modal' }}
          />
        </Stack.Group>
      ) : (
        <Stack.Group navigationKey="guest">
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
}
