import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppText, Button, Card, Chip, RecipeImage } from '@/components/atoms';
import { StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import { useAsync } from '@/hooks/useAsync';
import type { DiscoverProps, MineProps } from '@/navigation/types';
import { useUserId } from '@/store/useAuthStore';
import { useFavoriteIds, useFavoritesStore } from '@/store/useFavoritesStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import { categoryMeta, difficultyLabel, spacing } from '@/theme';
import type { Recipe } from '@/types';
import { scaleQuantity } from '@/utils/scaleQuantity';
type Props = DiscoverProps<'RecipeDetail'> | MineProps<'RecipeDetail'>;
function Content({ recipe }: { recipe: Recipe }) {
  const root = useNavigation();
  const userId = useUserId();
  const [servings, setServings] = useState(recipe.servings);
  const favorites = useFavoriteIds();
  const toggle = useFavoritesStore(s => s.toggle);
  const addToShopping = useShoppingStore(s => s.addRecipe);
  const deleteRecipe = useRecipesStore(s => s.deleteRecipe);
  const isMine = useMyRecipes().some(r => r.id === recipe.id);
  const isFavorite = favorites.includes(recipe.id);
  function confirmDelete() {
    Alert.alert('Supprimer', `Supprimer « ${recipe.title} » ?`, [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          root.goBack();
          deleteRecipe(userId, recipe.id);
        },
      },
    ]);
  }
  return (
    <>
      <RecipeImage
        image={recipe.image}
        category={recipe.category}
        height={200}
      />
      <AppText variant="hero">{recipe.title}</AppText>
      <AppText color="muted">
        {categoryMeta[recipe.category].label} •{' '}
        {difficultyLabel[recipe.difficulty]} • ⏱ {recipe.durationMin} min
      </AppText>
      <Card>
        <AppText variant="title">Ingrédients</AppText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing.md,
          }}
        >
          <Chip
            label="−"
            onPress={() => setServings(n => Math.max(1, n - 1))}
          />
          <AppText>{servings} pers.</AppText>
          <Chip
            label="+"
            onPress={() => setServings(n => Math.min(8, n + 1))}
          />
        </View>
        {recipe.ingredients.map((i, index) => (
          <AppText key={index}>
            • {scaleQuantity(i.quantity, recipe.servings, servings)} {i.unit} —{' '}
            {i.name}
          </AppText>
        ))}
      </Card>
      <Card>
        <AppText variant="title">Étapes</AppText>
        {recipe.steps.map((step, index) => (
          <AppText key={index}>
            {index + 1}. {step}
          </AppText>
        ))}
      </Card>
      <Button
        label={isFavorite ? '❤ Retirer des favoris' : '🤍 Ajouter aux favoris'}
        variant="secondary"
        onPress={() => toggle(userId, recipe.id)}
      />
      <Button
        label="🛒 Ajouter à ma liste de courses"
        onPress={() => {
          addToShopping(userId, recipe, servings);
          Alert.alert('C’est fait !', 'Ingrédients ajoutés à votre liste.');
        }}
      />
      {isMine && (
        <>
          <Button
            label="
✏
 Modifier"
            variant="secondary"
            onPress={() =>
              root.navigate('Main', {
                screen: 'MineTab',
                params: { screen: 'RecipeForm', params: { id: recipe.id } },
              })
            }
          />
          <Button label="Supprimer" variant="danger" onPress={confirmDelete} />
        </>
      )}
    </>
  );
}
export function RecipeDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const fetchById = useRecipesStore(s => s.fetchById);
  const mine = useMyRecipes();
  const load = useCallback(() => fetchById(id), [fetchById, id]);
  const { state, retry } = useAsync(load);
  // For my own recipes, read the store directly so an edit shows immediately.
  const own = mine.find(r => r.id === id);
  const recipe = own ?? (state.status === 'success' ? state.data : undefined);
  return (
    <AppLayout title="Recette" onBack={() => navigation.goBack()}>
      {recipe !== undefined && <Content key={recipe.id} recipe={recipe} />}
      {recipe === undefined && state.status === 'loading' && (
        <StateView kind="loading" />
      )}
      {recipe === undefined && state.status === 'error' && (
        <StateView kind="error" message={state.message} onRetry={retry} />
      )}
    </AppLayout>
  );
}
