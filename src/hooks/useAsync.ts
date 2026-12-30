import { useCallback, useEffect, useState } from 'react';
import { toMessage } from '@/utils/id';
export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };
/** Runs a Promise and tells the screen: loading, success or error. `load` must be a useCallback. */
export function useAsync<T>(load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false; // ignore an old answer if the screen changed
    setState({ status: 'loading' });
    load()
      .then(data => {
        if (!cancelled) setState({ status: 'success', data });
      })
      .catch((error: unknown) => {
        if (!cancelled)
          setState({ status: 'error', message: toMessage(error) });
      });
    return () => {
      cancelled = true;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt(n => n + 1), []);
  return { state, retry };
}
