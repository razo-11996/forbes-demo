import { useEffect, useState } from 'react';

export type RemoteData<T> =
  | { status: 'idle'; data?: undefined; error?: undefined }
  | { status: 'loading'; data?: undefined; error?: undefined }
  | { status: 'success'; data: T; error?: undefined }
  | { status: 'error'; data?: undefined; error: Error };

export function useRemoteData<T>(loader: (signal: AbortSignal) => Promise<T>): RemoteData<T> {
  const [state, setState] = useState<RemoteData<T>>({ status: 'loading' });

  useEffect(() => {
    const ac = new AbortController();

    setState({ status: 'loading' });
    loader(ac.signal)
      .then((data) => setState({ status: 'success', data }))
      .catch((err) => {
        if (ac.signal.aborted) return;
        const error = err instanceof Error ? err : new Error(String(err));
        setState({ status: 'error', error });
      });

    return () => ac.abort();
  }, [loader]);

  return state;
}
