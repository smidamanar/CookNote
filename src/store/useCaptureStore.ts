import { create } from 'zustand';
/** A "mailbox": the camera screens drop a result here, the form picks it up. Not saved. */
type State = { photoUri: string | null; code: string | null };
type Actions = {
  setPhoto: (photoUri: string | null) => void;
  setCode: (code: string | null) => void;
};
export const useCaptureStore = create<State & Actions>()(set => ({
  photoUri: null,
  code: null,
  setPhoto: photoUri => set({ photoUri }),
  setCode: code => set({ code }),
}));
