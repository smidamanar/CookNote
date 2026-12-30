
import { Alert, StyleSheet, Switch, View } from 'react-native';

import { AppIcon, AppText, Button, Card } from '@/components/atoms';
import { GuestPrompt } from '@/components/molecules/GuestPrompt';
import { AppLayout } from '@/components/templates';
import type { RootProps } from '@/navigation/types';
import { useAuthStore, useCurrentUser, useUserId } from '@/store/useAuthStore';
import { useFavoriteIds, useFavoritesStore } from '@/store/useFavoritesStore';
import {
  useAverageRating,
  useEntries,
  useJournalStore,
} from '@/store/useJournalStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <Card style={styles.stat}>
      <AppText variant="hero" color="primary">
        {value}
      </AppText>
      <AppText variant="caption" color="muted">
        {label}
      </AppText>
    </Card>
  );
}

export function ProfileScreen({ navigation }: RootProps<'Profile'>) {
  const userId = useUserId();
  const user = useCurrentUser();

  const { isDark, toggleTheme } = useTheme();

  const logout = useAuthStore(state => state.logout);
  const deleteAccount = useAuthStore(state => state.deleteAccount);

  const simulate = useSettingsStore(state => state.simulateErrors);
  const toggleSimulate = useSettingsStore(
    state => state.toggleSimulateErrors,
  );


  const favorites = useFavoriteIds().length;
  const created = useMyRecipes().length;
  const cooked = useEntries().length;
  const average = useAverageRating();

  function confirmDeleteAccount() {
    Alert.alert('Supprimer le compte', 'Toutes vos données seront effacées.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          useRecipesStore.getState().removeUserData(userId);
          useFavoritesStore.getState().removeUserData(userId);
          useShoppingStore.getState().removeUserData(userId);
          useJournalStore.getState().removeUserData(userId);
          deleteAccount();
        },
      },
    ]);
  }

  if (userId === '') {
    return (
      <AppLayout
        title="Profil"
        onBack={() => navigation.goBack()}
        safeEdges={['top', 'bottom']}
      >
        <GuestPrompt
          title="Bienvenue sur CookNote !"
          message="Vous utilisez actuellement CookNote en mode invité. Connectez-vous ou créez un compte pour retrouver vos recettes, favoris, courses et votre carnet."
          onLogin={() => navigation.navigate('Auth', { screen: 'Login' })}
          onRegister={() => navigation.navigate('Auth', { screen: 'Register' })}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Profil"
      onBack={() => navigation.goBack()}
      safeEdges={['top', 'bottom']}
    >
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <AppIcon name="user" size={28} color="#F4511E" />
        </View>

        <View style={styles.userInfo}>
          <AppText variant="title">{user?.name}</AppText>
          <AppText color="muted">{user?.email}</AppText>
        </View>
      </View>

      <View style={styles.grid}>
        <Stat value={favorites} label="Favoris" />
        <Stat value={created} label="Recettes créées" />
        <Stat value={cooked} label="Plats réalisés" />
        <Stat value={average.toFixed(1)} label="Note moyenne" />
      </View>

      <Card>
        <View style={styles.row}>
          <View style={styles.settingLabel}>
            <AppIcon name="settings" size={20} color="#F4511E" />
            <AppText>Thème sombre</AppText>
          </View>

          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>

        <View style={styles.row}>
          <View style={styles.settingLabel}>
            <AppIcon name="alert" size={20} color="#F4511E" />
            <AppText>Simuler des erreurs</AppText>
          </View>
          <Switch value={simulate} onValueChange={toggleSimulate} />
        </View>
      </Card>

      <Button
        label="Se déconnecter"
        variant="secondary"
        onPress={logout}
      />

      <Button
        label="Supprimer mon compte"
        variant="danger"
        onPress={confirmDeleteAccount}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F4511E18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  stat: {
    width: '47%',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
