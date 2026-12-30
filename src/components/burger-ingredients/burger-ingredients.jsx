import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useState, memo, useRef } from 'react';

import { IngredientsList } from '@/components/ingredients-list/ingredients-list';

import styles from './burger-ingredients.module.css';

const TYPES = [
  { key: 'bun', title: 'Булки' },
  { key: 'main', title: 'Начинки' },
  { key: 'sauce', title: 'Соусы' },
];

export const BurgerIngredients = memo(function BurgerIngredients({
  ingredients,
  counts,
  onAdd,
}) {
  const [current, setCurrent] = useState('bun');

  // ref на контейнер со скроллом и на каждую группу
  const containerRef = useRef(null);
  const groupRefs = useRef({});

  const handleTabClick = (key) => {
    setCurrent(key);
    const group = groupRefs.current[key];
    if (group) {
      group.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    const containerTop = container.scrollTop;
    let closest = null;
    let closestDistance = Infinity;

    for (const { key } of TYPES) {
      const group = groupRefs.current[key];
      if (!group) continue;

      const distance = Math.abs(group.offsetTop - container.offsetTop - containerTop);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = key;
      }
    }

    if (closest && closest !== current) {
      setCurrent(closest);
    }
  };

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {TYPES.map(({ key, title }) => (
            <Tab
              key={key}
              value={key}
              active={current === key}
              onClick={() => handleTabClick(key)}
            >
              {title}
            </Tab>
          ))}
        </ul>
      </nav>

      <section
        ref={containerRef}
        className={`${styles.ingredients_container} custom-scroll`}
        onScroll={handleScroll}
      >
        {TYPES.map(({ key, title }) => (
          <section
            key={key}
            ref={(el) => {
              groupRefs.current[key] = el;
            }}
          >
            <IngredientsList
              title={title}
              ingredients={ingredients}
              type={key}
              counts={counts}
              onAdd={onAdd}
            />
          </section>
        ))}
      </section>
    </section>
  );
});
