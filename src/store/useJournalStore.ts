import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { JournalEntry } from '@/types';
import { createId } from '@/utils/id';

import { removeUser, updateUser, type ByUser } from './byUser';
import { zustandStorage } from './storage';
import { useUserId } from './useAuthStore';

type State = {
  byUser: ByUser<JournalEntry>;
};

type Actions = {
  addEntry: (userId: string, entry: Omit<JournalEntry, 'id'>) => void;
  updateEntry: (
    userId: string,
    id: string,
    entry: Omit<JournalEntry, 'id'>,
  ) => void;
  deleteEntry: (userId: string, id: string) => void;
  removeUserData: (userId: string) => void;
};

export const useJournalStore = create<State & Actions>()(
  persist(
    set => ({
      byUser: {},

      addEntry: (userId, entry) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, list => [
            { ...entry, id: createId('j') },
            ...list,
          ]),
        })),

      updateEntry: (userId, id, entry) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, list =>
            list.map(e => (e.id === id ? { ...entry, id } : e)),
          ),
        })),

      deleteEntry: (userId, id) =>
        set(s => ({
          byUser: updateUser(s.byUser, userId, list =>
            list.filter(e => e.id !== id),
          ),
        })),

      removeUserData: userId =>
        set(s => ({
          byUser: removeUser(s.byUser, userId),
        })),
    }),
    {
      name: 'journal',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);

const NONE: JournalEntry[] = [];

export const useEntries = (): JournalEntry[] => {
  const userId = useUserId();
  return useJournalStore(s => s.byUser[userId] ?? NONE);
};

export const useAverageRating = (): number => {
  const userId = useUserId();

  return useJournalStore(s => {
    const list = s.byUser[userId] ?? NONE;

    return list.length === 0
      ? 0
      : list.reduce((sum, e) => sum + e.rating, 0) / list.length;
  });
};