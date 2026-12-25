import { useEffect, useMemo, useState } from 'react';
import { Alert, FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Chip } from '@/components/atoms';
import { ChipGroup, RecipeCard, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { MineProps } from '@/navigation/types';
import { useUserId } from '@/store/useAuthStore';
import { useFavoriteIds } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme';
type Segment = 'favorites' | 'mine';
const segments: { value: Segment; label: string }[] = [
  { value: 'favorites', label: '❤Favoris' },
  { value: 'mine', label: '👩‍🍳 Créées par moi' },
];
export function MyRecipesScreen({ navigation }: MineProps<'MyRecipes'>) {
  const root = useNavigation();
  const userId = useUserId();
  const [segment, setSegment] = useState<Segment>('favorites');
  const mine = useMyRecipes();
  const favoriteIds = useFavoriteIds();
  const catalog = useRecipesStore(s => s.catalog);
  const status = useRecipesStore(s => s.status);
  const error = useRecipesStore(s => s.error);
  const loadCatalog = useRecipesStore(s => s.loadCatalog);
  const deleteRecipe = useRecipesStore(s => s.deleteRecipe);
  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);
  const recipes = useMemo(
    () =>
      segment === 'mine'
        ? mine
        : [...mine, ...catalog].filter(r => favoriteIds.includes(r.id)),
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
  return (
    <AppLayout
      title="Mes recettes"
      scrollable={false}
      headerRight={
        <Chip label="👤 Profil" onPress={() => root.navigate('Profile')} />
      }
    >
      <ChipGroup options={segments} value={segment} onChange={setSegment} />
      {needsCatalog && status === 'loading' && <StateView kind="loading" />}
      {needsCatalog && status === 'error' && (
        <StateView
          kind="error"
          message={error ?? ''}
          onRetry={() => void loadCatalog()}
        />
      )}
      {(!needsCatalog || status === 'success') && (
        <FlatList
          data={recipes}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.lg }}
          ListEmptyComponent={
            <StateView
              kind="empty"
              emoji="📭"
              message="Rien ici pour le moment"
            />
          }
          renderItem={({ item }) => (
            <View style={{ gap: spacing.xs }}>
              <RecipeCard
                recipe={item}
                onPress={id => navigation.navigate('RecipeDetail', { id })}
              />
              {segment === 'mine' && (
                <View
                  style={{
                    flexDirection: 'row',
                    gap: spacing.sm,
                    justifyContent: 'flex-end',
                  }}
                >
                  <Chip
                    label="✏Modifier"
                    onPress={() =>
                      navigation.navigate('RecipeForm', { id: item.id })
                    }
                  />
                  <Chip
                    label="🗑 Supprimer"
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
          label="+ Nouvelle recette"
          onPress={() => navigation.navigate('RecipeForm')}
        />
      )}
    </AppLayout>
  );
}
