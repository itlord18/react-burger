import {
  CurrencyIcon,
  Counter,
  InfoIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import styles from './ingredient-card.module.css';

export function IngredientCard({ ingredient, count = 0, onAdd, onOpen }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className={styles.card} onClick={onAdd}>
      <section className={styles.topRow}>
        <button
          type="button"
          className={styles.infoButton}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onOpen?.(ingredient);
          }}
          aria-label="Подробнее об ингредиенте"
        >
          <InfoIcon type={isHovered ? 'success' : 'primary'} />
        </button>

        {count > 0 && <Counter count={count} size="default" />}
      </section>

      <img src={ingredient.image} alt={ingredient.name} />
      <section className={`${styles.price} text text_type_digits-medium`}>
        {ingredient.price}
        <CurrencyIcon type="primary" />
      </section>
      <section data-name={ingredient.name}>{ingredient.name}</section>
    </section>
  );
}
