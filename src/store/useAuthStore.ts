import { pbkdf2Sync, randomBytes } from 'react-native-quick-crypto';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Account, Status } from '@/types';
import { createId, toMessage, wait } from '@/utils/id';
import { zustandStorage } from './storage';
type State = {
  accounts: Account[];
  sessionUserId: string | null;
  status: Status;
  error: string | null;
};
type Actions = {
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  deleteAccount: () => void;
  resetStatus: () => void;
};
const hash = (password: string, salt: string): string =>
  pbkdf2Sync(password, salt, 10000, 32, 'sha256').toString('hex');
const normalize = (email: string): string => email.trim().toLowerCase();
export const useAuthStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      accounts: [],
      sessionUserId: null,
      status: 'idle',
      error: null,
      register: async (name, email, password) => {
        set({ status: 'loading', error: null });
        try {
          await wait(100); // lets the spinner appear before hashing
          const clean = normalize(email);
          if (get().accounts.some(a => a.email === clean)) {
            throw new Error('Cet email est déjà utilisé');
          }
          const salt = randomBytes(16).toString('hex');
          const account: Account = {
            id: createId('u'),
            name: name.trim(),
            email: clean,
            salt,
            passwordHash: hash(password, salt),
          };
          set(s => ({
            accounts: [...s.accounts, account],
            sessionUserId: account.id,
            status: 'success',
          }));
        } catch (error) {
          set({ status: 'error', error: toMessage(error) });
        }
      },
      login: async (email, password) => {
        set({ status: 'loading', error: null });
        try {
          await wait(100);
          const account = get().accounts.find(
            a => a.email === normalize(email),
          );
          if (
            account === undefined ||
            account.passwordHash !== hash(password, account.salt)
          ) {
            throw new Error('Identifiants incorrects');
          }
          set({ sessionUserId: account.id, status: 'success' });
        } catch (error) {
          set({ status: 'error', error: toMessage(error) });
        }
      },
      logout: () => set({ sessionUserId: null, status: 'idle', error: null }),
      deleteAccount: () =>
        set(s => ({
          accounts: s.accounts.filter(a => a.id !== s.sessionUserId),
          sessionUserId: null,
          status: 'idle',
        })),
      resetStatus: () => set({ status: 'idle', error: null }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ accounts, sessionUserId }) => ({
        accounts,
        sessionUserId,
      }),
    },
  ),
);
export const useUserId = (): string => useAuthStore(s => s.sessionUserId ?? '');
export const useCurrentUser = (): Account | undefined =>
  useAuthStore(s => s.accounts.find(a => a.id === s.sessionUserId));
