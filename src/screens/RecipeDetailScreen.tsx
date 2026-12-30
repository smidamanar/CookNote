
import { useCallback, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import QRCode from 'react-native-qrcode-svg';

import {
  AppText,
  AppIcon,
  Button,
  Card,
  Chip,
  RecipeImage,
} from '@/components/atoms';
import { StateView } from '@/components/molecules';
import { GuestPrompt } from '@/components/molecules/GuestPrompt';
import { AppLayout } from '@/components/templates';
import { useAsync } from '@/hooks/useAsync';
import type { DiscoverProps, MineProps } from '@/navigation/types';
import { useUserId } from '@/store/useAuthStore';
import {
  useFavoriteIds,
  useFavoritesStore,
} from '@/store/useFavoritesStore';
import {
  useMyRecipes,
  useRecipesStore,
} from '@/store/useRecipesStore';
import { useShoppingStore } from '@/store/useShoppingStore';
import {
  categoryMeta,
  difficultyLabel,
  spacing,
} from '@/theme';
import type { Recipe } from '@/types';
import { scaleQuantity } from '@/utils/scaleQuantity';
import { useTheme } from '@/theme/ThemeContext';

type Props =
  | DiscoverProps<'RecipeDetail'>
  | MineProps<'RecipeDetail'>;
function RecipeAction({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: 'qr' | 'pencil';
  onPress: () => void;
}) {
  const { colors } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.ownerActionTile,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <AppIcon name={icon} size={21} color={colors.primary} />
      <AppText variant="title">{label}</AppText>
    </Pressable>
  );
}

function Content({ recipe }: { recipe: Recipe }) {
  const root = useNavigation();
  const { colors } = useTheme();
  const userId = useUserId();

  const [servings, setServings] = useState(recipe.servings);
  const [qrVisible, setQrVisible] = useState(false);

  const favorites = useFavoriteIds();
  const toggle = useFavoritesStore(s => s.toggle);
  const addToShopping = useShoppingStore(s => s.addRecipe);
  const deleteRecipe = useRecipesStore(s => s.deleteRecipe);

  const isMine = useMyRecipes().some(r => r.id === recipe.id);
  const isFavorite = favorites.includes(recipe.id);

  const qrValue = `cooknote://recipe/${recipe.id}`;

  function confirmDelete() {
    Alert.alert(
      'Supprimer',
      `Supprimer « ${recipe.title} » ?`,
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            root.goBack();
            deleteRecipe(userId, recipe.id);
          },
        },
      ],
    );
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
        {difficultyLabel[recipe.difficulty]} •{' '}
        {recipe.durationMin} min
      </AppText>

      <Card>
        <AppText variant="title">Ingrédients</AppText>

        <View style={styles.servingsRow}>
          <Chip
            label="−"
            onPress={() =>
              setServings(n => Math.max(1, n - 1))
            }
          />

          <AppText>{servings} pers.</AppText>

          <Chip
            label="+"
            onPress={() =>
              setServings(n => Math.min(8, n + 1))
            }
          />
        </View>

        {recipe.ingredients.map((ingredient, index) => (
          <AppText key={index}>
            •{' '}
            {scaleQuantity(
              ingredient.quantity,
              recipe.servings,
              servings,
            )}{' '}
            {ingredient.unit} — {ingredient.name}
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

      {userId === '' ? (
        <GuestPrompt
          title="Personnalisez votre expérience"
          message="Connectez-vous pour ajouter cette recette à vos favoris ou à votre liste de courses."
          onLogin={() => root.navigate('Auth', { screen: 'Login' })}
          onRegister={() => root.navigate('Auth', { screen: 'Register' })}
        />
      ) : (
        <>
          <Button
            label={
              isFavorite
                ? 'Retirer des favoris'
                : 'Ajouter aux favoris'
            }
            icon="heart"
            variant={isFavorite ? 'danger' : 'secondary'}
            onPress={() => toggle(userId, recipe.id)}
          />

          <Button
            label="Ajouter à ma liste de courses"
            onPress={() => {
              addToShopping(userId, recipe, servings);

              Alert.alert(
                'C’est fait !',
                'Ingrédients ajoutés à votre liste.',
              );
            }}
          />
        </>
      )}

      {isMine && (
        <View style={styles.ownerActions}>
          <View style={styles.ownerActionsRow}>
            <RecipeAction
              label="QR Code"
              icon="qr"
              onPress={() => setQrVisible(true)}
            />
            <RecipeAction
              label="Modifier"
              icon="pencil"
              onPress={() =>
                root.navigate('Main', {
                  screen: 'MineTab',
                  params: {
                    screen: 'RecipeForm',
                    params: { id: recipe.id },
                  },
                })
              }
            />
          </View>

          <Pressable
            style={styles.deleteAction}
            onPress={confirmDelete}
            accessibilityRole="button"
          >
            <AppIcon name="trash" size={18} color={colors.danger} />
            <AppText color="danger">Supprimer cette recette</AppText>
          </Pressable>
        </View>
      )}

      <Modal
        visible={qrVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setQrVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Pressable
              style={styles.closeButton}
              onPress={() => setQrVisible(false)}
              accessibilityRole="button"
              accessibilityLabel="Fermer"
            >
              <AppText variant="title">×</AppText>
            </Pressable>

            <AppText variant="title">
              QR Code de la recette
            </AppText>

            <AppText color="muted">
              Scannez ce code pour accéder à cette recette.
            </AppText>

            <View style={styles.qrContainer}>
              <QRCode
                value={qrValue}
                size={220}
                color="#14111D"
                backgroundColor="#FFFFFF"
              />
            </View>

            <AppText color="muted">
              {recipe.title}
            </AppText>

            <Button
              label="Fermer"
              onPress={() => setQrVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

export function RecipeDetailScreen({
  route,
  navigation,
}: Props) {
  const { id } = route.params;

  const fetchById = useRecipesStore(s => s.fetchById);
  const mine = useMyRecipes();

  const load = useCallback(
    () => fetchById(id),
    [fetchById, id],
  );

  const { state, retry } = useAsync(load);

  // Read own recipes directly so edits appear immediately.
  const own = mine.find(r => r.id === id);

  const recipe =
    own ??
    (state.status === 'success' ? state.data : undefined);

  return (
    <AppLayout
      title="Recette"
      onBack={() => navigation.goBack()}
    >
      {recipe !== undefined && (
        <Content key={recipe.id} recipe={recipe} />
      )}

      {recipe === undefined && state.status === 'loading' && (
        <StateView kind="loading" />
      )}

      {recipe === undefined && state.status === 'error' && (
        <StateView
          kind="error"
          message={state.message}
          onRetry={retry}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  ownerActions: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  ownerActionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  ownerActionTile: {
    flex: 1,
    minHeight: 76,
    borderWidth: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
  },
  deleteAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  servingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
  },
  closeButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.sm,
  },
  qrContainer: {
    backgroundColor: '#FFFFFF',
    padding: spacing.md,
    borderRadius: 16,
    marginVertical: spacing.sm,
  },
});
