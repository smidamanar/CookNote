
import { useEffect, useMemo, useState } from 'react';
import { Alert, FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Button, Chip } from '@/components/atoms';
import { GuestPrompt } from '@/components/molecules/GuestPrompt';
import { ChipGroup, RecipeCard, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { MineProps } from '@/navigation/types';
import { useUserId } from '@/store/useAuthStore';
import { useFavoriteIds } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';

type Segment = 'favorites' | 'mine';

const segments: { value: Segment; label: string }[] = [
  { value: 'mine', label: 'Mes créations' },
  { value: 'favorites', label: 'Mes favoris' },
];

export function MyRecipesScreen({ navigation }: MineProps<'MyRecipes'>) {
  const root = useNavigation();
  const userId = useUserId();

  const [segment, setSegment] = useState<Segment>('mine');

  const mine = useMyRecipes();
  const favoriteIds = useFavoriteIds();

  const catalog = useRecipesStore(state => state.catalog);
  const status = useRecipesStore(state => state.status);
  const error = useRecipesStore(state => state.error);
  const loadCatalog = useRecipesStore(state => state.loadCatalog);
  const deleteRecipe = useRecipesStore(state => state.deleteRecipe);

  useEffect(() => {
    loadCatalog().catch(loadError => {
      console.error('Catalog loading error:', loadError);
    });
  }, [loadCatalog]);

  const recipes = useMemo(
    () =>
      segment === 'mine'
        ? mine
        : [...mine, ...catalog].filter(recipe =>
            favoriteIds.includes(recipe.id),
          ),
    [segment, mine, catalog, favoriteIds],
  );

  const needsCatalog = segment === 'favorites';

  function confirmDelete(id: string) {
    Alert.alert('Supprimer', 'Supprimer cette recette ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => deleteRecipe(userId, id),
      },
    ]);
  }

  function retryCatalog() {
    loadCatalog().catch(loadError => {
      console.error('Catalog loading error:', loadError);
    });
  }

  if (userId === '') {
    return (
      <AppLayout title="Mes recettes">
        <GuestPrompt
          title="Vos recettes personnelles"
          message="Connectez-vous pour créer vos recettes et retrouver vos favoris."
          onLogin={() => root.navigate('Auth', { screen: 'Login' })}
          onRegister={() => root.navigate('Auth', { screen: 'Register' })}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Mes recettes"
      scrollable={false}
      headerRight={
        <Chip
          label="Profil"
          icon="user"
          onPress={() => root.navigate('Profile')}
        />
      }
    >
      <ChipGroup
        options={segments}
        value={segment}
        onChange={setSegment}
      />

      {needsCatalog && status === 'loading' && (
        <StateView kind="loading" />
      )}

      {needsCatalog && status === 'error' && (
        <StateView
          kind="error"
          message={error ?? ''}
          onRetry={retryCatalog}
        />
      )}

      {(!needsCatalog || status === 'success') && (
        <FlatList
          data={recipes}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            gap: spacing.md,
            paddingBottom: spacing.lg,
          }}
          ListEmptyComponent={
            <StateView
              kind="empty"
              icon="notebook"
              message={
                segment === 'mine'
                  ? "Vous n'avez pas encore créé de recette."
                  : 'Aucune recette favorite pour le moment.'
              }
            />
          }
          renderItem={({ item }) => (
            <View style={styles.recipeItem}>
              <RecipeCard
                recipe={item}
                onPress={id =>
                  navigation.navigate('RecipeDetail', { id })
                }
              />

              {segment === 'mine' && (
                <View style={styles.actions}>
                  <Chip
                    label="Modifier"
                    icon="pencil"
                    onPress={() =>
                      navigation.navigate('RecipeForm', {
                        id: item.id,
                      })
                    }
                  />

                  <Chip
                    label="Supprimer"
                    icon="trash"
                    onPress={() => confirmDelete(item.id)}
                  />
                </View>
              )}
            </View>
          )}
        />
      )}

      {segment === 'mine' && (
        <Button
          label="Nouvelle recette"
          icon="plus"
          onPress={() => navigation.navigate('RecipeForm')}
          style={{ marginBottom: spacing.lg }}
        />
      )}
    </AppLayout>
  );
}

const styles = {
  recipeItem: {
    gap: spacing.xs,
  },
  actions: {
    flexDirection: 'row' as const,
    gap: spacing.sm,
    justifyContent: 'flex-end' as const,
  },
};
