import { useEffect, useState } from 'react';
import { getGifs } from '../helpers/getGifs';

export function useFetchGifs(category) {
  const [state, setState] = useState({ data: [], loading: true, error: '' });

  useEffect(() => {
    const request = new AbortController();
    getGifs(category, request.signal).then(
      (data) => {
        if (!request.signal.aborted) setState({ data, loading: false, error: '' });
      },
      (error) => {
        if (!request.signal.aborted) {
          const message = error instanceof TypeError
            ? 'No se pudo conectar con GIPHY. Revisa tu conexión e intenta de nuevo.'
            : error.message;
          setState({ data: [], loading: false, error: message });
        }
      },
    );
    return () => request.abort();
  }, [category]);

  return state;
}
