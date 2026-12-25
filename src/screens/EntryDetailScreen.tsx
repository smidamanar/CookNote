import { Alert, Image } from 'react-native';
import { AppText, Button, Card } from '@/components/atoms';
import { RatingStars, StateView } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { JournalProps } from '@/navigation/types';
import { useUserId } from '@/store/useAuthStore';
import { useEntries, useJournalStore } from '@/store/useJournalStore';
import { radius } from '@/theme';
export function EntryDetailScreen({ route, navigation }: JournalProps<'EntryDetail'>) {
  const userId = useUserId();
  const entry = useEntries().find((e) => e.id === route.params.id);
  const deleteEntry = useJournalStore((s) => s.deleteEntry);
  function confirmDelete(id: string) {
    Alert.alert('Supprimer', 'Supprimer cette entrée ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          navigation.goBack();
          deleteEntry(userId, id);
        },
      },
    ]);
  }
  return (
    <AppLayout title="Mon plat" onBack={() => navigation.goBack()}>
      {entry === undefined ? (
        <StateView kind="empty" emoji="🤷" message="Entrée introuvable" />
      ) : (
        <>
          <Image source={{ uri: entry.photoUri }} style={{ height: 280, borderRadius: radius.lg }} />
          <AppText variant="hero">{entry.recipeTitle}</AppText>
          <RatingStars value={entry.rating} />
          <AppText color="muted">{entry.date}</AppText>
          <Card><AppText>{entry.comment || 'Pas de commentaire.'}</AppText></Card>
          <Button label="Supprimer" variant="danger" onPress={() => confirmDelete(entry.id)} />
        </>
      )}
    </AppLayout>
  );
}