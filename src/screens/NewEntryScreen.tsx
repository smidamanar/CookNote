import { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, Image, Modal, Pressable } from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { AppText, Button, Card } from '@/components/atoms';
import { FormField, RatingStars, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { JournalProps } from '@/navigation/types';
import { pickImage } from '@/services/media/pickImage';
import { useUserId } from '@/store/useAuthStore';
import { useCaptureStore } from '@/store/useCaptureStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useMyRecipes, useRecipesStore } from '@/store/useRecipesStore';
import { radius, spacing } from '@/theme';
import type { Recipe } from '@/types';
import { toMessage } from '@/utils/id';
import { isValidDate } from '@/utils/validators';
const QR_PATTERN = /^cooknote:\/\/recipe\/(.+)$/;
export function NewEntryScreen({ navigation }: JournalProps<'NewEntry'>) {
  const root = useNavigation();
  const isFocused = useIsFocused();
  const userId = useUserId();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [photoUri, setPhotoUri] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const addEntry = useJournalStore(s => s.addEntry);
  const mine = useMyRecipes();
  const catalog = useRecipesStore(s => s.catalog);
  const status = useRecipesStore(s => s.status);
  const error = useRecipesStore(s => s.error);
  const loadCatalog = useRecipesStore(s => s.loadCatalog);
  const fetchById = useRecipesStore(s => s.fetchById);
  const captured = useCaptureStore(s => s.photoUri);
  const code = useCaptureStore(s => s.code);
  const setPhoto = useCaptureStore(s => s.setPhoto);
  const setCode = useCaptureStore(s => s.setCode);
  useEffect(() => {
    void loadCatalog();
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
        Alert.alert('QR code inconnu', 'Ce n’est pas un QR code CookNote.');
        return;
      }
      try {
        setRecipe(await fetchById(id));
      } catch (e) {
        Alert.alert('Recette introuvable', toMessage(e));
      }
    },
    [fetchById],
  );
  useEffect(() => {
    if (code !== null) {
      setCode(null);
      void handleCode(code);
    }
  }, [code, setCode, handleCode]);
  async function fromGallery() {
    try {
      const uri = await pickImage();
      if (uri !== null) setPhotoUri(uri);
    } catch (e) {
      Alert.alert('Galerie', toMessage(e));
    }
  }
  function save() {
    if (
      recipe === null ||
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
    addEntry(userId, {
      recipeId: recipe.id,
      recipeTitle: recipe.title,
      photoUri,
      date,
      rating,
      comment: comment.trim(),
    });
    navigation.goBack();
  }
  return (
    <AppLayout title="Nouvelle entrée" onBack={() => navigation.goBack()}>
      <Card>
        <AppText variant="title">
          {recipe?.title ?? 'Quel plat avez-vous cuisiné ?'}
        </AppText>
        <Button
          label="📋 Choisir dans la liste"
          variant="secondary"
          onPress={() => setPickerOpen(true)}
        />
        <Button
          label="🔳 Scanner un QR code"
          variant="secondary"
          onPress={() => root.navigate('Scan')}
        />
      </Card>
      {photoUri !== '' && (
        <Image
          source={{ uri: photoUri }}
          style={{ height: 200, borderRadius: radius.md }}
        />
      )}
      <Button
        label="📷 Prendre une photo"
        onPress={() => root.navigate('Camera')}
      />
      <Button
        label="🖼 Galerie"
        variant="secondary"
        onPress={() => void fromGallery()}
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
      <Button label="💾 Enregistrer" onPress={save} />
      <Modal
        visible={pickerOpen}
        animationType="slide"
        onRequestClose={() => setPickerOpen(false)}
      >
        <AppLayout
          title="Choisir"
          onBack={() => setPickerOpen(false)}
          scrollable={false}
          safeEdges={['top', 'bottom']}
        >
          {status === 'loading' && <StateView kind="loading" />}
          {status === 'error' && (
            <StateView
              kind="error"
              message={error ?? ''}
              onRetry={() => void loadCatalog()}
            />
          )}
          {status === 'success' && (
            <FlatList
              data={[...mine, ...catalog]}
              keyExtractor={item => item.id}
              contentContainerStyle={{ gap: spacing.sm }}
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
