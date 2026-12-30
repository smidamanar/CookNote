import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from './storage';

type State = { simulateErrors: boolean };

type Actions = { toggleSimulateErrors: () => void };

export const useSettingsStore = create<State & Actions>()(
  persist(
    set => ({
      simulateErrors: false,
      toggleSimulateErrors: () =>
        set(s => ({ simulateErrors: !s.simulateErrors })),
    }),
    { name: 'settings', storage: createJSONStorage(() => zustandStorage) },
  ),
);