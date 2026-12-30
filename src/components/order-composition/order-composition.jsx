import { CurrencyIcon, Button } from '@krgaa/react-developer-burger-ui-components';
import { useMemo } from 'react';

import styles from './order-composition.module.css';

export function OrderCompositionContent({ ingredients, counts, onPay }) {
  const ingredientsById = useMemo(
    () => new Map(ingredients.map((i) => [i._id, i])),
    [ingredients]
  );

  const bun = ingredientsById.get(counts.bun);
  const fillings = counts.fillings
    .map(({ uid, id }) => ({ uid, item: ingredientsById.get(id) }))
    .filter(({ item }) => item);

  const totalPrice = useMemo(() => {
    const bunPrice = bun ? bun.price * 2 : 0;
    const fillingsPrice = fillings.reduce((sum, { item }) => sum + item.price, 0);
    return bunPrice + fillingsPrice;
  }, [bun, fillings]);

  return (
    <>
      <ul className={styles.list}>
        {bun && (
          <li className={styles.row}>
            <img src={bun.image} alt={bun.name} className={styles.thumb} />
            <span className="text text_type_main-default">{bun.name} (верх)</span>
            <span className={`${styles.price} text text_type_digits-default`}>
              {bun.price}
              <CurrencyIcon type="primary" />
            </span>
          </li>
        )}
        {fillings.map(({ uid, item }) => (
          <li key={uid} className={styles.row}>
            <img src={item.image} alt={item.name} className={styles.thumb} />
            <span className="text text_type_main-default">{item.name}</span>
            <span className={`${styles.price} text text_type_digits-default`}>
              {item.price}
              <CurrencyIcon type="primary" />
            </span>
          </li>
        ))}
        {bun && (
          <li className={styles.row}>
            <img src={bun.image} alt={bun.name} className={styles.thumb} />
            <span className="text text_type_main-default">{bun.name} (низ)</span>
            <span className={`${styles.price} text text_type_digits-default`}>
              {bun.price}
              <CurrencyIcon type="primary" />
            </span>
          </li>
        )}
      </ul>

      <section className={styles.footer}>
        <span className={`${styles.total} text text_type_digits-medium`}>
          {totalPrice}
          <CurrencyIcon type="primary" />
        </span>
        <Button size="large" type="primary" onClick={onPay}>
          Оплатить
        </Button>
      </section>
    </>
  );
}
