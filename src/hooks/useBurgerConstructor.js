import { useCallback, useMemo, useState } from 'react';

export function useBurgerConstructor(ingredients) {
  const [counts, setCounts] = useState({ bun: null, fillings: [] });

  // Дефолтная булочка
  const activeBunId =
    counts.bun ??
    ingredients.find((i) => i.type === 'bun')?._id ??
    ingredients.find((i) => i.type === 'bun')?._id;

  const handleAdd = useCallback((id, type) => {
    setCounts((prev) => {
      if (type === 'bun') {
        if (prev.bun === id) return prev;
        return { ...prev, bun: id };
      }
      return {
        ...prev,
        fillings: [...prev.fillings, { uid: crypto.randomUUID(), id }],
      };
    });
  }, []);

  const handleRemove = useCallback((uid) => {
    setCounts((prev) => ({
      ...prev,
      fillings: prev.fillings.filter((item) => item.uid !== uid),
    }));
  }, []);

  const handleReorder = useCallback((fromIndex, toIndex) => {
    setCounts((prev) => {
      const next = [...prev.fillings];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return { ...prev, fillings: next };
    });
  }, []);

  const countById = useMemo(() => {
    const result = {};
    if (activeBunId) result[activeBunId] = 1;
    for (const { id } of counts.fillings) {
      result[id] = (result[id] ?? 0) + 1;
    }
    return result;
  }, [activeBunId, counts.fillings]);

  return {
    counts: { ...counts, bun: activeBunId },
    countById,
    handleAdd,
    handleRemove,
    handleReorder,
  };
}
