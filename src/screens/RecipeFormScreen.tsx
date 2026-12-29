
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';

import { AppText, Button, Input, RecipeImage } from '@/components/atoms';
import { ChipGroup, FormField } from '@/components/molecules';
import { DynamicList } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import type { MineProps } from '@/navigation/types';
import { pickImage } from '@/services/media/pickImage';
import { useUserId } from '@/store/useAuthStore';
import { useCaptureStore } from '@/store/useCaptureStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { categoryMeta, difficultyLabel, spacing } from '@/theme';
import {
  CATEGORIES,
  DIFFICULTIES,
  type Ingredient,
  type RecipeDraft,
} from '@/types';
import { toMessage } from '@/utils/id';
import { validateRecipe } from '@/utils/validators';

const categoryOptions = CATEGORIES.map(category => ({
  value: category,
  label: categoryMeta[category].label,
}));

const difficultyOptions = DIFFICULTIES.map(difficulty => ({
  value: difficulty,
  label: difficultyLabel[difficulty],
}));

const emptyIngredient = (): Ingredient => ({
  name: '',
  quantity: 0,
  unit: '',
});

const emptyDraft: RecipeDraft = {
  title: '',
  category: 'plat',
  difficulty: 'facile',
  durationMin: 20,
  servings: 2,
  image: '',
  ingredients: [emptyIngredient()],
  steps: [''],
};

const toNumber = (text: string) =>
  Number(text.replace(',', '.')) || 0;

export function RecipeFormScreen({
  route,
  navigation,
}: MineProps<'RecipeForm'>) {
  const root = useNavigation();
  const isFocused = useIsFocused();
  const userId = useUserId();

  const id = route.params?.id;
  const existing = useMyRecipes().find(recipe => recipe.id === id);

  const addRecipe = useRecipesStore(state => state.addRecipe);
  const updateRecipe = useRecipesStore(state => state.updateRecipe);

  const [draft, setDraft] = useState<RecipeDraft>(
    existing ?? emptyDraft,
  );
  const [errors, setErrors] = useState<
    ReturnType<typeof validateRecipe>
  >({});

  const captured = useCaptureStore(state => state.photoUri);
  const setPhoto = useCaptureStore(state => state.setPhoto);

  const patch = (changes: Partial<RecipeDraft>) => {
    setDraft(current => ({ ...current, ...changes }));
  };

  // Pick up the photo dropped by the camera screen.
  useEffect(() => {
    if (isFocused && captured !== null) {
      setDraft(current => ({ ...current, image: captured }));
      setPhoto(null);
    }
  }, [isFocused, captured, setPhoto]);

  async function fromGallery() {
    try {
      const uri = await pickImage();

      if (uri !== null) {
        patch({ image: uri });
      }
    } catch (error) {
      Alert.alert('Galerie', toMessage(error));
    }
  }

  function save() {
    const found = validateRecipe(draft);

    setErrors(found);

    if (Object.keys(found).length > 0) {
      return;
    }

    if (id !== undefined) {
      updateRecipe(userId, id, draft);
    } else {
      addRecipe(userId, draft);
    }

    navigation.goBack();
  }

  return (
    <AppLayout
      title={id === undefined ? 'Nouvelle recette' : 'Modifier'}
      onBack={() => navigation.goBack()}
    >
      <RecipeImage
        image={draft.image}
        category={draft.category}
        height={160}
      />

      <Button
        label="Prendre une photo"
        icon="camera"
        onPress={() => root.navigate('Camera')}
      />

      <Button
        label="Choisir dans la galerie"
        icon="image"
        variant="secondary"
        onPress={fromGallery}
      />

      <FormField
        label="Titre"
        value={draft.title}
        onChangeText={title => patch({ title })}
        error={errors.title}
      />

      <ChipGroup
        options={categoryOptions}
        value={draft.category}
        onChange={category => patch({ category })}
      />

      <ChipGroup
        options={difficultyOptions}
        value={draft.difficulty}
        onChange={difficulty => patch({ difficulty })}
      />

      <FormField
        label="Durée (minutes)"
        keyboardType="numeric"
        value={String(draft.durationMin || '')}
        onChangeText={text =>
          patch({
            durationMin: toNumber(text),
          })
        }
        error={errors.durationMin}
      />

      <FormField
        label="Nombre de personnes"
        keyboardType="numeric"
        value={String(draft.servings || '')}
        onChangeText={text =>
          patch({
            servings: toNumber(text),
          })
        }
        error={errors.servings}
      />

      <DynamicList
        title="Ingrédients"
        rows={draft.ingredients}
        onChange={ingredients => patch({ ingredients })}
        createRow={emptyIngredient}
        error={errors.ingredients}
        renderRow={(row, update) => (
          <View style={styles.ingredientContainer}>
            <Input
              placeholder="Nom"
              value={row.name}
              onChangeText={name => update({ ...row, name })}
            />

            <View style={styles.ingredientDetails}>
              <Input
                style={styles.ingredientInput}
                placeholder="Quantité"
                keyboardType="numeric"
                defaultValue={
                  row.quantity > 0 ? String(row.quantity) : ''
                }
                onChangeText={text =>
                  update({
                    ...row,
                    quantity: toNumber(text),
                  })
                }
              />

              <Input
                style={styles.ingredientInput}
                placeholder="Unité"
                value={row.unit}
                onChangeText={unit => update({ ...row, unit })}
              />
            </View>
          </View>
        )}
      />

      <DynamicList
        title="Étapes"
        rows={draft.steps}
        onChange={steps => patch({ steps })}
        createRow={() => ''}
        error={errors.steps}
        renderRow={(row, update) => (
          <Input
            multiline
            placeholder="Décrire l'étape"
            value={row}
            onChangeText={update}
          />
        )}
      />

      {Object.keys(errors).length > 0 && (
        <AppText color="danger">
          Corrigez les champs en rouge.
        </AppText>
      )}

      <Button
        label="Enregistrer"
        icon="save"
        onPress={save}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  ingredientContainer: {
    gap: spacing.xs,
  },
  ingredientDetails: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ingredientInput: {
    flex: 1,
  },
});
