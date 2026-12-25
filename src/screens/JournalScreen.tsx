import { FlatList, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppText, Button, Card, Chip } from '@/components/atoms';
import { RatingStars, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { JournalProps } from '@/navigation/types';
import { useEntries } from '@/store/useJournalStore';
import { radius, spacing } from '@/theme';
export function JournalScreen({ navigation }: JournalProps<'Journal'>) {
  const root = useNavigation();
  const entries = useEntries();
  return (
    <AppLayout
      title="Carnet"
      scrollable={false}
      headerRight={<Chip label="👤 Profil" onPress={() => root.navigate('Profile')} />}
    >
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.lg }}
        ListEmptyComponent={<StateView kind="empty" emoji="📸" message="Photographiez votre premier plat !" />}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate('EntryDetail', { id: item.id })}>
            <Card>
              <Image source={{ uri: item.photoUri }} style={{ height: 180, borderRadius: radius.md }} />
              <AppText variant="title">{item.recipeTitle}</AppText>
              <RatingStars value={item.rating} />
              <AppText variant="caption" color="muted">{item.date}</AppText>
            </Card>
          </Pressable>
        )}
      />
      <Button label="+ Nouvelle entrée" onPress={() => navigation.navigate('NewEntry')} />
    </AppLayout>
  );
}