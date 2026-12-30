import { useEffect, useState } from 'react';

import { INGREDIENTS_URL } from '@/utils/constants';

export function useFetch() {
  const [ingredients, setIngredients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(null);

    fetch(INGREDIENTS_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setIngredients(data.data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message ?? 'Ошибка загрузки');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { ingredients, isLoading, error };
}
