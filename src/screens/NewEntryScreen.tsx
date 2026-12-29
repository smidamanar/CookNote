import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';

import { AppText, Button, Card } from '@/components/atoms';
import { FormField, RatingStars, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { JournalProps } from '@/navigation/types';
import { pickImage } from '@/services/media/pickImage';
import { useUserId } from '@/store/useAuthStore';
import { useCaptureStore } from '@/store/useCaptureStore';
import { useJournalStore, useEntries } from '@/store/useJournalStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { radius, spacing } from '@/theme';
import type { Recipe } from '@/types';
import { toMessage } from '@/utils/id';
import { isValidDate } from '@/utils/validators';

const QR_PATTERN = /^cooknote:\/\/recipe\/(.+)$/;

export function NewEntryScreen({
  navigation,
  route,
}: JournalProps<'NewEntry'>) {
  const root = useNavigation();
  const isFocused = useIsFocused();
  const userId = useUserId();

  const entryId = route.params?.id;
  const entries = useEntries();
  const existingEntry = entries.find(entry => entry.id === entryId);
  const isEditing = entryId !== undefined;

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [photoUri, setPhotoUri] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const addEntry = useJournalStore(state => state.addEntry);
  const updateEntry = useJournalStore(state => state.updateEntry);

  const mine = useMyRecipes();
  const catalog = useRecipesStore(state => state.catalog);
  const status = useRecipesStore(state => state.status);
  const error = useRecipesStore(state => state.error);
  const loadCatalog = useRecipesStore(state => state.loadCatalog);
  const fetchById = useRecipesStore(state => state.fetchById);

  const captured = useCaptureStore(state => state.photoUri);
  const code = useCaptureStore(state => state.code);
  const setPhoto = useCaptureStore(state => state.setPhoto);
  const setCode = useCaptureStore(state => state.setCode);

  useEffect(() => {
    if (isEditing) {
      if (existingEntry !== undefined) {
        setRecipe(null);
        setPhotoUri(existingEntry.photoUri);
        setDate(existingEntry.date);
        setRating(existingEntry.rating);
        setComment(existingEntry.comment);
      }
    } else {
      setRecipe(null);
      setPhotoUri('');
      setDate(new Date().toISOString().slice(0, 10));
      setRating(0);
      setComment('');
    }
  }, [entryId, existingEntry, isEditing]);

  useEffect(() => {
    loadCatalog().catch(loadError => {
      console.error('Catalog loading error:', loadError);
    });
  }, [loadCatalog]);

  useEffect(() => {
    if (isFocused && captured !== null) {
      setPhotoUri(captured);
      setPhoto(null);
    }
  }, [isFocused, captured, setPhoto]);

  const handleCode = useCallback(
    async (value: string) => {
      const id = QR_PATTERN.exec(value)?.[1];

      if (id === undefined) {
        Alert.alert('QR code inconnu', "Ce n'est pas un QR code CookNote.");
        return;
      }

      try {
        setRecipe(await fetchById(id));
      } catch (caughtError) {
        Alert.alert('Recette introuvable', toMessage(caughtError));
      }
    },
    [fetchById],
  );

  useEffect(() => {
    if (code !== null) {
      setCode(null);
      handleCode(code).catch(caughtError => {
        Alert.alert('Erreur', toMessage(caughtError));
      });
    }
  }, [code, setCode, handleCode]);

  async function fromGallery() {
    try {
      const uri = await pickImage();

      if (uri !== null) {
        setPhotoUri(uri);
      }
    } catch (caughtError) {
      Alert.alert('Galerie', toMessage(caughtError));
    }
  }

  function save() {
    const recipeId = recipe?.id ?? existingEntry?.recipeId;
    const recipeTitle = recipe?.title ?? existingEntry?.recipeTitle;

    if (
      recipeId === undefined ||
      recipeTitle === undefined ||
      photoUri === '' ||
      rating === 0 ||
      !isValidDate(date)
    ) {
      Alert.alert(
        'Il manque quelque chose',
        'Recette, photo, note et date (AAAA-MM-JJ) sont obligatoires.',
      );
      return;
    }

    const entry = {
      recipeId,
      recipeTitle,
      photoUri,
      date,
      rating,
      comment: comment.trim(),
    };

    if (isEditing && entryId !== undefined) {
      updateEntry(userId, entryId, entry);
    } else {
      addEntry(userId, entry);
    }

    navigation.goBack();
  }

  function retryCatalog() {
    loadCatalog().catch(loadError => {
      console.error('Catalog loading error:', loadError);
    });
  }

  return (
    <AppLayout
      title={isEditing ? "Modifier l'entrée" : 'Nouvelle entrée'}
      onBack={() => navigation.goBack()}
    >
      <Card>
        <AppText variant="title">
          {recipe?.title ??
            existingEntry?.recipeTitle ??
            'Quel plat avez-vous cuisiné ?'}
        </AppText>

        <Button
          label="Choisir dans la liste"
          icon="book"
          variant="secondary"
          onPress={() => setPickerOpen(true)}
        />

        <Button
          label="Scanner un QR code"
          icon="qr"
          variant="secondary"
          onPress={() => root.navigate('Scan')}
        />
      </Card>

      {photoUri !== '' && (
        <Image source={{ uri: photoUri }} style={styles.preview} />
      )}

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

      <RatingStars value={rating} onChange={setRating} />

      <FormField
        label="Date (AAAA-MM-JJ)"
        value={date}
        onChangeText={setDate}
      />

      <FormField
        label="Commentaire"
        value={comment}
        onChangeText={setComment}
        multiline
      />

      <Button
        label={isEditing ? 'Enregistrer les modifications' : 'Enregistrer'}
        icon="save"
        onPress={save}
      />

      <Modal
        visible={pickerOpen}
        animationType="slide"
        onRequestClose={() => setPickerOpen(false)}
      >
        <AppLayout
          title="Choisir une recette"
          onBack={() => setPickerOpen(false)}
          scrollable={false}
          safeEdges={['top', 'bottom']}
        >
          {status === 'loading' && <StateView kind="loading" />}

          {status === 'error' && (
            <StateView
              kind="error"
              message={error ?? ''}
              onRetry={retryCatalog}
            />
          )}

          {status === 'success' && (
            <FlatList
              data={[...mine, ...catalog]}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.recipeList}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setRecipe(item);
                    setPickerOpen(false);
                  }}
                >
                  <Card>
                    <AppText>{item.title}</AppText>
                  </Card>
                </Pressable>
              )}
            />
          )}
        </AppLayout>
      </Modal>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  preview: {
    height: 200,
    borderRadius: radius.md,
  },
  recipeList: {
    gap: spacing.sm,
  },
});
