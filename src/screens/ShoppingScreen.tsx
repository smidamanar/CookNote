
import { useMemo } from 'react';
import { Alert, Pressable, SectionList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useShallow } from 'zustand/react/shallow';

import { AppIcon, AppText, Button, Card, Chip } from '@/components/atoms';
import { StateView } from '@/components/molecules';
import { GuestPrompt } from '@/components/molecules/GuestPrompt';
import { AppLayout } from '@/components/templates';
import { useUserId } from '@/store/useAuthStore';
import {
  useCheckedCount,
  useShoppingItems,
  useShoppingStore,
} from '@/store/useShoppingStore';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { ShoppingItem } from '@/types';

export function ShoppingScreen() {
  const root = useNavigation();
  const userId = useUserId();
  const { colors } = useTheme();

  const items = useShoppingItems();
  const checked = useCheckedCount();

  const { toggle, removeChecked, clear } = useShoppingStore(
    useShallow(s => ({
      toggle: s.toggle,
      removeChecked: s.removeChecked,
      clear: s.clear,
    })),
  );

  const sections = useMemo(() => {
    const groups = items.reduce<Record<string, ShoppingItem[]>>(
      (acc, item) => {
        acc[item.recipeTitle] = [
          ...(acc[item.recipeTitle] ?? []),
          item,
        ];
        return acc;
      },
      {},
    );

    return Object.entries(groups).map(([title, data]) => ({
      title,
      data,
    }));
  }, [items]);

  function confirmClear() {
    Alert.alert('Tout vider', 'Supprimer toute la liste ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Vider',
        style: 'destructive',
        onPress: () => clear(userId),
      },
    ]);
  }

  if (userId === '') {
    return (
      <AppLayout title="Courses">
        <GuestPrompt
          title="Votre liste de courses"
          message="Connectez-vous pour créer et gérer votre liste de courses personnelle."
          onLogin={() => root.navigate('Auth', { screen: 'Login' })}
          onRegister={() => root.navigate('Auth', { screen: 'Register' })}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Courses"
      scrollable={false}
      headerRight={
        <Chip
          label="Profil"
          icon="user"
          onPress={() => root.navigate('Profile')}
        />
      }
    >
      <AppText color="muted">
        {checked} / {items.length} articles achetés
      </AppText>

      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <StateView
            kind="empty"
            icon="shopping"
            message="Ajoutez une recette à votre liste"
          />
        }
        renderSectionHeader={({ section }) => (
          <AppText variant="title" color="primary">
            {section.title}
          </AppText>
        )}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.checked }}
            onPress={() => toggle(userId, item.id)}
          >
            <Card style={styles.item}>
              <AppIcon
                name={item.checked ? 'check-circle' : 'check'}
                size={23}
                color={item.checked ? colors.success : colors.muted}
              />

              <AppText
                color={item.checked ? 'muted' : 'text'}
                style={[
                  styles.itemText,
                  item.checked && styles.checkedText,
                ]}
              >
                {item.name} — {item.quantity} {item.unit}
              </AppText>
            </Card>
          </Pressable>
        )}
      />

      {items.length > 0 && (
        <View style={styles.actions}>
          <Button
            label="Supprimer les cochés"
            icon="trash"
            variant="secondary"
            onPress={() => removeChecked(userId)}
          />

          <Button
            label="Tout vider"
            icon="trash"
            variant="danger"
            onPress={confirmClear}
          />
        </View>
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  itemText: {
    flex: 1,
  },
  checkedText: {
    textDecorationLine: 'line-through',
  },
  actions: {
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
});
