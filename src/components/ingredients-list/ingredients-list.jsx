import { useState } from 'react';

import { IngredientCard } from '@/components/ingredient-card/ingredient-card';
import { IngredientDetails } from '@/components/ingredient-details/ingredient-details';
import { withModal } from '@hocs/with-modal/with-modal';

import styles from './ingredients-list.module.css';

const IngredientDetailsWithModal = withModal(IngredientDetails);

export function IngredientsList({ title, ingredients, type, counts, onAdd }) {
  const list = ingredients.filter((ingredient) => ingredient.type === type);
  const [openIngredient, setOpenIngredient] = useState(null);

  return (
    <section>
      {title && <h2>{title}</h2>}

      <section className={styles.ingredients}>
        {list.map((ingredient) => (
          <IngredientCard
            key={ingredient._id}
            ingredient={ingredient}
            count={counts[ingredient._id] ?? 0}
            onAdd={() => onAdd(ingredient._id, ingredient.type)}
            onOpen={setOpenIngredient}
          />
        ))}
      </section>

      {openIngredient && (
        <IngredientDetailsWithModal
          title="Детали ингредиента"
          ingredient={openIngredient}
          onClose={() => setOpenIngredient(null)}
        />
      )}
    </section>
  );
}
