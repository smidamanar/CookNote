import { Alert, StyleSheet, Switch, View } from 'react-native';
import { AppText, Button, Card } from '@/components/atoms';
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
import { useSettingsStore } from '@/store/useSettingsStore';
import { useShoppingStore } from '@/store/useShoppingStore';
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
  const logout = useAuthStore(s => s.logout);
  const deleteAccount = useAuthStore(s => s.deleteAccount);
  const simulate = useSettingsStore(s => s.simulateErrors);
  const toggleSimulate = useSettingsStore(s => s.toggleSimulateErrors);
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
  return (
    <AppLayout
      title="Profil"
      onBack={() => navigation.goBack()}
      safeEdges={['top', 'bottom']}
    >
      <AppText variant="title">👋 {user?.name}</AppText>
      <AppText color="muted">{user?.email}</AppText>
      <View style={styles.grid}>
        <Stat value={favorites} label="Favoris" />
        <Stat value={created} label="Recettes créées" />
        <Stat value={cooked} label="Plats réalisés" />
        <Stat value={average.toFixed(1)} label="Note moyenne" />
      </View>
      <Card>
        <View style={styles.row}>
          <AppText>🌙 Thème sombre</AppText>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>
        <View style={styles.row}>
          <AppText>🧪 Simuler des erreurs</AppText>
          <Switch value={simulate} onValueChange={toggleSimulate} />
        </View>
      </Card>
      <Button label="Se déconnecter" variant="secondary" onPress={logout} />
      <Button
        label="Supprimer mon compte"
        variant="danger"
        onPress={confirmDeleteAccount}
      />
    </AppLayout>
  );
}
const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  stat: { width: '47%', alignItems: 'center' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
