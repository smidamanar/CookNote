import { useMemo } from 'react';
import { Alert, Pressable, SectionList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useShallow } from 'zustand/react/shallow';
import { AppText, Button, Card, Chip } from '@/components/atoms';
import { StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import { useUserId } from '@/store/useAuthStore';
import {
  useCheckedCount,
  useShoppingItems,
  useShoppingStore,
} from '@/store/useShoppingStore';
import { spacing } from '@/theme';
import type { ShoppingItem } from '@/types';
export function ShoppingScreen() {
  const root = useNavigation();
  const userId = useUserId();
  const items = useShoppingItems();
  const checked = useCheckedCount();
  const { toggle, removeChecked, clear } = useShoppingStore(
    useShallow(s => ({
      toggle: s.toggle,
      removeChecked: s.removeChecked,
      clear: s.clear,
    })),
  );
  // [items] -> { recipeTitle: [items] } -> [{ title, data }]
  const sections = useMemo(() => {
    const groups = items.reduce<Record<string, ShoppingItem[]>>((acc, item) => {
      acc[item.recipeTitle] = [...(acc[item.recipeTitle] ?? []), item];
      return acc;
    }, {});
    return Object.entries(groups).map(([title, data]) => ({ title, data }));
  }, [items]);
  function confirmClear() {
    Alert.alert('Tout vider', 'Supprimer toute la liste ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Vider', style: 'destructive', onPress: () => clear(userId) },
    ]);
  }
  return (
    <AppLayout
      title="Courses"
      scrollable={false}
      headerRight={
        <Chip label="👤 Profil" onPress={() => root.navigate('Profile')} />
      }
    >
      <AppText color="muted">
        {checked} / {items.length} articles achetés
      </AppText>
      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.lg }}
        ListEmptyComponent={
          <StateView
            kind="empty"
            emoji="🛒"
            message="Ajoutez une recette à votre liste"
          />
        }
        renderSectionHeader={({ section }) => (
          <AppText variant="title" color="primary">
            {section.title}
          </AppText>
        )}
        renderItem={({ item }) => (
          <Pressable onPress={() => toggle(userId, item.id)}>
            <Card style={{ flexDirection: 'row', alignItems: 'center' }}>
              <AppText
                variant="title"
                color={item.checked ? 'success' : 'muted'}
              >
                {item.checked ? '✅' : '⬜'}
              </AppText>
              <AppText
                color={item.checked ? 'muted' : 'text'}
                style={{
                  flex: 1,
                  textDecorationLine: item.checked ? 'line-through' : 'none',
                }}
              >
                {item.name} — {item.quantity} {item.unit}
              </AppText>
            </Card>
          </Pressable>
        )}
      />
      {items.length > 0 && (
        <View style={{ gap: spacing.sm, paddingBottom: spacing.sm }}>
          <Button
            label="Supprimer les cochés"
            variant="secondary"
            onPress={() => removeChecked(userId)}
          />
          <Button label="Tout vider" variant="danger" onPress={confirmClear} />
        </View>
      )}
    </AppLayout>
  );
}
