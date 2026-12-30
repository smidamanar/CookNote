
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { AppText, Button, Card, Chip } from '@/components/atoms';
import { RatingStars, StateView } from '@/components/molecules';
import { GuestPrompt } from '@/components/molecules/GuestPrompt';
import { AppLayout } from '@/components/templates';
import type { JournalProps } from '@/navigation/types';
import { useEntries } from '@/store/useJournalStore';
import { useUserId } from '@/store/useAuthStore';
import { radius, spacing } from '@/theme';

export function JournalScreen({ navigation }: JournalProps<'Journal'>) {
  const root = useNavigation();
  const entries = useEntries();
  const userId = useUserId();

  if (userId === '') {
    return (
      <AppLayout title="Carnet">
        <GuestPrompt
          title="Votre carnet de cuisine"
          message="Connectez-vous pour enregistrer vos plats, vos photos et vos notes."
          onLogin={() => root.navigate('Auth', { screen: 'Login' })}
          onRegister={() => root.navigate('Auth', { screen: 'Register' })}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Carnet"
      scrollable={false}
      headerRight={
        <Chip
          label="Profil"
          icon="user"
          onPress={() => root.navigate('Profile')}
        />
      }
    >
      <FlatList
        data={entries}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <StateView
            kind="empty"
            icon="camera"
            message="Photographiez votre premier plat !"
          />
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('EntryDetail', { id: item.id })
            }
          >
            <Card>
              <Image
                source={{ uri: item.photoUri }}
                style={styles.image}
              />

              <AppText variant="title">
                {item.recipeTitle}
              </AppText>

              <RatingStars value={item.rating} />

              <AppText variant="caption" color="muted">
                {item.date}
              </AppText>
            </Card>
          </Pressable>
        )}
      />

      <Button
        label="Nouvelle entrée"
        icon="plus"
        onPress={() => navigation.navigate('NewEntry')}
        style={styles.newEntryButton}
      />
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  image: {
    height: 180,
    borderRadius: radius.md,
  },
  newEntryButton: {
    marginBottom: spacing.lg,
  },
});
