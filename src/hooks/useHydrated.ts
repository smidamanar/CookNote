import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useShoppingStore } from '@/store/useShoppingStore';
const stores = [
  useAuthStore,
  useRecipesStore,
  useFavoritesStore,
  useShoppingStore,
  useJournalStore,
  useSettingsStore,
];
const allReady = () => stores.every(s => s.persist.hasHydrated());
/** true once every persisted store has read its data back from MMKV. */
export function useHydrated(): boolean {
  const [ready, setReady] = useState(allReady);
  useEffect(() => {
    const unsubscribers = stores.map(s =>
      s.persist.onFinishHydration(() => setReady(allReady())),
    );
    setReady(allReady());
    return () => unsubscribers.forEach(off => off());
  }, []);
  return ready;
}
